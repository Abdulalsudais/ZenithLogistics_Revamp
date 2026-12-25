import { useEffect, useRef, useState } from 'react';
import { Plane, Ship, TrainFront, Truck } from 'lucide-react';

const hubs = [
  [166, 173], [207, 124], [267, 99], [328, 111], [378, 151], [395, 211],
  [367, 272], [316, 310], [251, 320], [192, 286], [151, 232], [285, 191],
] as const;

const routes = [
  'M166 173 Q213 93 267 99', 'M267 99 Q335 75 378 151',
  'M378 151 Q433 207 395 211', 'M395 211 Q412 282 367 272',
  'M367 272 Q310 342 251 320', 'M251 320 Q172 329 151 232',
  'M151 232 Q123 184 166 173', 'M166 173 Q253 145 328 111',
  'M207 124 Q277 202 395 211', 'M192 286 Q285 242 367 272',
  'M166 173 Q241 245 316 310', 'M207 124 Q247 160 285 191',
  'M285 191 Q340 170 378 151', 'M285 191 Q236 231 192 286',
] as const;

export function NetworkCoverageVisual() {
  const panelRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [motionEnabled, setMotionEnabled] = useState(true);

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setMotionEnabled(false);
      setVisible(true);
      return;
    }
    if (!('IntersectionObserver' in window)) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.18 });
    observer.observe(panel);
    return () => observer.disconnect();
  }, []);

  return <div ref={panelRef} className={`coverage-globe-panel ${visible ? 'is-visible' : ''}`} role="img" aria-label="Illustrative rotating globe with a circular network of connected international hubs and air, ocean, road and rail symbols">
    <div className="coverage-globe-heading"><span>GLOBAL LOGISTICS NETWORK</span><i><b /> CONNECTED HUBS</i></div>
    <svg className="coverage-globe-svg" viewBox="0 0 600 440" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
      <defs>
        <radialGradient id="zenithGlobeFill" cx="30%" cy="24%" r="82%"><stop stopColor="#fff" stopOpacity=".98" /><stop offset=".42" stopColor="#d9efff" stopOpacity=".86" /><stop offset=".78" stopColor="#9dc9e6" stopOpacity=".76" /><stop offset="1" stopColor="#6b9dc0" stopOpacity=".58" /></radialGradient>
        <radialGradient id="zenithGlobeAura"><stop stopColor="#7cc2ed" stopOpacity=".25" /><stop offset="1" stopColor="#7cc2ed" stopOpacity="0" /></radialGradient>
        <linearGradient id="zenithNetworkLine" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#1746b0" /><stop offset="1" stopColor="#059669" /></linearGradient>
        <clipPath id="zenithGlobeClip"><circle cx="274" cy="218" r="139" /></clipPath>
      </defs>
      <circle className="globe-aura" cx="274" cy="218" r="188" fill="url(#zenithGlobeAura)" />
      <ellipse className="globe-orbit globe-orbit-wide" cx="274" cy="218" rx="201" ry="75" />
      <ellipse className="globe-orbit globe-orbit-tilted" cx="274" cy="218" rx="171" ry="111" transform="rotate(-24 274 218)" />
      <ellipse className="globe-orbit globe-orbit-inner" cx="274" cy="218" rx="154" ry="54" transform="rotate(29 274 218)" />
      <g className="globe-surface">
        <circle className="globe-sphere" cx="274" cy="218" r="139" fill="url(#zenithGlobeFill)" />
        <g clipPath="url(#zenithGlobeClip)">
          <path className="globe-land" d="M149 142 169 119 198 111 216 119 225 135 244 141 239 157 222 164 217 180 198 188 188 207 173 199 168 181 152 172 140 155ZM220 210 236 198 253 204 261 218 255 235 265 248 261 272 249 296 238 285 233 263 221 246 214 226ZM279 136 294 120 315 121 325 132 342 133 348 144 370 144 387 157 410 159 425 177 411 188 392 186 381 198 364 194 352 205 335 198 326 184 310 178 297 166 280 161ZM304 183 325 181 338 191 343 207 334 221 330 241 316 259 305 253 300 234 289 217 292 197ZM387 226 407 220 425 227 432 242 423 252 405 250 392 242Z" />
          <g className="globe-graticule"><ellipse cx="274" cy="218" rx="43" ry="139" /><ellipse cx="274" cy="218" rx="88" ry="139" /><ellipse cx="274" cy="218" rx="132" ry="139" /><path d="M136 218h276M144 178c76 29 184 29 260 0M144 258c76-29 184-29 260 0M164 112c68 25 150 25 220 0M164 324c68-25 150-25 220 0" /></g>
          {routes.map((route, i) => <path key={route} id={i === 0 ? 'globeRouteNorth' : i === 5 ? 'globeRouteSouth' : undefined} className={`globe-network-path ${i % 3 === 1 ? 'network-path-late' : ''} ${i % 3 === 2 ? 'network-path-later' : ''}`} d={route} />)}
          {hubs.map(([cx, cy], i) => <g key={`${cx}-${cy}`} className={`globe-hub hub-${i + 1}`} style={{ animationDelay: `${i * 180}ms` }}><circle className="hub-halo" cx={cx} cy={cy} r="10" /><circle className="hub-core" cx={cx} cy={cy} r="4" /></g>)}
        </g>
        <circle className="globe-edge" cx="274" cy="218" r="139" />
        <ellipse className="globe-shine" cx="230" cy="157" rx="48" ry="22" />
        {motionEnabled && visible && <><circle className="globe-packet" r="3.5"><animateMotion dur="9s" repeatCount="indefinite"><mpath href="#globeRouteNorth" /></animateMotion></circle><circle className="globe-packet globe-packet-two" r="3.5"><animateMotion dur="11s" begin="-2.8s" repeatCount="indefinite"><mpath href="#globeRouteSouth" /></animateMotion></circle></>}
      </g>
    </svg>
    <div className="globe-mode mode-plane" aria-hidden="true"><Plane /></div>
    <div className="globe-mode mode-ship" aria-hidden="true"><Ship /></div>
    <div className="globe-mode mode-truck" aria-hidden="true"><Truck /></div>
    <div className="globe-mode mode-rail" aria-hidden="true"><TrainFront /></div>
  </div>;
}
