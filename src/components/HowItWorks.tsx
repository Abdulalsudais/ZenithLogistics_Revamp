import React, { useState } from 'react';
import { FileText, PhoneForwarded, Warehouse, Truck, ArrowRight, CheckCircle2 } from 'lucide-react';

interface HowItWorksProps {
  onQuoteClick: () => void;
}

export const HowItWorks: React.FC<HowItWorksProps> = ({ onQuoteClick }) => {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      num: '01',
      title: 'Request A Quote',
      icon: FileText,
      subtitle: 'Submit Consignment Data',
      description:
        'Submit shipment dimensions, origin/destination ports, cargo classification, and transit preferences through our streamlined digital desk.',
      detail: 'Instant automated booking reference with AEO compliance pre-check.',
    },
    {
      num: '02',
      title: 'Call Back From Office',
      icon: PhoneForwarded,
      subtitle: 'Dedicated Route Specialist',
      description:
        'Our freight managers in Chennai review customs documentation, tariff optimizations, and present guaranteed schedule options within 30 minutes.',
      detail: 'Tailored pricing options across air, ocean, rail, and dedicated road carriers.',
    },
    {
      num: '03',
      title: 'Delivery Available',
      icon: Warehouse,
      subtitle: 'Multimodal Staging & Loading',
      description:
        'Cargo is received at our bonded warehouse, scanned, palletized, and prepared for priority carrier departure with GPS telemetry seals.',
      detail: 'High-security cross-docking, export boxing, and digital cargo manifest generation.',
    },
    {
      num: '04',
      title: 'Deliver Shipping',
      icon: Truck,
      subtitle: 'POD Handover & Tracking',
      description:
        'Safe handover at final receiver doorstep with digital Proof of Delivery (POD), real-time milestone updates, and zero demurrage delays.',
      detail: 'Full transit insurance coverage up to the consignee threshold.',
    },
  ];

  return (
    <section className="py-24 sm:py-32 bg-[#EAF1F5] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#17394D]/15 shadow-xs mb-4">
            <span className="w-2 h-2 rounded-full bg-[#041E96]" />
            <span className="text-[11px] font-extrabold tracking-widest text-[#2F5D78] uppercase">
              HOW IT WORKS
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#17394D] font-serif leading-tight mb-4">
            Seamless Cargo Flow In 4 Simple Steps
          </h2>

          <p className="text-base sm:text-lg text-[#4A5568]">
            From digital booking to last-mile fulfillment, our engineered workflow eliminates bottlenecks and provides absolute certainty.
          </p>
        </div>

        {/* 4-Node Connected Workflow Grid */}
        <div className="relative">
          {/* Curved Connector SVG line (visible on desktop) */}
          <div className="hidden lg:block absolute top-20 left-[12%] right-[12%] h-12 pointer-events-none -z-0">
            <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 1000 60">
              <path
                d="M 50,30 C 250,5 350,55 550,30 C 700,10 800,50 950,30"
                fill="none"
                stroke="#2F5D78"
                strokeWidth="2.5"
                strokeDasharray="6 6"
                className="opacity-30"
              />
            </svg>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isCurrent = activeStep === index;
              return (
                <div
                  key={step.num}
                  onClick={() => setActiveStep(index)}
                  className={`cursor-pointer rounded-3xl p-6 sm:p-7 transition-all duration-300 relative group flex flex-col justify-between ${
                    isCurrent
                      ? 'bg-white border-2 border-[#041E96] shadow-xl -translate-y-2'
                      : 'bg-white/80 hover:bg-white border border-[#17394D]/10 hover:border-[#17394D]/25 shadow-md hover:-translate-y-1'
                  }`}
                >
                  {/* Top: Step Number & Icon */}
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div
                        className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-105 ${
                          isCurrent
                            ? 'bg-[#041E96] text-white shadow-md shadow-[#041E96]/30'
                            : 'bg-[#EAF1F5] text-[#17394D]'
                        }`}
                      >
                        <Icon className="w-7 h-7" />
                      </div>

                      <span
                        className={`font-mono text-2xl font-black ${
                          isCurrent ? 'text-[#041E96]' : 'text-[#2F5D78]/30'
                        }`}
                      >
                        {step.num}
                      </span>
                    </div>

                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#2F5D78] mb-1">
                      {step.subtitle}
                    </div>

                    <h3 className="text-xl font-bold text-[#17394D] font-serif mb-3">
                      {step.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#4A5568] leading-relaxed mb-4">
                      {step.description}
                    </p>
                  </div>

                  {/* Bottom detail snippet */}
                  <div className="pt-4 border-t border-gray-100 mt-2 flex items-center gap-2 text-xs text-[#17394D]/80">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span className="font-medium text-[11px] leading-tight">{step.detail}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Interactive Prompt */}
        <div className="mt-14 text-center">
          <button
            onClick={onQuoteClick}
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#041E96] hover:bg-[#17394D] text-white rounded-full font-bold text-sm shadow-lg shadow-[#041E96]/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <span>Start Step 01: Request A Quote</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
