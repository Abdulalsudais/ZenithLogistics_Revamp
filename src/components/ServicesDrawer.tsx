import React from 'react';
import { X, ArrowRight, Plane, Package, ShieldCheck, Truck, CheckCircle2 } from 'lucide-react';

interface ServicesDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectQuote: (serviceName: string) => void;
}

export const ServicesDrawer: React.FC<ServicesDrawerProps> = ({
  isOpen,
  onClose,
  onSelectQuote,
}) => {
  if (!isOpen) return null;

  const services = [
    {
      num: '01',
      eyebrow: 'GLOBAL REACH',
      title: 'Freight Forwarding',
      icon: Plane,
      description:
        'Zenith is a full-service freight forwarder moving cargo by air, ocean, road, and rail. We handle end-to-end logistics—booking, documentation, customs clearance, consolidation, insurance, and last-mile delivery—so you get reliable transit times, real-time visibility, and a single point of contact from pickup to POD.',
      features: [
        'Multimodal Air & Ocean Chartering',
        'FCL / LCL Consolidated Freight',
        'Project Cargo & Oversized Hauling',
        'End-to-end Customs Clearance & Bonding',
        'Live Telemetry & GPS Consignment Tracking',
      ],
    },
    {
      num: '02',
      eyebrow: 'SMART STORAGE',
      title: 'Warehousing & Distribution',
      icon: Package,
      description:
        'Zenith provides secure, tech-enabled warehousing solutions for short- and long-term storage, order fulfillment, and distribution—ensuring inventory accuracy, faster deliveries, and supply chain flexibility tailored to your business needs.',
      features: [
        'Strategic FTWZ Bonded Facilities',
        'WMS Cloud Inventory Sync (SKU-Level)',
        'Climate-Controlled & Cold Chain Zones',
        'Cross-Docking & Value-Added Kitting',
        'Scalable B2B & B2C Buffer Storage',
      ],
    },
    {
      num: '03',
      eyebrow: 'SEAMLESS COMPLIANCE',
      title: 'Customs Clearance & Brokerage',
      icon: ShieldCheck,
      description:
        'Zenith offers efficient and compliant customs brokerage services, ensuring hassle-free clearance of your imports and exports with minimal delays. We handle documentation, duty calculation, HS classification, and regulatory compliance for smooth international trade operations.',
      features: [
        'Licensed In-House Customs Brokers (AEO)',
        'Accurate HS Tariff & Duty Optimization',
        'Port, Airport & ICD Rapid Clearances',
        'Export Incentive & Duty Drawback Filing',
        'FSSAI, CDSCO, BIS & MOEF Approvals',
      ],
    },
    {
      num: '04',
      eyebrow: 'LAST-MILE VELOCITY',
      title: 'E-Commerce & Insured Logistics',
      icon: Truck,
      description:
        'From rapid doorstep fulfillment to tailored insurance brokerage safeguarding your cargo against transit risks, we connect you with seamless last-mile delivery and comprehensive, cost-effective coverage for domestic and international shipments.',
      features: [
        'Hyperlocal & Express Pan-India Last-Mile',
        'Comprehensive Marine & Transit Insurance',
        'Reverse Logistics & Returns Automation',
        'Cash-on-Delivery (COD) & Wallet Reconciliations',
        'Seamless API Integrations (Shopify, ERPs)',
      ],
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#060D26]/70 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Slide-out Drawer */}
      <div className="relative w-full max-w-2xl bg-white h-full shadow-2xl z-10 flex flex-col overflow-hidden transform transition-transform">
        {/* Header */}
        <div className="p-6 sm:p-8 bg-[#EAF1F5] border-b border-[#17394D]/10 flex items-center justify-between">
          <div>
            <span className="text-xs font-bold tracking-widest text-[#2F5D78] uppercase">
              ZENITH LOGISTICS SUITE
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#17394D] font-serif mt-1">
              Complete Service Portfolio
            </h2>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full flex items-center justify-center text-[#17394D]/60 hover:text-[#17394D] hover:bg-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Services List */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-8">
          {services.map((srv) => {
            const Icon = srv.icon;
            return (
              <div
                key={srv.num}
                className="bg-[#EAF1F5]/40 rounded-2xl p-6 border border-[#17394D]/10 hover:border-[#041E96]/30 transition-all group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center text-[#041E96] group-hover:scale-105 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold tracking-wider text-[#2F5D78] uppercase">
                        {srv.eyebrow}
                      </span>
                      <h3 className="text-lg font-bold text-[#17394D] font-serif">
                        {srv.title}
                      </h3>
                    </div>
                  </div>
                  <span className="font-mono text-sm font-bold text-[#2F5D78]/60">
                    {srv.num} / 04
                  </span>
                </div>

                <p className="text-sm text-[#4A5568] leading-relaxed mb-4">
                  {srv.description}
                </p>

                <div className="space-y-2 mb-5">
                  {srv.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-[#17394D]/80">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => {
                    onClose();
                    onSelectQuote(srv.title);
                  }}
                  className="inline-flex items-center gap-2 text-xs font-bold text-[#041E96] hover:text-[#17394D] group-hover:translate-x-1 transition-all"
                >
                  <span>Request Quote for {srv.title}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="p-6 bg-white border-t border-[#EAF1F5] flex items-center justify-between">
          <span className="text-xs text-[#4A5568]">
            Need specialized FTWZ or multi-country routing?
          </span>
          <button
            onClick={() => {
              onClose();
              onSelectQuote('Freight Forwarding');
            }}
            className="px-5 py-2.5 bg-[#041E96] text-white rounded-xl text-xs font-bold hover:bg-[#17394D] transition-colors"
          >
            Get Custom Quote
          </button>
        </div>
      </div>
    </div>
  );
};
