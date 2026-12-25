import React, { useState } from 'react';
import {
  ArrowUpRight,
  ChevronRight,
  CheckCircle2,
  Globe,
  Warehouse,
  ShieldCheck,
  Truck,
} from 'lucide-react';

interface StageInfo {
  index: number;
  id: string;
  eyebrow: string;
  headline: string;
  copy: string;
  tags: string[];
  icon: React.ComponentType<{ className?: string }>;
}

const STAGES: StageInfo[] = [
  {
    index: 0,
    id: '01',
    eyebrow: 'GLOBAL REACH',
    headline: 'Freight Forwarding',
    copy: 'Zenith is a full-service freight forwarder moving cargo by air, ocean, road, and rail. We handle end-to-end logistics—booking, documentation, customs clearance, consolidation, insurance, and last-mile delivery—so you get reliable transit times, real-time visibility, and a single point of contact from pickup to POD.',
    tags: ['Multimodal Transit', 'Air & Ocean Charter', 'Real-Time Telemetry'],
    icon: Globe,
  },
  {
    index: 1,
    id: '02',
    eyebrow: 'SMART STORAGE',
    headline: 'Warehousing & Distribution',
    copy: 'Zenith provides secure, tech-enabled warehousing solutions for short- and long-term storage, order fulfillment, and distribution—ensuring inventory accuracy, faster deliveries, and supply chain flexibility tailored to your business needs.',
    tags: ['FTWZ Bonded Storage', 'WMS Cloud Tracking', 'Automated Fulfillment'],
    icon: Warehouse,
  },
  {
    index: 2,
    id: '03',
    eyebrow: 'SEAMLESS COMPLIANCE',
    headline: 'Customs Clearance & Brokerage',
    copy: 'Zenith offers efficient and compliant customs brokerage services, ensuring hassle-free clearance of your imports and exports with minimal delays. We handle documentation, duty calculation, HS classification, and regulatory compliance for smooth international trade operations.',
    tags: ['AEO Certified Broker', 'Instant HS Code Match', 'Zero Regulatory Delays'],
    icon: ShieldCheck,
  },
  {
    index: 3,
    id: '04',
    eyebrow: 'LAST-MILE VELOCITY',
    headline: 'E-Commerce & Insured Logistics',
    copy: 'From rapid doorstep fulfillment to tailored insurance brokerage safeguarding your cargo against transit risks, we connect you with seamless last-mile delivery and comprehensive, cost-effective coverage for domestic and international shipments.',
    tags: ['Doorstep Express Delivery', 'Transit Risk Underwriting', 'Automated Reverse Logistics'],
    icon: Truck,
  },
];

interface ServicesShowcaseProps {
  onOpenAllServices: () => void;
  onRequestQuoteForStage: (stageName: string) => void;
}

export const ServicesShowcase: React.FC<ServicesShowcaseProps> = ({
  onOpenAllServices,
  onRequestQuoteForStage,
}) => {
  const [activeStageIndex, setActiveStageIndex] = useState<number>(0);
  const activeStage = STAGES[activeStageIndex];
  const progressPercent = ((activeStageIndex + 1) / STAGES.length) * 100;

  return (
    <section
      id="services"
      className="relative w-full py-20 sm:py-28 bg-[#EAF1F5] overflow-hidden"
    >
      {/* Subtle Ambient Background Accents */}
      <div className="absolute right-0 top-1/4 w-96 h-96 bg-white/50 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute left-0 bottom-0 w-80 h-80 bg-[#041E96]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Control Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/90 backdrop-blur-md border border-[#17394D]/15 text-xs font-semibold text-[#17394D] shadow-xs">
            <span className="w-2 h-2 rounded-full bg-[#F59E0B]" />
            <span>Core Supply Chain Services</span>
          </div>

          <button
            onClick={onOpenAllServices}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/90 hover:bg-[#041E96] text-xs font-bold text-[#041E96] hover:text-white border border-[#17394D]/15 shadow-xs hover:shadow-md transition-all group active:scale-95"
          >
            <span>All Services</span>
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

        {/* Main 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Active Service Spotlight Card */}
          <div className="lg:col-span-6 xl:col-span-5 flex flex-col gap-4">
            <div className="glass-card rounded-3xl p-6 sm:p-10 border border-white/80 shadow-2xl relative overflow-hidden flex-1 flex flex-col justify-between transition-all duration-300">
              {/* Top Stage Progress Bar */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#EAF1F5]">
                <div
                  className="h-full bg-[#041E96] transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              <div>
                {/* Eyebrow & Index */}
                <div className="flex items-center justify-between mb-4">
                  <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#041E96]/10 text-[#041E96] text-[10px] font-extrabold tracking-widest uppercase">
                    {activeStage.eyebrow}
                  </div>
                  <div className="font-mono text-xs sm:text-sm font-bold text-[#2F5D78]">
                    <span className="text-[#041E96] text-base">{activeStage.id}</span>
                    <span className="opacity-40"> / 04</span>
                  </div>
                </div>

                {/* Headline */}
                <h2 className="text-2xl sm:text-4xl font-extrabold text-[#17394D] font-serif leading-tight mb-4">
                  {activeStage.headline}
                </h2>

                {/* Copy */}
                <p className="text-sm sm:text-base text-[#4A5568] leading-relaxed mb-6">
                  {activeStage.copy}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {activeStage.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#EAF1F5] text-xs font-medium text-[#17394D]"
                    >
                      <CheckCircle2 className="w-3 h-3 text-[#041E96]" />
                      <span>{tag}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={() => onRequestQuoteForStage(activeStage.headline)}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#041E96] text-white rounded-xl text-xs sm:text-sm font-bold hover:bg-[#17394D] transition-all shadow-md shadow-[#041E96]/20 group"
                >
                  <span>Request Quote</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </button>

                <button
                  onClick={onOpenAllServices}
                  className="inline-flex items-center gap-1 px-4 py-3 bg-white text-[#17394D] hover:bg-[#EAF1F5] border border-[#17394D]/15 rounded-xl text-xs sm:text-sm font-semibold transition-colors"
                >
                  <span>Explore Capabilities</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive 4-Service Selector Grid */}
          <div className="lg:col-span-6 xl:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {STAGES.map((stg) => {
              const Icon = stg.icon;
              const isActive = activeStageIndex === stg.index;
              return (
                <button
                  key={stg.id}
                  type="button"
                  onClick={() => setActiveStageIndex(stg.index)}
                  className={`text-left rounded-3xl p-6 border transition-all duration-300 flex flex-col justify-between min-h-[200px] ${
                    isActive
                      ? 'bg-[#17394D] text-white border-[#17394D] shadow-xl -translate-y-0.5'
                      : 'bg-white/90 hover:bg-white text-[#17394D] border-[#17394D]/10 shadow-sm hover:shadow-md hover:border-[#041E96]/30'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div
                        className={`w-11 h-11 rounded-2xl flex items-center justify-center ${
                          isActive
                            ? 'bg-white/15 text-[#F59E0B]'
                            : 'bg-[#041E96]/10 text-[#041E96]'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span
                        className={`font-mono text-xs font-bold ${
                          isActive ? 'text-[#F59E0B]' : 'text-[#2F5D78]'
                        }`}
                      >
                        {stg.id}
                      </span>
                    </div>

                    <div
                      className={`text-[10px] font-extrabold tracking-widest uppercase mb-1.5 ${
                        isActive ? 'text-white/70' : 'text-[#041E96]'
                      }`}
                    >
                      {stg.eyebrow}
                    </div>
                    <h3 className="text-lg font-bold font-serif leading-snug mb-2">
                      {stg.headline}
                    </h3>
                  </div>

                  <p
                    className={`text-xs leading-relaxed line-clamp-2 ${
                      isActive ? 'text-white/80' : 'text-[#4A5568]'
                    }`}
                  >
                    {stg.copy}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
