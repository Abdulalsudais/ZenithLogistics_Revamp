import { useEffect, useRef, useState } from 'react';
import { Container, Globe2, MapPinned, Plane, Ship, Truck, TrainFront } from 'lucide-react';
import { globalStatistics } from '../data/siteContent';

function StatIcon({ kind }: { kind: string }) {
  if (kind === 'countries') return <div className="stat-icon-art"><Globe2 /><i className="stat-globe-dot dot-a" /><i className="stat-globe-dot dot-b" /><i className="stat-globe-dot dot-c" /></div>;
  if (kind === 'destinations') return <div className="stat-icon-art"><MapPinned /><i className="stat-route-line" /></div>;
  if (kind === 'shipments') return <div className="stat-icon-art"><Container /><i className="stat-shipment-mark">+</i></div>;
  return <div className="stat-icon-modes"><Plane /><Ship /><Truck /><TrainFront /></div>;
}

function StatCard({ stat, index, started }: { stat: (typeof globalStatistics)[number]; index: number; started: boolean }) {
  const countRef = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!started || !countRef.current) return;
    const node = countRef.current;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      node.textContent = stat.value === 1200 ? stat.value.toLocaleString('en-US') : String(stat.value);
      return;
    }
    const duration = 1450;
    let frame = 0;
    let start = 0;
    const tick = (time: number) => {
      if (!start) start = time;
      const progress = Math.min((time - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const count = Math.round(stat.value * eased);
      node.textContent = stat.value === 1200 ? count.toLocaleString('en-US') : String(count);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    const delay = window.setTimeout(() => { frame = requestAnimationFrame(tick); }, index * 140);
    return () => { window.clearTimeout(delay); cancelAnimationFrame(frame); };
  }, [started, stat.value, index]);

  return <article className={'global-stat-card ' + (started ? 'stats-started' : '')}>
    <div className="global-stat-top"><span className="global-stat-icon"><StatIcon kind={stat.icon} /></span><span className="stat-index">0{index + 1}</span></div>
    <div className="global-stat-number"><span ref={countRef}>0</span><span>{stat.suffix}</span></div>
    <h3>{stat.label}</h3>
    <p>{stat.supporting}</p>
  </article>;
}

export function GlobalStats() {
  const sectionRef = useRef<HTMLElement>(null);
  const [started, setStarted] = useState(false);
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      setStarted(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setStarted(true);
        observer.disconnect();
      }
    }, { threshold: 0.2 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return <section className="global-stats-section" ref={sectionRef} aria-labelledby="global-stats-title">
    <img className="global-stats-background" src="/images/global-logistics-dashboard.jpg" width="1536" height="1024" loading="lazy" decoding="async" alt="" aria-hidden="true" />
    <div className="container">
      <div className="global-stats-heading"><span className="stats-eyebrow"><i />GLOBAL CAPABILITIES</span><h2 id="global-stats-title">Global Logistics at a Glance</h2><p>Connected reach, shipment experience, and transport options for your business.</p></div>
      <div className="global-stats-grid">{globalStatistics.map((stat, index) => <StatCard key={stat.label} stat={stat} index={index} started={started} />)}</div>
    </div>
  </section>;
}
