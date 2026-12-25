import React from 'react';

export const PartnerLogos: React.FC = () => {
  const partners = [
    { name: 'Next Supply Chain', src: '/images/brand_img01.png', label: 'Next' },
    { name: 'Express Fast Delivery', src: '/images/brand_img02.png', label: 'Express Fast Delivery' },
    { name: 'Truck Haulage Global', src: '/images/brand_img03.png', label: 'Truck' },
    { name: 'Logistic Worldwide', src: '/images/brand_img04.png', label: 'Logistic' },
    { name: 'Pilot Airfreight', src: '/images/brand_img05.png', label: 'Pilot' },
    { name: 'Express Cargo Transit', src: '/images/brand_img06.png', label: 'Express' },
  ];

  return (
    <section className="py-12 sm:py-16 bg-[#EAF1F5] border-y border-[#17394D]/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <p className="text-xs font-bold tracking-[0.2em] text-[#2F5D78] uppercase">
            Trusted by Enterprise Logistics & Global Trade Leaders
          </p>
        </div>

        {/* Logos Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 sm:gap-8 items-center justify-items-center">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="w-full flex items-center justify-center p-4 rounded-2xl bg-white/60 hover:bg-white border border-[#17394D]/5 hover:border-[#17394D]/15 shadow-xs hover:shadow-md transition-all duration-300 group"
            >
              <img
                src={partner.src}
                alt={partner.name}
                className="max-h-12 w-auto object-contain grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:scale-105"
                onError={(e) => {
                  // Fallback if image fails
                  const target = e.currentTarget;
                  target.style.display = 'none';
                  if (target.parentElement) {
                    target.parentElement.innerHTML = `<span class="font-bold text-xs text-[#17394D] opacity-70">${partner.label}</span>`;
                  }
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
