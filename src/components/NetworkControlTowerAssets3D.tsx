import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import * as THREE from 'three';
import { MousePointer2, Plane, Ship, Truck, Warehouse } from 'lucide-react';

const ASSETS = {
  aircraft: { src: '/images/logistics/cargo-aircraft.png', aspect: 2, width: 1.36, x: -1.5, y: 0.58, z: 0.18 },
  warehouse: { src: '/images/logistics/warehouse.png', aspect: 2, width: 1.3, x: 1.5, y: 0.58, z: 0.18 },
  ship: { src: '/images/logistics/cargo-ship.png', aspect: 2, width: 1.38, x: -1.5, y: -0.65, z: 0.18 },
  truck: { src: '/images/logistics/freight-truck.png', aspect: 2, width: 1.3, x: 1.5, y: -0.65, z: 0.18 },
  tower: { src: '/images/logistics/control-tower.png', aspect: 1312 / 1199, width: 2.02, x: 0, y: -0.02, z: 0.08 },
} as const;
const LOGO = '/images/Zenith_Logo.jpeg';
const routes = [
  { color: 0x1746ad, points: [[-1.32, 0.6, -0.02], [-1, 0.86, 0], [-0.48, 0.43, 0.035]] },
  { color: 0x059b79, points: [[1.32, 0.6, -0.02], [1, 0.86, 0], [0.48, 0.43, 0.035]] },
  { color: 0x059b79, points: [[-1.33, -0.66, -0.02], [-0.98, -0.88, 0], [-0.48, -0.46, 0.035]] },
  { color: 0x1746ad, points: [[1.33, -0.66, -0.02], [0.98, -0.88, 0], [0.48, -0.46, 0.035]] },
] as const;

type Route = { line: THREE.Line; curve: THREE.CatmullRomCurve3; dot: THREE.Mesh; index: number };
type Runtime = {
  renderer: THREE.WebGLRenderer;
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  root: THREE.Group;
  routes: Route[];
  pulses: THREE.Mesh[];
  floating: Array<{ object: THREE.Object3D; y: number; phase: number; amount: number }>;
  resizeObserver: ResizeObserver;
};

function curveFrom(points: readonly (readonly [number, number, number])[]) {
  return new THREE.CatmullRomCurve3(points.map(([x, y, z]) => new THREE.Vector3(x, y, z)), false, 'centripetal');
}

export function NetworkControlTowerAssets3D() {
  const stageRef = useRef<HTMLDivElement>(null);
  const runtimeRef = useRef<Runtime | null>(null);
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
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.4));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.shadowMap.enabled = false;
    renderer.domElement.className = 'coverage-globe-canvas';
    renderer.domElement.setAttribute('aria-hidden', 'true');
    stage.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(37, 1, 0.1, 30);
    camera.position.set(0, 0.1, 5.05);
    scene.add(new THREE.HemisphereLight(0xe7f3ff, 0x7892a4, 1.22));
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.8);
    keyLight.position.set(-2.8, 3.6, 4.5);
    scene.add(keyLight);
    const fillLight = new THREE.DirectionalLight(0x9ddfff, 0.52);
    fillLight.position.set(3, 1, 3);
    scene.add(fillLight);
    const greenLight = new THREE.PointLight(0x26c99a, 0.5, 4.2);
    greenLight.position.set(0, 0.75, 1.3);
    scene.add(greenLight);

    const root = new THREE.Group();
    root.rotation.y = -0.025;
    scene.add(root);

    const loader = new THREE.TextureLoader();
    const imagePlanes = Object.entries(ASSETS).map(([key, asset]) => {
      const height = asset.width / asset.aspect;
      const material = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, alphaTest: 0.012, depthWrite: false, side: THREE.DoubleSide, toneMapped: false });
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(asset.width, height), material);
      mesh.position.set(asset.x, asset.y, asset.z);
      mesh.userData.assetName = key;
      root.add(mesh);
      loader.load(asset.src, (texture) => {
        if (runtimeRef.current?.renderer !== renderer) {
          texture.dispose();
          return;
        }
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 4);
        material.map = texture;
        material.needsUpdate = true;
      }, undefined, () => setWebglAvailable(false));
      return { key, mesh };
    });

    // The existing Zenith wordmark is layered over the real tower image, never baked into it.
    const logoMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: false, toneMapped: false, side: THREE.DoubleSide });
    const logoPlane = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.34), logoMaterial);
    logoPlane.position.set(0, -0.55, 0.13);
    root.add(logoPlane);
    loader.load(LOGO, (texture) => {
      if (runtimeRef.current?.renderer !== renderer) {
        texture.dispose();
        return;
      }
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 4);
      logoMaterial.map = texture;
      logoMaterial.needsUpdate = true;
    });

    const routeObjects: Route[] = [];
    const pulses: THREE.Mesh[] = [];
    routes.forEach(({ color, points }, index) => {
      const curve = curveFrom(points);
      const geometry = new THREE.BufferGeometry().setFromPoints(curve.getPoints(56));
      const line = new THREE.Line(geometry, new THREE.LineDashedMaterial({ color, dashSize: 0.055, gapSize: 0.045, transparent: true, opacity: 0.88 }));
      line.computeLineDistances();
      line.geometry.setDrawRange(0, 0);
      line.userData.pointCount = geometry.attributes.position.count;
      line.frustumCulled = false;
      root.add(line);
      const dot = new THREE.Mesh(new THREE.SphereGeometry(0.026, 12, 10), new THREE.MeshBasicMaterial({ color: index % 2 ? 0x36d4a6 : 0x64a4ff }));
      dot.position.copy(curve.getPoint(0.5));
      root.add(dot);
      const pulse = new THREE.Mesh(new THREE.SphereGeometry(0.052, 14, 12), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.52, depthWrite: false }));
      pulse.position.copy(curve.getPoint(0.84));
      root.add(pulse);
      pulses.push(pulse);
      routeObjects.push({ line, curve, dot, index });
    });

    const floating = imagePlanes.filter(({ key }) => key !== 'tower').map(({ key, mesh }) => ({
      object: mesh,
      y: mesh.position.y,
      phase: key === 'aircraft' ? 0.4 : key === 'ship' ? 1.65 : key === 'warehouse' ? 2.1 : 2.8,
      amount: key === 'aircraft' ? 0.014 : key === 'ship' ? 0.012 : 0.007,
    }));

    const resize = () => {
      const width = Math.max(stage.clientWidth, 1);
      const height = Math.max(stage.clientHeight, 1);
      renderer.setSize(width, height, false);
      camera.position.z = width < 480 ? 6 : 5.05;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(stage);
    resize();
    runtimeRef.current = { renderer, scene, camera, root, routes: routeObjects, pulses, floating, resizeObserver };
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
      runtimeRef.current = null;
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Line) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => {
            const mappedMaterial = material as THREE.Material & { map?: THREE.Texture | null };
            mappedMaterial.map?.dispose();
            material.dispose();
          });
        }
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  useEffect(() => {
    const current = runtimeRef.current;
    if (!current || !visible || !webglAvailable) return;
    let frame = 0;
    const render = (now: number) => {
      if (motionEnabled) {
        current.floating.forEach(({ object, y, phase, amount }) => { object.position.y = y + Math.sin(now / 1100 + phase) * amount; });
        current.routes.forEach(({ line, curve, dot, index }) => {
          const progress = ((now / (3300 + index * 340)) + index * 0.2) % 1;
          line.geometry.setDrawRange(0, Math.max(2, Math.floor((line.userData.pointCount as number) * progress)));
          dot.position.copy(curve.getPoint(progress));
        });
        current.pulses.forEach((pulse, index) => pulse.scale.setScalar(0.82 + (Math.sin(now / 740 + index) + 1) * 0.15));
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
    const current = runtimeRef.current;
    if (!drag || drag.pointerId !== event.pointerId || !current) return;
    current.root.rotation.y += (event.clientX - drag.x) * 0.006;
    current.root.rotation.x = THREE.MathUtils.clamp(current.root.rotation.x + (event.clientY - drag.y) * 0.004, -0.22, 0.22);
    dragRef.current = { pointerId: drag.pointerId, x: event.clientX, y: event.clientY };
    if (!motionEnabled) current.renderer.render(current.scene, current.camera);
  };
  const onPointerEnd = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (dragRef.current?.pointerId !== event.pointerId) return;
    dragRef.current = null;
    event.currentTarget.classList.remove('is-dragging');
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
  };

  return <div className={`coverage-globe-panel control-tower-panel ${visible ? 'is-visible' : ''}`} role="group" aria-label="Interactive 3D-inspired logistics control tower with aircraft, warehouse, ocean freight and road transport">
    <div className="coverage-globe-heading"><span>GLOBAL LOGISTICS CONTROL TOWER</span><i><b /> NETWORK CONNECTED</i></div>
    <div ref={stageRef} className="coverage-globe-stage control-tower-stage" aria-label="Drag to rotate the control tower scene" tabIndex={0} onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerEnd} onPointerCancel={onPointerEnd} onLostPointerCapture={onPointerEnd} />
    {!webglAvailable && <div className="control-tower-assets-fallback" aria-hidden="true">
      <img className="fallback-tower-image" src={ASSETS.tower.src} alt="" />
      <img className="fallback-air-image" src={ASSETS.aircraft.src} alt="" />
      <img className="fallback-warehouse-image" src={ASSETS.warehouse.src} alt="" />
      <img className="fallback-ship-image" src={ASSETS.ship.src} alt="" />
      <img className="fallback-truck-image" src={ASSETS.truck.src} alt="" />
    </div>}
    <div className="control-operation-card control-air"><span><Plane size={15} /></span><strong>Air Network</strong><small>Connected</small></div>
    <div className="control-operation-card control-warehouse"><span><Warehouse size={15} /></span><strong>Warehouse</strong><small>Coordinated</small></div>
    <div className="control-operation-card control-ocean"><span><Ship size={15} /></span><strong>Ocean Freight</strong><small>In Transit</small></div>
    <div className="control-operation-card control-road"><span><Truck size={15} /></span><strong>Road Transport</strong><small>Coordinated</small></div>
    <div className="globe-drag-hint" aria-hidden="true"><MousePointer2 size={12} /><span>Drag to rotate</span></div>
  </div>;
}
