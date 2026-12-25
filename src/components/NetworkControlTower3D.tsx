import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import * as THREE from 'three';
import { MousePointer2, Plane, Ship, Truck, Warehouse } from 'lucide-react';

const LOGO_TEXTURE = '/images/Zenith_Logo.jpeg';
const makeMaterial = (color: number, roughness = 0.52, metalness = 0.04) => new THREE.MeshStandardMaterial({ color, roughness, metalness });

function box(parent: THREE.Object3D, size: [number, number, number], position: [number, number, number], material: THREE.Material) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), material);
  mesh.position.set(...position);
  parent.add(mesh);
  return mesh;
}

function cylinder(parent: THREE.Object3D, top: number, bottom: number, height: number, position: [number, number, number], material: THREE.Material, segments = 28) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(top, bottom, height, segments), material);
  mesh.position.set(...position);
  parent.add(mesh);
  return mesh;
}

function platform(parent: THREE.Object3D, radius: number, position: [number, number, number], palette: { top: THREE.Material; edge: THREE.Material }) {
  cylinder(parent, radius * 0.94, radius, 0.085, position, palette.edge, 36);
  cylinder(parent, radius * 0.94, radius * 0.94, 0.035, [position[0], position[1] + 0.05, position[2]], palette.top, 36);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(radius * 0.82, 0.012, 6, 48), palette.edge);
  ring.rotation.x = Math.PI / 2;
  ring.position.set(position[0], position[1] + 0.07, position[2]);
  parent.add(ring);
}

function addPlane(parent: THREE.Object3D, materials: { body: THREE.Material; wing: THREE.Material }) {
  const plane = new THREE.Group();
  parent.add(plane);
  const fuselage = cylinder(plane, 0.047, 0.065, 0.56, [0, 0.12, 0], materials.body, 12);
  fuselage.rotation.z = -Math.PI / 2;
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.047, 0.16, 12), materials.body);
  nose.rotation.z = -Math.PI / 2;
  nose.position.set(0.35, 0.12, 0);
  plane.add(nose);
  box(plane, [0.17, 0.026, 0.44], [-0.045, 0.12, 0], materials.wing);
  box(plane, [0.11, 0.022, 0.17], [-0.26, 0.13, 0], materials.wing);
  box(plane, [0.24, 0.025, 0.025], [-0.24, 0.2, 0], materials.body);
  return plane;
}

function addWarehouse(parent: THREE.Object3D, materials: { shell: THREE.Material; roof: THREE.Material; door: THREE.Material; cargo: THREE.Material[] }) {
  const warehouse = new THREE.Group();
  parent.add(warehouse);
  box(warehouse, [0.58, 0.44, 0.46], [0, 0.02, 0], materials.shell);
  box(warehouse, [0.62, 0.045, 0.5], [0, 0.255, 0], materials.roof);
  box(warehouse, [0.17, 0.25, 0.025], [-0.1, -0.075, 0.242], materials.door);
  box(warehouse, [0.2, 0.025, 0.028], [-0.1, 0.062, 0.258], materials.roof);
  box(warehouse, [0.075, 0.15, 0.02], [0.2, 0.08, 0.243], materials.cargo[0]);
  box(warehouse, [0.075, 0.15, 0.02], [0.2, -0.08, 0.243], materials.cargo[1]);
  return warehouse;
}

function addCargoShip(parent: THREE.Object3D, materials: { hull: THREE.Material; deck: THREE.Material; cargo: THREE.Material[] }) {
  const ship = new THREE.Group();
  parent.add(ship);
  const hullShape = new THREE.Shape();
  hullShape.moveTo(-0.4, 0.04);
  hullShape.lineTo(0.4, 0.04);
  hullShape.lineTo(0.27, -0.13);
  hullShape.lineTo(-0.3, -0.13);
  hullShape.closePath();
  const hull = new THREE.Mesh(new THREE.ExtrudeGeometry(hullShape, { depth: 0.26, bevelEnabled: false }), materials.hull);
  hull.position.z = -0.13;
  ship.add(hull);
  box(ship, [0.62, 0.035, 0.26], [0, 0.08, 0], materials.deck);
  const cargoSizes: [number, number, number][] = [[0.15, 0.12, 0.2], [0.15, 0.12, 0.2], [0.15, 0.12, 0.2], [0.15, 0.12, 0.2]];
  cargoSizes.forEach((size, index) => box(ship, size, [-0.22 + (index % 2) * 0.2, 0.18 + Math.floor(index / 2) * 0.125, 0], materials.cargo[index % materials.cargo.length]));
  return ship;
}

function addTruck(parent: THREE.Object3D, materials: { trailer: THREE.Material; cab: THREE.Material; window: THREE.Material; wheel: THREE.Material }) {
  const truck = new THREE.Group();
  parent.add(truck);
  box(truck, [0.42, 0.27, 0.3], [-0.13, 0.13, 0], materials.trailer);
  box(truck, [0.2, 0.23, 0.29], [0.22, 0.11, 0], materials.cab);
  box(truck, [0.13, 0.105, 0.018], [0.24, 0.16, 0.154], materials.window);
  box(truck, [0.065, 0.04, 0.04], [0.34, 0.04, 0], materials.cab);
  [-0.26, 0.2].forEach((x) => [-0.16, 0.16].forEach((z) => {
    const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.072, 0.045, 16), materials.wheel);
    wheel.rotation.x = Math.PI / 2;
    wheel.position.set(x, -0.035, z);
    truck.add(wheel);
  }));
  return truck;
}

function routeCurve(points: [number, number, number][]) {
  return new THREE.CatmullRomCurve3(points.map(([x, y, z]) => new THREE.Vector3(x, y, z)), false, 'centripetal');
}

type AnimatedRoute = { line: THREE.Line; curve: THREE.CatmullRomCurve3; index: number };
type ControlTowerScene = {
  renderer: THREE.WebGLRenderer;
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  root: THREE.Group;
  routes: AnimatedRoute[];
  pulses: THREE.Mesh[];
  floating: Array<{ object: THREE.Object3D; baseY: number; phase: number; amount: number }>;
  glassMaterial: THREE.MeshPhysicalMaterial;
  resizeObserver: ResizeObserver;
};

const routeSpecs: [number, [number, number, number][]][] = [
  [0x1646ad, [[-1.48, 0.64, 0.2], [-1.05, 0.8, 0.36], [-0.48, 0.4, 0.44]]],
  [0x059b79, [[1.48, 0.64, 0.2], [1.05, 0.8, 0.36], [0.48, 0.4, 0.44]]],
  [0x059b79, [[-1.48, -0.72, 0.25], [-1.02, -0.78, 0.4], [-0.48, -0.32, 0.44]]],
  [0x1646ad, [[1.48, -0.72, 0.22], [1.02, -0.82, 0.38], [0.48, -0.32, 0.44]]],
];

export function NetworkControlTower3D() {
  const stageRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<ControlTowerScene | null>(null);
  const dragRef = useRef<{ pointerId: number; x: number; y: number } | null>(null);
  const [visible, setVisible] = useState(false);
  const [motionEnabled, setMotionEnabled] = useState(true);
  const [webglAvailable, setWebglAvailable] = useState(true);

  useEffect(() => {
    const panel = stageRef.current?.parentElement;
    if (!panel) return;
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => setMotionEnabled(!motionQuery.matches);
    updateMotion();
    motionQuery.addEventListener?.('change', updateMotion);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.08 });
    observer.observe(panel);
    return () => {
      observer.disconnect();
      motionQuery.removeEventListener?.('change', updateMotion);
    };
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
    } catch {
      setWebglAvailable(false);
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.45));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.className = 'coverage-globe-canvas';
    renderer.domElement.setAttribute('aria-hidden', 'true');
    stage.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(37, 1, 0.1, 30);
    camera.position.set(0, 0.12, 5.1);
    scene.add(new THREE.HemisphereLight(0xe1f1ff, 0x8096a3, 1.35));
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.1);
    keyLight.position.set(-3, 4, 5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(768, 768);
    keyLight.shadow.camera.left = -3.2;
    keyLight.shadow.camera.right = 3.2;
    keyLight.shadow.camera.top = 3;
    keyLight.shadow.camera.bottom = -3;
    keyLight.shadow.bias = -0.00035;
    keyLight.shadow.normalBias = 0.025;
    scene.add(keyLight);
    const fillLight = new THREE.DirectionalLight(0x6bb8df, 0.7);
    fillLight.position.set(3, 1, 2);
    scene.add(fillLight);
    const emeraldLight = new THREE.PointLight(0x12a67e, 0.65, 4);
    emeraldLight.position.set(0.2, 1.2, 1.4);
    scene.add(emeraldLight);

    const root = new THREE.Group();
    root.rotation.y = -0.035;
    scene.add(root);
    const navy = makeMaterial(0x17394d, 0.45, 0.12);
    const white = makeMaterial(0xf7fbff, 0.42, 0.03);
    const pearl = makeMaterial(0xe3edf4, 0.5, 0.03);
    const emerald = makeMaterial(0x059b79, 0.38, 0.08);
    const glassMaterial = new THREE.MeshPhysicalMaterial({ color: 0x8fd6d1, roughness: 0.22, metalness: 0.08, transparent: true, opacity: 0.68, emissive: 0x0d755f, emissiveIntensity: 0.18 });
    const windowMaterial = new THREE.MeshStandardMaterial({ color: 0xc9efff, emissive: 0x72b9d8, emissiveIntensity: 0.26, roughness: 0.28, metalness: 0.04 });
    const orange = makeMaterial(0xe8983e, 0.48, 0.02);
    const cargoMats = [makeMaterial(0x164b70), makeMaterial(0x059b79), makeMaterial(0xe7a04a), makeMaterial(0xd7e5ed)];

    // Central raised platform and modern headquarters.
    cylinder(root, 0.78, 0.84, 0.13, [0, -0.96, 0], navy, 48);
    cylinder(root, 0.76, 0.76, 0.035, [0, -0.885, 0], white, 48);
    const platformRing = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.018, 8, 64), emerald);
    platformRing.rotation.x = Math.PI / 2;
    platformRing.position.set(0, -0.865, 0);
    root.add(platformRing);

    box(root, [1.08, 0.64, 0.66], [0, -0.55, 0], white);
    box(root, [1.12, 0.055, 0.7], [0, -0.23, 0], pearl);
    box(root, [1.12, 0.055, 0.7], [0, -0.86, 0], navy);
    // Lateral glass wings and window bays.
    box(root, [0.31, 0.49, 0.02], [-0.37, -0.53, 0.342], glassMaterial);
    box(root, [0.31, 0.49, 0.02], [0.37, -0.53, 0.342], glassMaterial);
    for (let row = 0; row < 3; row += 1) {
      for (let col = 0; col < 2; col += 1) {
        const x = col === 0 ? -0.43 : 0.43;
        box(root, [0.09, 0.08, 0.026], [x, -0.39 - row * 0.13, 0.36], windowMaterial);
      }
    }
    // Front-facing plaque uses the exact existing Zenith logo file.
    box(root, [0.48, 0.4, 0.035], [0, -0.62, 0.365], pearl);
    const logoMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false });
    const logoPlane = new THREE.Mesh(new THREE.PlaneGeometry(0.43, 0.43), logoMaterial);
    logoPlane.position.set(0, -0.62, 0.386);
    root.add(logoPlane);
    const logoLoader = new THREE.TextureLoader();
    logoLoader.load(LOGO_TEXTURE, (texture) => {
      if (sceneRef.current?.renderer !== renderer) {
        texture.dispose();
        return;
      }
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 4);
      logoMaterial.map = texture;
      logoMaterial.needsUpdate = true;
    }, undefined, () => undefined);

    // Slender tower shaft, illuminated observation deck, canopy and antenna.
    box(root, [0.31, 1.18, 0.38], [0, 0.31, 0], white);
    box(root, [0.34, 0.06, 0.42], [0, -0.27, 0], emerald);
    box(root, [0.13, 0.74, 0.025], [0, 0.32, 0.203], glassMaterial);
    for (let row = 0; row < 4; row += 1) box(root, [0.07, 0.075, 0.028], [0, 0.05 + row * 0.17, 0.22], windowMaterial);
    box(root, [0.64, 0.37, 0.48], [0, 0.98, 0], glassMaterial);
    box(root, [0.72, 0.065, 0.55], [0, 1.2, 0], navy);
    box(root, [0.74, 0.045, 0.56], [0, 1.24, 0], emerald);
    box(root, [0.5, 0.025, 0.4], [0, 0.79, 0], pearl);
    cylinder(root, 0.025, 0.035, 0.24, [0, 1.38, 0], navy, 12);
    const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.045, 14, 12), new THREE.MeshBasicMaterial({ color: 0x25c99a }));
    beacon.position.set(0, 1.52, 0);
    root.add(beacon);
    // A pair of small planted accents keeps the headquarters platform grounded.
    [-0.56, 0.56].forEach((x) => {
      cylinder(root, 0.025, 0.035, 0.13, [x, -0.79, 0.27], navy, 10);
      const shrub = new THREE.Mesh(new THREE.IcosahedronGeometry(0.11, 1), emerald);
      shrub.position.set(x, -0.68, 0.27);
      root.add(shrub);
    });

    const airGroup = new THREE.Group();
    airGroup.position.set(-1.48, 0.57, 0.17);
    root.add(airGroup);
    platform(airGroup, 0.42, [0, -0.25, 0], { top: white, edge: pearl });
    const airplane = addPlane(airGroup, { body: white, wing: navy });
    airplane.position.y = 0.03;
    airplane.rotation.y = -0.12;

    const warehouseGroup = new THREE.Group();
    warehouseGroup.position.set(1.48, 0.57, 0.17);
    root.add(warehouseGroup);
    platform(warehouseGroup, 0.42, [0, -0.25, 0], { top: white, edge: pearl });
    const warehouse = addWarehouse(warehouseGroup, { shell: pearl, roof: navy, door: glassMaterial, cargo: [cargoMats[1], cargoMats[2]] });
    warehouse.position.y = 0.01;
    box(warehouseGroup, [0.28, 0.025, 0.045], [0, 0.05, 0.245], emerald);

    const oceanGroup = new THREE.Group();
    oceanGroup.position.set(-1.48, -0.73, 0.17);
    root.add(oceanGroup);
    platform(oceanGroup, 0.46, [0, -0.25, 0], { top: makeMaterial(0x98d6e9, 0.26, 0.12), edge: navy });
    const ship = addCargoShip(oceanGroup, { hull: navy, deck: pearl, cargo: cargoMats });
    ship.position.y = -0.01;

    const roadGroup = new THREE.Group();
    roadGroup.position.set(1.48, -0.73, 0.17);
    root.add(roadGroup);
    platform(roadGroup, 0.45, [0, -0.25, 0], { top: white, edge: pearl });
    const truck = addTruck(roadGroup, { trailer: white, cab: emerald, window: windowMaterial, wheel: navy });
    truck.position.y = -0.01;

    const routes: AnimatedRoute[] = [];
    const pulses: THREE.Mesh[] = [];
    routeSpecs.forEach(([color, points], index) => {
      const curve = routeCurve(points);
      const geometry = new THREE.BufferGeometry().setFromPoints(curve.getPoints(54));
      const line = new THREE.Line(geometry, new THREE.LineDashedMaterial({ color, dashSize: 0.055, gapSize: 0.045, transparent: true, opacity: 0.9 }));
      line.computeLineDistances();
      line.geometry.setDrawRange(0, 0);
      line.userData.pointCount = geometry.attributes.position.count;
      line.frustumCulled = false;
      root.add(line);
      routes.push({ line, curve, index });
      const nodeMaterial = new THREE.MeshBasicMaterial({ color: index % 2 ? 0x079a79 : 0x1646ad });
      const node = new THREE.Mesh(new THREE.SphereGeometry(0.055, 14, 12), nodeMaterial);
      node.position.copy(curve.getPoint(0.82));
      root.add(node);
      pulses.push(node);
      const movingDot = new THREE.Mesh(new THREE.SphereGeometry(0.028, 12, 10), new THREE.MeshBasicMaterial({ color: index % 2 ? 0x36d7ab : 0x6ba9ff }));
      movingDot.position.copy(curve.getPoint(0));
      root.add(movingDot);
      routes[index].line.userData.movingDot = movingDot;
    });

    const floating = [
      { object: airplane, baseY: airplane.position.y, phase: 0.2, amount: 0.025 },
      { object: ship, baseY: ship.position.y, phase: 1.7, amount: 0.018 },
      { object: truck, baseY: truck.position.y, phase: 2.9, amount: 0.009 },
    ];
    const resize = () => {
      const width = Math.max(stage.clientWidth, 1);
      const height = Math.max(stage.clientHeight, 1);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    const resizeObserver = new ResizeObserver(resize);
    root.traverse((object) => {
      if (object instanceof THREE.Mesh) {
        object.castShadow = true;
        object.receiveShadow = true;
      }
    });
    resizeObserver.observe(stage);
    resize();
    sceneRef.current = { renderer, scene, camera, root, routes, pulses, floating, glassMaterial, resizeObserver };
    const onContextLost = (event: Event) => {
      event.preventDefault();
      setWebglAvailable(false);
    };
    const onContextRestored = () => {
      setWebglAvailable(true);
      resize();
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    return () => {
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      resizeObserver.disconnect();
      sceneRef.current = null;
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Line) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => {
            const withMap = material as THREE.Material & { map?: THREE.Texture | null };
            withMap.map?.dispose();
            material.dispose();
          });
        }
      });
      logoMaterial.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  useEffect(() => {
    const current = sceneRef.current;
    if (!current || !visible || !webglAvailable) return;
    let frame = 0;
    const render = (now: number) => {
      if (motionEnabled) {
        current.floating.forEach(({ object, baseY, phase, amount }) => {
          object.position.y = baseY + Math.sin(now / 900 + phase) * amount;
        });
        current.glassMaterial.emissiveIntensity = 0.16 + (Math.sin(now / 1450) + 1) * 0.045;
        current.routes.forEach(({ line, curve, index }) => {
          const progress = ((now / (2900 + index * 320)) + index * 0.23) % 1;
          line.geometry.setDrawRange(0, Math.max(2, Math.floor((line.userData.pointCount as number) * progress)));
          const dot = line.userData.movingDot as THREE.Mesh;
          dot.position.copy(curve.getPoint(progress));
        });
        current.pulses.forEach((pulse, index) => {
          const scale = 0.8 + (Math.sin(now / 680 + index * 1.2) + 1) * 0.18;
          pulse.scale.setScalar(scale);
        });
      } else {
        current.routes.forEach(({ line }) => line.geometry.setDrawRange(0, line.userData.pointCount as number));
      }
      current.renderer.render(current.scene, current.camera);
      if (motionEnabled) frame = requestAnimationFrame(render);
    };
    render(performance.now());
    return () => cancelAnimationFrame(frame);
  }, [visible, motionEnabled, webglAvailable]);

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    dragRef.current = { pointerId: event.pointerId, x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
    event.currentTarget.classList.add('is-dragging');
  };
  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    const current = sceneRef.current;
    if (!drag || drag.pointerId !== event.pointerId || !current) return;
    current.root.rotation.y += (event.clientX - drag.x) * 0.006;
    current.root.rotation.x = THREE.MathUtils.clamp(current.root.rotation.x + (event.clientY - drag.y) * 0.004, -0.28, 0.28);
    if (!motionEnabled) current.renderer.render(current.scene, current.camera);
    dragRef.current = { pointerId: drag.pointerId, x: event.clientX, y: event.clientY };
  };
  const onPointerEnd = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (dragRef.current?.pointerId !== event.pointerId) return;
    dragRef.current = null;
    event.currentTarget.classList.remove('is-dragging');
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
  };

  return <div className={`coverage-globe-panel control-tower-panel ${visible ? 'is-visible' : ''}`} role="group" aria-label="Interactive 3D Zenith Logistics control tower illustration">
    <div className="coverage-globe-heading"><span>GLOBAL LOGISTICS CONTROL TOWER</span><i><b /> NETWORK CONNECTED</i></div>
    <div ref={stageRef} className="coverage-globe-stage control-tower-stage" aria-label="Drag to rotate the miniature logistics control tower. Use a mouse or touch." tabIndex={0} onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerEnd} onPointerCancel={onPointerEnd} onLostPointerCapture={onPointerEnd} />
    {!webglAvailable && <div className="control-tower-fallback" aria-hidden="true"><span /><b /><i /><img src={LOGO_TEXTURE} alt="" /></div>}
    <div className="control-operation-card control-air"><span><Plane size={15} /></span><strong>Air Network</strong><small>Connected</small></div>
    <div className="control-operation-card control-warehouse"><span><Warehouse size={15} /></span><strong>Warehouse</strong><small>Coordinated</small></div>
    <div className="control-operation-card control-ocean"><span><Ship size={15} /></span><strong>Ocean Freight</strong><small>In Transit</small></div>
    <div className="control-operation-card control-road"><span><Truck size={15} /></span><strong>Road Transport</strong><small>Coordinated</small></div>
    <div className="globe-drag-hint" aria-hidden="true"><MousePointer2 size={12} /><span>Drag to rotate</span></div>
  </div>;
}
