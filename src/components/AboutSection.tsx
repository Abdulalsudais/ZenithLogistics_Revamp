import React from 'react';
import { CheckCircle2, ArrowUpRight, Star, Award, ShieldCheck, Box } from 'lucide-react';

interface AboutSectionProps {
  onContactClick: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onContactClick }) => {
  const checkmarks = [
    { title: 'Freight Forwarding', desc: 'Air, ocean, and multimodal routes worldwide' },
    { title: 'Warehousing & Distribution', desc: 'High-density tech-enabled smart storage' },
    { title: 'Customs Clearance', desc: 'Fast-track AEO brokerage and documentation' },
    { title: 'E-commerce Logistics', desc: 'Doorstep last-mile delivery with transit insurance' },
  ];

  const avatars = [
    '/images/author01.png',
    '/images/author02.png',
    '/images/author03.png',
    '/images/author04.png',
  ];

  return (
    <section id="about" className="py-20 sm:py-32 bg-[#EAF1F5] relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute left-1/4 top-1/2 -translate-y-1/2 w-96 h-96 bg-white/40 rounded-full blur-3xl pointer-events-none -z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Visual Badges & Experience Showcase */}
          <div className="lg:col-span-5 order-2 lg:order-1 space-y-6">
            {/* Big Highlight Experience Card */}
            <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#17394D]/10 shadow-xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#041E96]/5 rounded-bl-full pointer-events-none transition-transform group-hover:scale-110" />

              <div className="w-14 h-14 rounded-2xl bg-[#041E96]/10 text-[#041E96] flex items-center justify-center mb-6">
                <Award className="w-8 h-8" />
              </div>

              <div className="text-4xl sm:text-5xl font-extrabold text-[#17394D] font-serif mb-2">
                2+ Years
              </div>
              <div className="text-lg font-bold text-[#041E96] mb-3">
                Of Dedicated Industry Excellence
              </div>
              <p className="text-sm text-[#4A5568] leading-relaxed">
                Headquartered in Chennai, Zenith Logistics delivers agile, asset-backed freight handling and tech-integrated warehousing for forward-thinking exporters, manufacturers, and direct-to-consumer enterprises.
              </p>

              {/* Sub-card with stats */}
              <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-gray-100">
                <div>
                  <div className="text-2xl font-bold text-[#17394D]">100%</div>
                  <div className="text-xs text-[#2F5D78]">Regulatory Compliant</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-[#17394D]">Pan-India</div>
                  <div className="text-xs text-[#2F5D78]">& Global Gateway</div>
                </div>
              </div>
            </div>

            {/* Client Reviews Card with Avatar Stack */}
            <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 border border-[#17394D]/10 shadow-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-1.5 text-[#F59E0B] mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current text-[#F59E0B]" />
                  ))}
                  <span className="font-bold text-sm text-[#17394D] ml-1">4.7 / 5</span>
                </div>
                <div className="text-xs font-semibold text-[#2F5D78]">
                  Clients 4.7 (167 Reviews)
                </div>
              </div>

              {/* Avatar Stack */}
              <div className="flex items-center -space-x-3">
                {avatars.map((av, idx) => (
                  <img
                    key={idx}
                    src={av}
                    alt={`Client ${idx + 1}`}
                    className="w-10 h-10 rounded-full border-2 border-white object-cover shadow-sm bg-gray-100"
                    onError={(e) => {
                      e.currentTarget.src = `https://api.dicebear.com/7.x/initials/svg?seed=User${idx}`;
                    }}
                  />
                ))}
                <div className="w-10 h-10 rounded-full bg-[#17394D] text-white text-[11px] font-bold flex items-center justify-center border-2 border-white shadow-sm">
                  +160
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Copy & Checkmarks */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#17394D]/15 shadow-xs mb-4">
              <ShieldCheck className="w-4 h-4 text-[#041E96]" />
              <span className="text-[11px] font-extrabold tracking-widest text-[#2F5D78] uppercase">
                RELIABLE LOGISTIC SOLUTIONS
              </span>
            </div>

            {/* Headline */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#17394D] font-serif leading-[1.15] mb-6">
              Delivering The Full Range Of Logistics Solutions Under One Roof
            </h2>

            {/* Body */}
            <p className="text-base sm:text-lg text-[#4A5568] leading-relaxed mb-8">
              Founded in 2024, Zenith Logistics was born out of a mission to redefine efficiency and
              reliability in the logistics industry. With a vision to become a trusted partner in
              supply chain excellence, we provide end-to-end logistics solutions tailored to meet the
              evolving needs of businesses across diverse sectors. We combine cutting-edge technology
              with a customer-first approach, ensuring every delivery, every route, and every service
              we offer is optimized for speed, accuracy, and transparency.
            </p>

            {/* Checkmark Feature Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {checkmarks.map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3.5 p-4 rounded-2xl bg-white border border-[#17394D]/10 hover:border-[#041E96]/30 transition-colors"
                >
                  <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#17394D] text-sm sm:text-base">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#4A5568] mt-0.5">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Action Button */}
            <div>
              <button
                onClick={onContactClick}
                className="inline-flex items-center gap-3 px-8 py-4 bg-[#041E96] text-white rounded-full font-bold text-sm sm:text-base hover:bg-[#17394D] transition-all shadow-lg shadow-[#041E96]/20 group"
              >
                <span>Get In Touch</span>
                <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
