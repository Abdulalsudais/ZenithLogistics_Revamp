import React, { useState } from 'react';
import { X, CheckCircle2, ShieldCheck, ArrowRight, Truck, Package, Anchor, Plane } from 'lucide-react';
import { FormSelect } from './FormSelect';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultService?: string;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({
  isOpen,
  onClose,
  defaultService = 'Freight Forwarding',
}) => {
  const [selectedService, setSelectedService] = useState(defaultService);
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [weight, setWeight] = useState('');
  const [cargoType, setCargoType] = useState('Commercial Goods');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [quoteRef, setQuoteRef] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const randomRef = 'ZNTH-' + Math.floor(100000 + Math.random() * 900000);
    setQuoteRef(randomRef);
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    onClose();
  };

  const services = [
    { id: 'Freight Forwarding', label: 'Freight Forwarding', icon: Plane },
    { id: 'Warehousing & Distribution', label: 'Warehousing & Dist.', icon: Package },
    { id: 'Customs Clearance', label: 'Customs Clearance', icon: ShieldCheck },
    { id: 'E-Commerce Logistics', label: 'E-Commerce & Insured', icon: Truck },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#060D26]/70 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-[#17394D]/10 overflow-hidden z-10 transition-all max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 sm:px-8 py-5 border-b border-[#EAF1F5] bg-[#EAF1F5]/50">
          <div>
            <span className="text-[11px] font-bold tracking-widest text-[#2F5D78] uppercase">
              Instant Rate Estimation
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-[#17394D] font-serif">
              Request A Tailored Logistics Quote
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full flex items-center justify-center text-[#17394D]/60 hover:text-[#17394D] hover:bg-white transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 overflow-y-auto">
          {isSubmitted ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-4 text-emerald-600">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h4 className="text-2xl font-bold text-[#17394D] mb-2 font-serif">
                Quote Request Submitted!
              </h4>
              <p className="text-[#4A5568] max-w-md mx-auto text-sm sm:text-base mb-6">
                Thank you, <span className="font-semibold text-[#17394D]">{name || 'valued partner'}</span>. Your inquiry reference is{' '}
                <span className="font-mono font-bold text-[#041E96] bg-[#041E96]/10 px-2 py-0.5 rounded">
                  {quoteRef}
                </span>
                . Our logistics desk in Chennai will reach out within 30 minutes with guaranteed route schedules and rates.
              </p>

              <div className="bg-[#EAF1F5]/60 rounded-2xl p-5 max-w-md mx-auto text-left text-xs sm:text-sm space-y-2 mb-8">
                <div className="flex justify-between">
                  <span className="text-[#4A5568]">Service Category:</span>
                  <span className="font-semibold text-[#17394D]">{selectedService}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#4A5568]">Route:</span>
                  <span className="font-semibold text-[#17394D]">
                    {origin || 'Origin'} → {destination || 'Destination'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#4A5568]">Cargo Weight:</span>
                  <span className="font-semibold text-[#17394D]">{weight ? `${weight} kg` : 'Standard freight'}</span>
                </div>
              </div>

              <button
                onClick={handleReset}
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#041E96] text-white rounded-xl font-semibold hover:bg-[#17394D] transition-all shadow-lg shadow-[#041E96]/20"
              >
                Close Window
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Service Selection */}
              <div>
                <label className="block text-xs font-bold text-[#17394D] uppercase tracking-wider mb-2">
                  Select Service
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {services.map((srv) => {
                    const Icon = srv.icon;
                    const isSelected = selectedService === srv.id;
                    return (
                      <button
                        type="button"
                        key={srv.id}
                        onClick={() => setSelectedService(srv.id)}
                        className={`p-3 rounded-xl border text-left flex flex-col items-start gap-2 transition-all ${
                          isSelected
                            ? 'border-[#041E96] bg-[#041E96]/5 text-[#041E96] ring-2 ring-[#041E96]/20'
                            : 'border-[#EAF1F5] hover:border-[#2F5D78]/30 text-[#4A5568] bg-white'
                        }`}
                      >
                        <Icon className={`w-5 h-5 ${isSelected ? 'text-[#041E96]' : 'text-[#2F5D78]'}`} />
                        <span className="text-xs font-semibold leading-tight">{srv.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Origin & Destination */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#17394D] mb-1.5">
                    Origin City / Port / Pincode *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Chennai Harbor (MAA)"
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#EAF1F5] bg-[#EAF1F5]/20 focus:bg-white focus:border-[#041E96] focus:ring-2 focus:ring-[#041E96]/20 outline-none text-sm text-[#17394D]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#17394D] mb-1.5">
                    Destination City / Port / Country *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Dubai / Hamburg / Singapore"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#EAF1F5] bg-[#EAF1F5]/20 focus:bg-white focus:border-[#041E96] focus:ring-2 focus:ring-[#041E96]/20 outline-none text-sm text-[#17394D]"
                  />
                </div>
              </div>

              {/* Weight & Cargo Type */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#17394D] mb-1.5">
                    Estimated Gross Weight (kg / Tons)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 1,500 kg or 2 TEU containers"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#EAF1F5] bg-[#EAF1F5]/20 focus:bg-white focus:border-[#041E96] focus:ring-2 focus:ring-[#041E96]/20 outline-none text-sm text-[#17394D]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#17394D] mb-1.5">
                    Cargo Classification
                  </label>
                  <FormSelect ariaLabel="Cargo classification" value={cargoType === 'Commercial Goods' ? 'Commercial Dry Cargo / General Merchandise' : cargoType === 'Perishable / Temperature Sensitive' ? 'Cold Chain / Pharmaceuticals' : cargoType === 'Automotive & Industrial' ? 'Heavy Machinery & Engineering' : cargoType === 'Hazardous / Dangerous Goods' ? 'DG / IMO Classified Chemicals' : cargoType} options={[
                    'Commercial Dry Cargo / General Merchandise',
                    'Electronics & High-Value Components',
                    'Cold Chain / Pharmaceuticals',
                    'Heavy Machinery & Engineering',
                    'DG / IMO Classified Chemicals',
                  ]} onChange={(value) => setCargoType(value === 'Commercial Dry Cargo / General Merchandise' ? 'Commercial Goods' : value === 'Cold Chain / Pharmaceuticals' ? 'Perishable / Temperature Sensitive' : value === 'Heavy Machinery & Engineering' ? 'Automotive & Industrial' : value === 'DG / IMO Classified Chemicals' ? 'Hazardous / Dangerous Goods' : value)} />
                </div>
              </div>

              {/* Contact Details */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#17394D] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Your Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-[#EAF1F5] bg-[#EAF1F5]/20 focus:bg-white focus:border-[#041E96] focus:ring-2 focus:ring-[#041E96]/20 outline-none text-sm text-[#17394D]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#17394D] mb-1.5">
                    Work Email *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-[#EAF1F5] bg-[#EAF1F5]/20 focus:bg-white focus:border-[#041E96] focus:ring-2 focus:ring-[#041E96]/20 outline-none text-sm text-[#17394D]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#17394D] mb-1.5">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-[#EAF1F5] bg-[#EAF1F5]/20 focus:bg-white focus:border-[#041E96] focus:ring-2 focus:ring-[#041E96]/20 outline-none text-sm text-[#17394D]"
                  />
                </div>
              </div>

              {/* Submit CTA */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs text-[#2F5D78]">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Zero spam. Direct quote from licensed customs broker.</span>
                </div>
                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#041E96] text-white rounded-xl font-semibold hover:bg-[#17394D] transition-all shadow-lg shadow-[#041E96]/25 group"
                >
                  <span>Submit Rate Request</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
