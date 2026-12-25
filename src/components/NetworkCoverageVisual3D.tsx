import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type PointerEvent as ReactPointerEvent } from 'react';
import * as THREE from 'three';
import { MousePointer2, Plane, Ship, TrainFront, Truck } from 'lucide-react';

const EARTH_TEXTURE = '/images/earth-blue-marble.png';
const globeHubs = [
  { name: 'New York', lat: 40.7, lon: -74 },
  { name: 'São Paulo', lat: -23.5, lon: -46.6 },
  { name: 'London', lat: 51.5, lon: -0.1 },
  { name: 'Dubai', lat: 25.2, lon: 55.3 },
  { name: 'Chennai', lat: 13.1, lon: 80.3 },
  { name: 'Singapore', lat: 1.3, lon: 103.8 },
  { name: 'Tokyo', lat: 35.7, lon: 139.7 },
  { name: 'Sydney', lat: -33.9, lon: 151.2 },
];
const hubLinks = [[0, 2], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [0, 3], [1, 4]] as const;

type GlobeScene = {
  renderer: THREE.WebGLRenderer;
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  globe: THREE.Group;
  links: THREE.Line[];
  halos: THREE.Mesh[];
  canvas: HTMLCanvasElement;
  resizeObserver: ResizeObserver;
};

function hubVector(lat: number, lon: number, radius = 1.22) {
  const latitude = THREE.MathUtils.degToRad(lat);
  const longitude = THREE.MathUtils.degToRad(lon);
  return new THREE.Vector3(
    radius * Math.cos(latitude) * Math.cos(longitude),
    radius * Math.sin(latitude),
    -radius * Math.cos(latitude) * Math.sin(longitude),
  );
}

function greatCirclePoints(start: THREE.Vector3, end: THREE.Vector3) {
  const a = start.clone().normalize();
  const b = end.clone().normalize();
  const angle = a.angleTo(b);
  const points: THREE.Vector3[] = [];
  for (let step = 0; step <= 48; step += 1) {
    const t = step / 48;
    const sine = Math.sin(angle) || 1;
    const point = a.clone().multiplyScalar(Math.sin((1 - t) * angle) / sine)
      .add(b.clone().multiplyScalar(Math.sin(t * angle) / sine))
      .normalize()
      .multiplyScalar(1.226 + 0.018 * Math.sin(Math.PI * t));
    points.push(point);
  }
  return points;
}

export function NetworkCoverageVisual3D() {
  const stageRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<GlobeScene | null>(null);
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

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.domElement.className = 'coverage-globe-canvas';
    renderer.domElement.setAttribute('aria-hidden', 'true');
    stage.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 30);
    camera.position.set(0, 0, 4.35);
    scene.add(new THREE.AmbientLight(0xc8e4ff, 1.3));
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.35);
    keyLight.position.set(-3.4, 2.3, 4.5);
    scene.add(keyLight);
    const emeraldFill = new THREE.DirectionalLight(0x4ad7aa, 0.3);
    emeraldFill.position.set(3, -1.4, 2.2);
    scene.add(emeraldFill);

    const globe = new THREE.Group();
    globe.rotation.z = THREE.MathUtils.degToRad(23.5);
    // Face the prime meridian toward the camera; hub coordinates then align with the equirectangular texture.
    globe.rotation.y = -Math.PI / 2;
    scene.add(globe);
    const earthGeometry = new THREE.SphereGeometry(1.22, 80, 56);
    const earthMaterial = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.92, metalness: 0.015 });
    const earth = new THREE.Mesh(earthGeometry, earthMaterial);
    globe.add(earth);
    const textureLoader = new THREE.TextureLoader();
    textureLoader.load(EARTH_TEXTURE, (texture) => {
      if (!sceneRef.current || sceneRef.current.renderer !== renderer) {
        texture.dispose();
        return;
      }
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 4);
      earthMaterial.map = texture;
      earthMaterial.needsUpdate = true;
    }, undefined, () => setWebglAvailable(false));

    const atmosphere = new THREE.Mesh(
      new THREE.SphereGeometry(1.285, 64, 48),
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        vertexShader: 'varying vec3 vNormal; void main(){ vNormal = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
        fragmentShader: 'varying vec3 vNormal; void main(){ float rim = pow(max(0.0, 1.0 - max(dot(normalize(vNormal), vec3(0.0, 0.0, 1.0)), 0.0)), 2.25); gl_FragColor = vec4(0.26, 0.64, 1.0, rim * 0.7); }',
      }),
    );
    globe.add(atmosphere);

    const links: THREE.Line[] = [];
    const routeMaterials = [0x1646ad, 0x078a79, 0x2769bd].map((color) => new THREE.LineDashedMaterial({ color, dashSize: 0.045, gapSize: 0.033, transparent: true, opacity: 0.92 }));
    hubLinks.forEach(([from, to], index) => {
      const start = hubVector(globeHubs[from].lat, globeHubs[from].lon);
      const end = hubVector(globeHubs[to].lat, globeHubs[to].lon);
      const geometry = new THREE.BufferGeometry().setFromPoints(greatCirclePoints(start, end));
      const line = new THREE.Line(geometry, routeMaterials[index % routeMaterials.length]);
      line.computeLineDistances();
      line.userData.routeIndex = index;
      line.userData.routePointCount = geometry.attributes.position.count;
      line.frustumCulled = false;
      globe.add(line);
      links.push(line);
    });

    const nodeGeometry = new THREE.SphereGeometry(0.019, 12, 10);
    const haloGeometry = new THREE.SphereGeometry(0.045, 14, 10);
    const coreMaterials = [0x059669, 0x1746b0, 0x08a58a, 0xf0a41b].map((color) => new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.62, roughness: 0.4 }));
    const halos: THREE.Mesh[] = [];
    globeHubs.forEach((hub, index) => {
      const position = hubVector(hub.lat, hub.lon, 1.236);
      const halo = new THREE.Mesh(haloGeometry, new THREE.MeshBasicMaterial({ color: index % 3 === 1 ? 0x2769bd : 0x11b98a, transparent: true, opacity: 0.2, depthWrite: false }));
      halo.position.copy(position);
      globe.add(halo);
      halos.push(halo);
      const core = new THREE.Mesh(nodeGeometry, coreMaterials[index % coreMaterials.length]);
      core.position.copy(position);
      globe.add(core);
    });

    const resize = () => {
      const width = Math.max(stage.clientWidth, 1);
      const height = Math.max(stage.clientHeight, 1);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(stage);
    resize();
    sceneRef.current = { renderer, scene, camera, globe, links, halos, canvas: renderer.domElement, resizeObserver };

    const handleLost = (event: Event) => {
      event.preventDefault();
      setWebglAvailable(false);
    };
    const handleRestored = () => {
      setWebglAvailable(true);
      resize();
    };
    renderer.domElement.addEventListener('webglcontextlost', handleLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleRestored);

    return () => {
      renderer.domElement.removeEventListener('webglcontextlost', handleLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleRestored);
      resizeObserver.disconnect();
      sceneRef.current = null;
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Line) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => {
            const maybeMapped = material as THREE.Material & { map?: THREE.Texture | null };
            maybeMapped.map?.dispose();
            material.dispose();
          });
        }
      });
      nodeGeometry.dispose();
      haloGeometry.dispose();
      earthGeometry.dispose();
      earthMaterial.dispose();
      routeMaterials.forEach((material) => material.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  useEffect(() => {
    const current = sceneRef.current;
    if (!current || !visible || !webglAvailable) return;
    let frame = 0;
    let previous = performance.now();
    const render = (now: number) => {
      const delta = Math.min((now - previous) / 1000, 0.05);
      previous = now;
      if (motionEnabled && !dragRef.current) {
        current.globe.rotation.y += delta * (Math.PI * 2 / 84);
      }
      if (motionEnabled) {
        current.links.forEach((link) => {
          const index = link.userData.routeIndex as number;
          const pointCount = link.userData.routePointCount as number;
          const progress = ((now / (3400 + (index % 3) * 500)) + index * 0.19) % 1;
          link.geometry.setDrawRange(0, Math.max(2, Math.floor(pointCount * progress)));
        });
        current.halos.forEach((halo, index) => {
          const pulse = 0.78 + (Math.sin(now / 720 + index * 0.82) + 1) * 0.2;
          halo.scale.setScalar(pulse);
          (halo.material as THREE.MeshBasicMaterial).opacity = 0.13 + (pulse - 0.78) * 0.34;
        });
      }
      current.renderer.render(current.scene, current.camera);
      if (motionEnabled) frame = requestAnimationFrame(render);
    };
    render(performance.now());
    return () => cancelAnimationFrame(frame);
  }, [visible, motionEnabled, webglAvailable]);

  const onGlobePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    dragRef.current = { pointerId: event.pointerId, x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
    event.currentTarget.classList.add('is-dragging');
  };

  const onGlobePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    const current = sceneRef.current;
    if (!drag || drag.pointerId !== event.pointerId || !current) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    dragRef.current = { pointerId: drag.pointerId, x: event.clientX, y: event.clientY };
    current.globe.rotation.y += dx * 0.008;
    current.globe.rotation.x += dy * 0.006;
  };

  const stopGlobeDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (dragRef.current?.pointerId !== event.pointerId) return;
    dragRef.current = null;
    event.currentTarget.classList.remove('is-dragging');
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
  };

  const onGlobeKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const current = sceneRef.current;
    if (!current) return;
    const step = 0.12;
    if (event.key === 'ArrowLeft') current.globe.rotation.y -= step;
    else if (event.key === 'ArrowRight') current.globe.rotation.y += step;
    else if (event.key === 'ArrowUp') current.globe.rotation.x -= step;
    else if (event.key === 'ArrowDown') current.globe.rotation.x += step;
    else return;
    event.preventDefault();
  };

  return <div className={`coverage-globe-panel ${visible ? 'is-visible' : ''}`} role="group" aria-label="Interactive three-dimensional globe with illustrative logistics connections">
    <div className="coverage-globe-heading"><span>GLOBAL LOGISTICS NETWORK</span><i><b /> CONNECTED HUBS</i></div>
    <div ref={stageRef} className="coverage-globe-stage" aria-label="Drag to rotate the globe. Use the arrow keys when focused." tabIndex={0} onPointerDown={onGlobePointerDown} onPointerMove={onGlobePointerMove} onPointerUp={stopGlobeDrag} onPointerCancel={stopGlobeDrag} onLostPointerCapture={stopGlobeDrag} onKeyDown={onGlobeKeyDown} />
    {!webglAvailable && <div className="globe-static-fallback" aria-hidden="true"><span>3D globe preview unavailable</span></div>}
    <div className="globe-mode mode-plane" title="Air Freight" aria-label="Air Freight"><Plane /></div>
    <div className="globe-mode mode-ship" title="Ocean Freight" aria-label="Ocean Freight"><Ship /></div>
    <div className="globe-mode mode-truck" title="Road Transport" aria-label="Road Transport"><Truck /></div>
    <div className="globe-mode mode-rail" title="Rail Transport" aria-label="Rail Transport"><TrainFront /></div>
    <div className="globe-drag-hint" aria-hidden="true"><MousePointer2 size={12} /><span>Drag to rotate</span></div>
  </div>;
}
