import { useEffect, useRef, useState } from 'react';
import type { FestivalThemeId } from '../config/festivalCalendar';

type MotionLayer = { key: string; theme: FestivalThemeId; exiting: boolean };

function DiwaliMotion() {
  return <>
    <div className="motion-diya diya-one"><svg viewBox="0 0 56 48"><path d="M7 29h42c-3 10-10 15-21 15S10 39 7 29Z"/><path d="M14 25c5 3 23 3 28 0"/><path className="diya-flame" d="M28 3c-7 9 7 11 0 20-7-9 7-11 0-20Z"/></svg></div>
    <div className="motion-diya diya-two"><svg viewBox="0 0 56 48"><path d="M7 29h42c-3 10-10 15-21 15S10 39 7 29Z"/><path d="M14 25c5 3 23 3 28 0"/><path className="diya-flame" d="M28 3c-7 9 7 11 0 20-7-9 7-11 0-20Z"/></svg></div>
    <div className="motion-gold-specks"><i/><i/><i/><i/><i/><i/></div>
  </>;
}

function HoliMotion() {
  return <div className="holi-powder-field" aria-hidden="true">{Array.from({ length: 7 }, (_, burst) => <div className={`holi-burst holi-burst-${burst + 1}`} key={burst}>{Array.from({ length: 12 }, (_, i) => <i className={`holi-burst-dot burst-${i + 1}`} key={i} />)}</div>)}</div>;
}

function TricolorRibbon() {
  return <svg className="motion-ribbon" viewBox="0 0 700 170" preserveAspectRatio="none" aria-hidden="true">
    <path className="ribbon-saffron" d="M-20 50 C130 4 170 120 330 70 S520 22 730 68" />
    <path className="ribbon-white" d="M-20 66 C130 20 170 136 330 86 S520 38 730 84" />
    <path className="ribbon-green" d="M-20 82 C130 36 170 152 330 102 S520 54 730 100" />
  </svg>;
}

function ChakraMotion() {
  return <svg className="motion-chakra" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="48"/><circle cx="60" cy="60" r="8"/><g className="chakra-spokes">{Array.from({ length: 24 }, (_, i) => <path key={i} d="M60 13v39" transform={`rotate(${i * 15} 60 60)`}/>)}</g></svg>;
}

function LanternMotion() {
  return <div className="motion-lantern-scene" aria-hidden="true">
    <svg className="motion-crescent" viewBox="0 0 90 90"><path d="M58 8a37 37 0 1 0 25 64A40 40 0 0 1 58 8Z"/><path d="m69 15 3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1Z"/></svg>
    {[0,1,2].map((item) => <svg className={`motion-lantern lantern-${item + 1}`} viewBox="0 0 48 90" key={item}><path d="M24 0v18M14 18h20l4 10-5 6v28l-9 10-9-10V34l-5-6 4-10ZM15 39h18M19 58h10M24 72v12"/><path className="lantern-light" d="M24 37c-7 9 7 12 0 20-7-8 7-11 0-20Z"/></svg>)}
  </div>;
}

function EidFitrMotion() {
  return <div className="eid-particle-field" aria-hidden="true">{Array.from({ length: 10 }, (_, i) => <i className={`eid-particle particle-${i + 1}`} key={i} />)}</div>;
}

function EidAdhaMotion() {
  return <svg className="motion-geometric" viewBox="0 0 180 180" aria-hidden="true"><g className="geometric-rosette"><path d="M90 10 105 39 137 29 141 61 171 75 151 100 169 127 137 137 130 169 100 153 75 171 61 141 29 137 39 105 10 90 39 75 29 43 61 39 75 10Z"/><path d="M90 32 104 58 132 48 122 76 148 90 122 104 132 132 104 122 90 148 76 122 48 132 58 104 32 90 58 76 48 48 76 58Z"/><circle cx="90" cy="90" r="12"/></g></svg>;
}

function PongalMotion() {
  return <div className="pongal-scene" aria-hidden="true">
    <svg className="motion-sugarcane cane-left" viewBox="0 0 70 180"><path d="M34 178C38 112 25 64 32 7M35 105c-21-7-25-20-26-34 18 4 27 15 26 34ZM32 74c20-6 28-18 31-33-18 3-29 14-31 33ZM35 139c-20-7-27-18-30-32 19 3 28 14 30 32Z"/></svg>
    <svg className="motion-sugarcane cane-right" viewBox="0 0 70 180"><path d="M34 178C38 112 25 64 32 7M35 105c-21-7-25-20-26-34 18 4 27 15 26 34ZM32 74c20-6 28-18 31-33-18 3-29 14-31 33ZM35 139c-20-7-27-18-30-32 19 3 28 14 30 32Z"/></svg>
    <svg className="motion-pongal-pot" viewBox="0 0 100 90"><path d="M18 33h64l-7 45H25l-7-45ZM13 33h74M31 25c4-8 34-8 38 0"/><path className="pot-steam steam-one" d="M39 19c-9-8 7-9 0-17M51 19c-9-8 7-9 0-17M63 19c-9-8 7-9 0-17"/></svg>
  </div>;
}

function ChristmasMotion() {
  return <div className="christmas-snow" aria-hidden="true">{Array.from({ length: 14 }, (_, i) => <i className={`snowflake snow-${i + 1}`} key={i}>{String.fromCharCode(10052)}</i>)}</div>;
}

function NewYearMotion() {
  const rays = 'M60 7v22 M60 91v22 M7 60h22 M91 60h22 M22 22l16 16 M82 82l16 16 M98 22 82 38 M38 82 22 98';
  return <div className="new-year-scene">
    <svg className="new-year-firework new-year-firework-one" viewBox="0 0 120 120"><g className="new-year-rays"><path d={rays} /><circle cx="60" cy="60" r="4" /></g></svg>
    <svg className="new-year-firework new-year-firework-two" viewBox="0 0 120 120"><g className="new-year-rays"><path d={rays} /><circle cx="60" cy="60" r="4" /></g></svg>
    <div className="new-year-particles">{Array.from({ length: 3 }, (_, burst) => <span className={`new-year-burst new-year-burst-${burst + 1}`} key={burst}>{Array.from({ length: 8 }, (_, particle) => <i key={particle} />)}</span>)}</div>
  </div>;
}

function FestivalArtwork({ theme }: { theme: FestivalThemeId }) {
  switch (theme) {
    case 'diwali': return <DiwaliMotion />;
    case 'holi': return <HoliMotion />;
    case 'independence': return <TricolorRibbon />;
    case 'republic': return <ChakraMotion />;
    case 'ramadan': return <LanternMotion />;
    case 'eid-fitr': return <EidFitrMotion />;
    case 'eid-adha': return <EidAdhaMotion />;
    case 'pongal': return <PongalMotion />;
    case 'christmas': return <ChristmasMotion />;
    case 'new-year': return null;
  }
}

function GlobalArtwork({ theme }: { theme: FestivalThemeId }) {
  switch (theme) {
    case 'holi': return <HoliMotion />;
    case 'christmas': return <ChristmasMotion />;
    case 'eid-fitr': return <EidFitrMotion />;
    case 'republic': return <div className="festival-nav-decoration festival-nav-republic"><ChakraMotion /></div>;
    case 'ramadan': return <div className="festival-nav-decoration festival-nav-ramadan"><LanternMotion /></div>;
    case 'eid-adha': return <div className="festival-nav-decoration festival-nav-eid-adha"><EidAdhaMotion /></div>;
    case 'pongal': return <div className="festival-nav-decoration festival-nav-pongal"><PongalMotion /></div>;
    case 'new-year': return <NewYearMotion />;
    default: return null;
  }
}

export function FestivalMotionLayer({ themeId, scope = 'global' }: { themeId: FestivalThemeId | null; scope?: 'global' | 'hero' }) {
  const [layers, setLayers] = useState<MotionLayer[]>(() => themeId ? [{ key: themeId, theme: themeId, exiting: false }] : []);
  const [pageVisible, setPageVisible] = useState(() => document.visibilityState === 'visible');
  const currentTheme = useRef(themeId);

  useEffect(() => {
    const updateVisibility = () => setPageVisible(document.visibilityState === 'visible');
    document.addEventListener('visibilitychange', updateVisibility);
    return () => document.removeEventListener('visibilitychange', updateVisibility);
  }, []);

  useEffect(() => {
    if (currentTheme.current === themeId) return;
    currentTheme.current = themeId;
    setLayers((previous) => [
      ...previous.map((layer) => ({ ...layer, exiting: true })),
      ...(themeId ? [{ key: `${themeId}-${Date.now()}`, theme: themeId, exiting: false }] : []),
    ].slice(-2));
    const timer = window.setTimeout(() => setLayers((previous) => previous.filter((layer) => !layer.exiting)), 420);
    return () => window.clearTimeout(timer);
  }, [themeId]);

  return <div className={`festival-motion-stack festival-motion-${scope} ${pageVisible ? '' : 'is-page-hidden'}`} aria-hidden="true">
    {layers.map((layer) => <div key={layer.key} className={`festival-motion-layer ${layer.exiting ? 'is-exiting' : 'is-entering'}`}>
      {scope === 'global' ? <GlobalArtwork theme={layer.theme} /> : <FestivalArtwork theme={layer.theme} />}
    </div>)}
  </div>;
}
