import React, { lazy, Suspense, useState, useRef } from 'react';
import { ArrowUpRight, ChevronDown, Plane, Anchor, ShieldCheck, Compass, Sparkles } from 'lucide-react';

const NetworkControlTower3D = lazy(() => import('./NetworkControlTower3D').then((module) => ({ default: module.NetworkControlTower3D })));

interface HeroProps {
  onExploreServices: () => void;
  onRequestQuote: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreServices, onRequestQuote }) => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    // Calculate rotation angles (max ±12 degrees)
    const rotateX = -(y / (rect.height / 2)) * 10;
    const rotateY = (x / (rect.width / 2)) * 10;
    setTilt({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setIsHovered(false);
  };

  return (
    <section
      id="home"
      className="relative min-h-[92vh] sm:min-h-screen pt-28 pb-12 flex flex-col justify-between overflow-hidden bg-[#EAF1F5]"
    >
      {/* Background Banner Globe Watermark on the far left */}
      <div className="absolute -left-28 sm:-left-20 top-1/2 -translate-y-1/2 pointer-events-none select-none z-0">
        <img
          src="/images/banner_shape.png"
          alt=""
          aria-hidden="true"
          className="w-[500px] h-[500px] sm:w-[700px] sm:h-[700px] object-contain opacity-65 mix-blend-multiply"
        />
      </div>

      {/* Ambient background illumination */}
      <div className="absolute right-10 top-1/3 w-[550px] h-[550px] bg-white/60 rounded-full blur-3xl pointer-events-none -z-0" />
      <div className="absolute right-1/4 top-1/2 w-[350px] h-[350px] bg-[#041E96]/10 rounded-full blur-[100px] pointer-events-none -z-0" />

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 my-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Headlines & CTA (lg:col-span-7) */}
          <div className="lg:col-span-7">
            {/* Eyebrow Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 border border-[#17394D]/15 shadow-xs mb-6 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-[#041E96] animate-pulse" />
              <span className="text-[11px] sm:text-xs font-extrabold tracking-[0.2em] text-[#2F5D78] uppercase">
                DRIVEN BY PRECISION.
              </span>
            </div>

            {/* Main Display Headline */}
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[80px] font-extrabold text-[#17394D] font-serif leading-[1.06] tracking-tight mb-6">
              Delivered With{' '}
              <span className="italic font-normal text-[#041E96] relative inline-block">
                Care.
                <svg
                  className="absolute left-0 -bottom-2 w-full h-3 text-[#F59E0B]/60"
                  viewBox="0 0 100 20"
                  preserveAspectRatio="none"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                >
                  <path d="M0,15 Q50,0 100,15" />
                </svg>
              </span>
            </h1>

            {/* Subtext */}
            <p className="text-base sm:text-lg text-[#4A5568] leading-relaxed max-w-xl font-sans mb-8">
              At Zenith Logistics, we specialize in delivering comprehensive, end-to-end supply chain
              solutions that are reliable, efficient, and tailored to your business needs.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-10">
              <button
                onClick={onExploreServices}
                className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 bg-[#041E96] text-white rounded-full font-bold text-sm sm:text-base tracking-wide hover:bg-[#17394D] transition-all duration-300 shadow-lg shadow-[#041E96]/25 hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] group"
              >
                <span>Explore Our Services</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>

              <button
                onClick={onRequestQuote}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white/90 hover:bg-white text-[#17394D] border border-[#17394D]/20 rounded-full font-semibold text-sm sm:text-base transition-all duration-300 shadow-sm hover:shadow-md active:scale-[0.98]"
              >
                <span>Instant Rate Quote</span>
              </button>
            </div>

            {/* Quick Metrics Indicators */}
            <div className="grid grid-cols-3 gap-4 sm:gap-8 pt-6 border-t border-[#17394D]/10 max-w-lg">
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-[#17394D] font-serif">100%</div>
                <div className="text-xs text-[#2F5D78] font-medium mt-0.5">End-to-End Care</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-[#17394D] font-serif">AEO</div>
                <div className="text-xs text-[#2F5D78] font-medium mt-0.5">Customs Broker</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-[#17394D] font-serif">24/7</div>
                <div className="text-xs text-[#2F5D78] font-medium mt-0.5">Live Consignment</div>
              </div>
            </div>
          </div>

          {/* Right Column: control tower in the hero; the Network section keeps its rotating globe. */}
          <div className="lg:col-span-5 flex items-center justify-center relative">
            <div className="w-full max-w-[540px] hero-control-tower-slot">
              <Suspense fallback={<div className="coverage-globe-panel control-tower-panel globe-loading-panel"><div className="coverage-globe-heading"><span>GLOBAL LOGISTICS CONTROL TOWER</span><i><b /> NETWORK CONNECTED</i></div><div className="control-tower-loading" /></div>}>
                <NetworkControlTower3D />
              </Suspense>
            </div>
            <div
              ref={cardRef}
              onMouseMove={handleMouseMove}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={handleMouseLeave}
              onClick={onExploreServices}
              className="relative cursor-pointer group select-none transition-transform duration-200 ease-out hero-legacy-logo"
              style={{
                perspective: 1000,
                transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
              }}
            >
              {/* Concentric Orbital Decorative Rings */}
              <div className="absolute inset-0 -m-8 sm:-m-12 border border-[#2F5D78]/20 rounded-full animate-spin-slow pointer-events-none" />
              <div
                className="absolute inset-0 -m-14 sm:-m-20 border border-dashed border-[#041E96]/20 rounded-full pointer-events-none"
                style={{ animation: 'spin-slow 60s linear infinite reverse' }}
              />

              {/* Luminous Glow Behind 3D Logo */}
              <div className="absolute inset-4 bg-gradient-to-tr from-[#041E96]/20 to-[#3B82F6]/30 rounded-full blur-3xl opacity-75 group-hover:opacity-100 transition-opacity" />

              {/* Main 3D Logo Card Container */}
              <div className="relative w-72 sm:w-84 md:w-96 aspect-square rounded-3xl p-4 flex items-center justify-center transition-all duration-300">
                {/* 3D Metal Zenith Logo Image with multiply blend mode to seamlessly match #EAF1F5 */}
                <div className="relative w-full h-full flex items-center justify-center animate-float">
                  <img
                    src="/images/zenith-3d-logo.png"
                    alt="Zenith 3D Emblem"
                    className="w-full h-full object-contain mix-blend-multiply drop-shadow-2xl transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Soft Simulated Ground Contact Shadow */}
                  <div className="absolute -bottom-4 w-3/4 h-6 bg-[#17394D]/15 rounded-full blur-md group-hover:scale-95 group-hover:opacity-70 transition-all duration-500" />
                </div>
              </div>

              {/* Floating Interactive Badge 1: Top Right (Multimodal Charter) */}
              <div className="absolute -top-3 -right-2 sm:-right-4 bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-2xl border border-[#17394D]/10 shadow-lg flex items-center gap-2 transform transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">
                <div className="w-7 h-7 rounded-lg bg-[#041E96]/10 text-[#041E96] flex items-center justify-center">
                  <Plane className="w-4 h-4 transform -rotate-45" />
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#2F5D78]">
                    Global Transit
                  </div>
                  <div className="text-xs font-bold text-[#17394D]">Air & Sea Freight</div>
                </div>
              </div>

              {/* Floating Interactive Badge 2: Bottom Left (AEO Customs Certified) */}
              <div className="absolute -bottom-3 -left-2 sm:-left-4 bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-2xl border border-[#17394D]/10 shadow-lg flex items-center gap-2 transform transition-all duration-300 group-hover:translate-y-1 group-hover:-translate-x-1">
                <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                    Precision
                  </div>
                  <div className="text-xs font-bold text-[#17394D]">AEO Certified Broker</div>
                </div>
              </div>

              {/* Interactive Hover Hint Tooltip */}
              <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                <span className="text-[11px] font-bold tracking-wider uppercase text-[#041E96] bg-white/90 backdrop-blur-md px-3 py-1 rounded-full border border-[#041E96]/20 shadow-sm whitespace-nowrap">
                  Click to Explore Services ↓
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Clean Scroll-Down Cue */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-4">
        <button
          onClick={onExploreServices}
          className="group inline-flex items-center gap-3 text-xs font-bold tracking-widest text-[#2F5D78] uppercase hover:text-[#17394D] transition-colors"
        >
          <span className="w-8 h-8 rounded-full border border-[#17394D]/20 flex items-center justify-center group-hover:border-[#041E96] group-hover:bg-[#041E96]/5 transition-all">
            <ChevronDown className="w-4 h-4 text-[#041E96] group-hover:translate-y-0.5 transition-transform" />
          </span>
          <span>Explore our core services</span>
        </button>
      </div>
    </section>
  );
};
