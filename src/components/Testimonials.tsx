import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote, Building2, CheckCircle2 } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: 'Rahul Mehta',
      role: 'Operations Head, Apex Retail Pvt. Ltd',
      rating: '5.0',
      image: '/images/author01.png',
      quote:
        'Zenith Logistics has transformed the way we manage our supply chain. Their timely deliveries, proactive communication, and end-to-end logistics support have made them an indispensable partner for our business.',
      sector: 'Pan-India FMCG & Consumer Retail',
      turnaround: '24-hour dispatch guarantee',
    },
    {
      name: 'Priya Sundaram',
      role: 'Director of Global Supply, Technova Exim',
      rating: '5.0',
      image: '/images/author02.png',
      quote:
        'The customs clearance turnaround time with Zenith is unmatched. What previously took 5 to 7 days with other forwarders is now consistently cleared in under 24 hours with meticulous HS classification and compliance.',
      sector: 'Electronics & Precision Components',
      turnaround: '<24 hr customs clearance',
    },
    {
      name: 'Vikramaditya Rao',
      role: 'VP Logistics, Omnichannel Brands Network',
      rating: '5.0',
      image: '/images/author03.png',
      quote:
        'Their bonded FTWZ warehousing and automated WMS integration reduced our fulfillment overheads by 22%. Deliveries across South India arrive consistently within predictable 24- to 48-hour delivery windows.',
      sector: 'E-Commerce & High-Velocity Fulfillment',
      turnaround: '22% operational cost savings',
    },
    {
      name: 'Ananya Deshmukh',
      role: 'Chief Procurement Officer, Deccan Engineering Works',
      rating: '5.0',
      image: '/images/author04.png',
      quote:
        'High-value engineering freight demands rigorous handling and tailored transit risk underwriting. Zenith has been our trusted carrier for 2 straight years with zero consignment loss or claims dispute.',
      sector: 'Heavy Machinery & Industrial Export',
      turnaround: '100% loss-free transit record',
    },
  ];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const current = testimonials[currentIndex];

  return (
    <section id="clients" className="py-24 sm:py-32 bg-[#EAF1F5] relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute right-10 top-20 w-80 h-80 bg-white/40 rounded-full blur-3xl pointer-events-none -z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#17394D]/15 shadow-xs mb-4">
              <span className="w-2 h-2 rounded-full bg-[#F59E0B]" />
              <span className="text-[11px] font-extrabold tracking-widest text-[#2F5D78] uppercase">
                TESTIMONIALS & CASE INSIGHTS
              </span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#17394D] font-serif leading-tight">
              Trusted By Supply Chain Leaders Across Continents
            </h2>
          </div>

          {/* Nav Controls */}
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrev}
              className="w-12 h-12 rounded-full bg-white hover:bg-[#17394D] text-[#17394D] hover:text-white border border-[#17394D]/15 flex items-center justify-center transition-all shadow-sm hover:shadow-md active:scale-95"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              className="w-12 h-12 rounded-full bg-white hover:bg-[#041E96] text-[#17394D] hover:text-white border border-[#17394D]/15 flex items-center justify-center transition-all shadow-sm hover:shadow-md active:scale-95"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Carousel Card */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 md:p-16 border border-[#17394D]/10 shadow-2xl relative overflow-hidden transition-all duration-300">
          <div className="absolute top-8 right-8 text-[#17394D]/5 pointer-events-none">
            <Quote className="w-32 h-32" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            {/* Left Column: Author Profile */}
            <div className="lg:col-span-4 flex flex-col items-start gap-4 pb-6 lg:pb-0 lg:border-r lg:border-gray-100 lg:pr-8">
              <div className="relative">
                <img
                  src={current.image}
                  alt={current.name}
                  className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover shadow-md border-2 border-white bg-slate-100"
                  onError={(e) => {
                    e.currentTarget.src = `https://api.dicebear.com/7.x/initials/svg?seed=${current.name}`;
                  }}
                />
                <div className="absolute -bottom-2 -right-2 bg-emerald-600 text-white p-1 rounded-full border-2 border-white">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#17394D] font-serif">
                  {current.name}
                </h3>
                <p className="text-xs sm:text-sm font-semibold text-[#041E96] mt-0.5">
                  {current.role}
                </p>
                <div className="flex items-center gap-1.5 mt-2 text-xs text-[#2F5D78]">
                  <Building2 className="w-3.5 h-3.5" />
                  <span>{current.sector}</span>
                </div>
              </div>

              {/* Star Rating */}
              <div className="flex items-center gap-1 pt-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current text-[#F59E0B]" />
                ))}
                <span className="font-bold text-xs text-[#17394D] ml-1.5">
                  {current.rating} ★★★★★
                </span>
              </div>
            </div>

            {/* Right Column: Quote & Proof Metric */}
            <div className="lg:col-span-8 flex flex-col justify-between">
              <blockquote className="text-xl sm:text-2xl md:text-3xl text-[#17394D] font-serif italic leading-relaxed mb-8">
                "{current.quote}"
              </blockquote>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-gray-100">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-[#2F5D78] uppercase tracking-wider">
                    Demonstrated Impact:
                  </span>
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                    {current.turnaround}
                  </span>
                </div>

                {/* Dots indicator */}
                <div className="flex items-center gap-2">
                  {testimonials.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentIndex(idx)}
                      className={`h-2 rounded-full transition-all ${
                        currentIndex === idx ? 'w-8 bg-[#041E96]' : 'w-2 bg-[#17394D]/20 hover:bg-[#17394D]/40'
                      }`}
                      aria-label={`Go to slide ${idx + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
