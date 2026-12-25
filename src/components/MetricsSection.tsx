import React, { useState, useEffect, useRef } from 'react';
import { ArrowUpRight, Globe, Leaf, Zap, Shield, Target } from 'lucide-react';

interface MetricsSectionProps {
  onKnowMore: () => void;
}

export const MetricsSection: React.FC<MetricsSectionProps> = ({ onKnowMore }) => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [goodsCount, setGoodsCount] = useState(0);
  const [clientsCount, setClientsCount] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);

          // Animate goods to 1,000+
          const goodsTarget = 1000;
          const duration = 1800;
          const startTime = performance.now();

          const animateNumbers = (currentTime: number) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out cubic
            const easeOut = 1 - Math.pow(1 - progress, 3);

            setGoodsCount(Math.floor(easeOut * goodsTarget));
            setClientsCount(Math.floor(easeOut * 50));

            if (progress < 1) {
              requestAnimationFrame(animateNumbers);
            } else {
              setGoodsCount(1000);
              setClientsCount(50);
            }
          };

          requestAnimationFrame(animateNumbers);
        }
      },
      { threshold: 0.25 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  const pillars = [
    {
      icon: Globe,
      title: 'Global Network Access',
      description: 'Logistics professionals with deep industry knowledge and worldwide customs port access.',
    },
    {
      icon: Target,
      title: 'Tailor-Made Strategies',
      description: 'Supply chain frameworks engineered specifically around your margin and transit goals.',
    },
    {
      icon: Leaf,
      title: 'Eco-Conscious Transport',
      description: 'Environmentally responsible routing that actively reduces emissions and carbon intensity.',
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="ftwz"
      className="py-24 sm:py-32 bg-[#0A192F] text-white relative overflow-hidden"
    >
      {/* Subtle Dotted World Map Backdrop */}
      <div className="absolute inset-0 opacity-15 pointer-events-none select-none">
        <svg
          className="w-full h-full object-cover"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1000 500"
          fill="none"
        >
          <defs>
            <pattern id="dotPattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.5" fill="#3B82F6" opacity="0.6" />
            </pattern>
          </defs>
          <rect width="1000" height="500" fill="url(#dotPattern)" />
          {/* Constellation lines */}
          <path
            d="M 180,180 Q 300,100 550,220 T 820,180"
            stroke="#041E96"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            fill="none"
          />
          <path
            d="M 550,220 Q 700,320 850,260"
            stroke="#3B82F6"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            fill="none"
          />
        </svg>
      </div>

      {/* Royal blue ambient accent light */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#041E96]/20 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Heading and Overview */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#041E96]/40 border border-[#3B82F6]/30 text-[#93C5FD]">
              <span className="w-2 h-2 rounded-full bg-[#3B82F6] animate-pulse" />
              <span className="text-[11px] font-extrabold tracking-widest uppercase">
                WHY CHOOSE ZENITH LOGISTICS?
              </span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold font-serif leading-[1.15] text-white">
              We Are Logistics Improving Our Skills To Fulfill Delivery Of Any Level!
            </h2>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-sans">
              Logistics professionals with deep industry knowledge and global network access.
              Tailor-made logistics strategies that align with your business goals.
              Environmentally responsible logistics, reducing carbon footprint through smart transport
              planning.
            </p>

            {/* 3 Pillars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              {pillars.map((pil, idx) => {
                const Icon = pil.icon;
                return (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-[#3B82F6]/40 transition-all hover:-translate-y-1"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#041E96]/60 text-[#93C5FD] flex items-center justify-center mb-3">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-sm text-white mb-1.5">{pil.title}</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">{pil.description}</p>
                  </div>
                );
              })}
            </div>

            {/* CTA Button */}
            <div className="pt-4">
              <button
                onClick={onKnowMore}
                className="inline-flex items-center gap-3 px-8 py-4 bg-[#041E96] hover:bg-[#3B82F6] text-white rounded-full font-bold text-sm sm:text-base transition-all duration-300 shadow-xl shadow-[#041E96]/40 group"
              >
                <span>To Know More About Us</span>
                <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>
          </div>

          {/* Right Column: Animated Counter Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
              {/* Metric 1: Delivered Goods */}
              <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-white/[0.08] to-white/[0.02] border border-white/15 backdrop-blur-xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-28 h-28 bg-[#3B82F6]/10 rounded-bl-full pointer-events-none group-hover:scale-125 transition-transform" />

                <div className="text-xs font-bold tracking-widest text-[#93C5FD] uppercase mb-2">
                  Cumulative Cargo Volume
                </div>
                <div className="text-5xl sm:text-6xl font-extrabold text-white font-serif tracking-tight flex items-baseline gap-1">
                  <span>{goodsCount.toLocaleString()}</span>
                  <span className="text-[#F59E0B] font-sans">+</span>
                </div>
                <div className="text-base font-semibold text-slate-200 mt-2">
                  Delivered Goods
                </div>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  Heavy machinery, high-value electronics, pharmaceuticals, and containerized consumer items successfully dispatched.
                </p>
              </div>

              {/* Metric 2: Clients Worldwide */}
              <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-white/[0.08] to-white/[0.02] border border-white/15 backdrop-blur-xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-28 h-28 bg-[#F59E0B]/10 rounded-bl-full pointer-events-none group-hover:scale-125 transition-transform" />

                <div className="text-xs font-bold tracking-widest text-[#F59E0B] uppercase mb-2">
                  Enterprise Partners
                </div>
                <div className="text-5xl sm:text-6xl font-extrabold text-white font-serif tracking-tight flex items-baseline gap-1">
                  <span>{clientsCount}</span>
                  <span className="text-[#3B82F6] font-sans">+</span>
                </div>
                <div className="text-base font-semibold text-slate-200 mt-2">
                  Clients Worldwide
                </div>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  Long-term partnerships across India, Southeast Asia, the Middle East, Europe, and North America.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
