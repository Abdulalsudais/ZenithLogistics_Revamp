import { lazy, Suspense, useEffect, useRef, useState } from 'react';

const NetworkControlTower3D = lazy(() => import('./NetworkControlTower3D').then((module) => ({ default: module.NetworkControlTower3D })));

export function NetworkCoverageVisualLazy() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [nearViewport, setNearViewport] = useState(false);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;
    if (!('IntersectionObserver' in window)) {
      setNearViewport(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setNearViewport(true);
        observer.disconnect();
      }
    }, { rootMargin: '240px 0px' });
    observer.observe(wrapper);
    return () => observer.disconnect();
  }, []);

  return <div ref={wrapperRef} className="network-globe-lazy-slot">
    {nearViewport ? <Suspense fallback={<div className="coverage-globe-panel globe-loading-panel"><div className="coverage-globe-heading"><span>GLOBAL LOGISTICS CONTROL TOWER</span><i><b /> NETWORK CONNECTED</i></div><div className="control-tower-loading" /></div>}><NetworkControlTower3D /></Suspense> : <div className="coverage-globe-panel globe-loading-panel"><div className="coverage-globe-heading"><span>GLOBAL LOGISTICS CONTROL TOWER</span><i><b /> NETWORK CONNECTED</i></div><div className="control-tower-loading" /></div>}
  </div>;
}
