import { lazy, Suspense } from 'react';

const NetworkControlTower3D = lazy(() => import('./NetworkControlTower3D').then((module) => ({ default: module.NetworkControlTower3D })));

export function HeroControlTower() {
  return <Suspense fallback={<div className="coverage-globe-panel control-tower-panel globe-loading-panel"><div className="coverage-globe-heading"><span>GLOBAL LOGISTICS CONTROL TOWER</span><i><b /> NETWORK CONNECTED</i></div><div className="control-tower-loading" /></div>}>
    <NetworkControlTower3D />
  </Suspense>;
}
