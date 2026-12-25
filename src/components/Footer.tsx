import React from 'react';
import { ArrowUpRight, ArrowUp, Phone, MapPin, Clock, Mail, ShieldCheck } from 'lucide-react';

interface FooterProps {
  onRequestQuote: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onRequestQuote }) => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const quickLinks1 = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'FTWZ', href: '#ftwz' },
    { label: 'Clients', href: '#clients' },
    { label: 'Contact', href: '#contact' },
  ];

  const quickLinks2 = [
    { label: 'How It Works', href: '#services' },
    { label: 'Partners', href: '#about' },
    { label: 'Testimonials', href: '#clients' },
    { label: 'Case Studies', href: '#clients' },
    { label: 'Pricing & Estimation', href: '#contact' },
  ];

  return (
    <footer id="contact" className="relative bg-[#060D26] text-white overflow-hidden pt-16">
      {/* Pre-Footer CTA Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="relative rounded-3xl p-8 sm:p-14 bg-gradient-to-r from-[#041E96] via-[#17394D] to-[#0A192F] shadow-2xl border border-white/15 overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8">
          {/* Subtle background glow */}
          <div className="absolute right-0 top-0 w-80 h-80 bg-white/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-2xl text-center lg:text-left">
            <span className="inline-block text-xs font-extrabold tracking-widest text-[#93C5FD] uppercase mb-3">
              EXPEDITED GLOBAL CARGO DISPATCH
            </span>
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-serif text-white leading-tight">
              Fastest & Secure Way To Transport Anything Anytime
            </h3>
            <p className="text-sm sm:text-base text-slate-300 mt-4 max-w-xl">
              Connect directly with our Chennai command hub for instant carrier booking, customs advisory, and multimodal logistics solutions.
            </p>
          </div>

          <div className="shrink-0">
            <button
              onClick={onRequestQuote}
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#041E96] hover:bg-[#EAF1F5] hover:text-[#17394D] rounded-full font-extrabold text-sm sm:text-base transition-all duration-300 shadow-xl shadow-black/20 hover:scale-[1.02] active:scale-[0.98] group"
            >
              <span>Request A Quote</span>
              <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>
      </div>

      {/* Main 4-Column Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-16 border-b border-white/10">
          {/* Column 1: Brand (lg:col-span-4) */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl overflow-hidden border border-white/20 bg-white p-0.5">
                <img
                  src="/images/Zenith_Logo.jpeg"
                  alt="Zenith Logistics Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <span className="font-extrabold tracking-wider text-lg text-white block leading-none font-sans">
                  ZENITH
                </span>
                <span className="text-[10px] font-bold tracking-[0.2em] text-[#93C5FD] uppercase mt-0.5 block">
                  LOGISTICS
                </span>
              </div>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Founded in 2024, Zenith Logistics was born out of a mission to redefine efficiency and
              reliability in the logistics industry.
            </p>

            <div className="flex items-center gap-2 text-xs text-slate-300 bg-white/5 p-3 rounded-xl border border-white/10">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Licensed AEO Customs Broker & Multimodal Operator</span>
            </div>
          </div>

          {/* Column 2: Quick Links 1 (lg:col-span-2) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-sm font-bold tracking-wider uppercase text-white font-sans">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              {quickLinks1.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="hover:text-white hover:underline transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Quick Links 2 (lg:col-span-2) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-sm font-bold tracking-wider uppercase text-white font-sans">
              Solutions
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              {quickLinks2.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="hover:text-white hover:underline transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Information (lg:col-span-4) */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-sm font-bold tracking-wider uppercase text-white font-sans">
              Information Desk
            </h4>
            <ul className="space-y-3.5 text-sm text-slate-300">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#3B82F6] shrink-0 mt-0.5" />
                <span className="leading-snug">
                  No: 16/13, 1st Floor Nobel 1st Street, Alandur, Chennai - 600 016.
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#3B82F6] shrink-0" />
                <a
                  href="tel:+918438185811"
                  className="hover:text-[#93C5FD] transition-colors font-medium"
                >
                  +91 84381 85811
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-[#3B82F6] shrink-0" />
                <span>Mon – Sat: 9 am – 7 pm, Sunday: CLOSED</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#3B82F6] shrink-0" />
                <a
                  href="mailto:contact@zenithlogistics.in"
                  className="hover:text-[#93C5FD] transition-colors"
                >
                  contact@zenithlogistics.in
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-slate-400">
          <div>
            Copyright © Zenith Logistics | All Rights Reserved
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-4">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/15 flex items-center justify-center text-slate-300 hover:text-white transition-colors"
              aria-label="Facebook"
            >
              f
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noreferrer"
              className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/15 flex items-center justify-center text-slate-300 hover:text-white transition-colors"
              aria-label="Twitter / X"
            >
              𝕏
            </a>
            <a
              href="https://wa.me/918438185811"
              target="_blank"
              rel="noreferrer"
              className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/15 flex items-center justify-center text-slate-300 hover:text-white transition-colors"
              aria-label="WhatsApp"
            >
              <img className="footer-whatsapp-icon" src="/images/whatsapp-icon.svg" alt="" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/15 flex items-center justify-center text-slate-300 hover:text-white transition-colors"
              aria-label="Instagram"
            >
              📸
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer"
              className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/15 flex items-center justify-center text-slate-300 hover:text-white transition-colors"
              aria-label="YouTube"
            >
              ▶
            </a>
          </div>

          {/* Smooth Scroll-To-Top Button */}
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white font-medium transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
