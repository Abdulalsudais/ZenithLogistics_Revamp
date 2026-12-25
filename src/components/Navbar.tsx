import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Menu, X, Globe, PhoneCall } from 'lucide-react';

interface NavbarProps {
  onRequestQuote: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onRequestQuote }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'FTWZ', href: '#ftwz' },
    { label: 'Clients', href: '#clients' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#EAF1F5]/85 backdrop-blur-md shadow-sm border-b border-[#17394D]/10 py-3'
          : 'bg-[#EAF1F5]/80 backdrop-blur-md py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 rounded-xl overflow-hidden border border-[#17394D]/15 shadow-sm bg-white p-0.5 group-hover:scale-105 transition-transform">
            <img
              src="/images/Zenith_Logo.jpeg"
              alt="Zenith Logistics"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold tracking-wider text-base sm:text-lg text-[#17394D] leading-none font-sans">
              ZENITH
            </span>
            <span className="text-[10px] font-semibold tracking-[0.2em] text-[#2F5D78] uppercase mt-0.5">
              LOGISTICS
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-[#17394D]/80 hover:text-[#041E96] transition-colors relative group py-1"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#041E96] group-hover:w-full transition-all duration-300 rounded-full" />
            </a>
          ))}
        </nav>

        {/* Right CTA */}
        <div className="hidden sm:flex items-center gap-4">
          <a
            href="tel:+918438185811"
            className="flex items-center gap-2 text-xs font-semibold text-[#2F5D78] hover:text-[#17394D] transition-colors px-2"
          >
            <PhoneCall className="w-3.5 h-3.5 text-[#041E96]" />
            <span>+91 84381 85811</span>
          </a>

          <button
            onClick={onRequestQuote}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#041E96] hover:bg-[#17394D] text-white rounded-full text-xs font-bold tracking-wide transition-all duration-300 shadow-md shadow-[#041E96]/20 hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]"
          >
            <span>Request A Quote</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={onRequestQuote}
            className="px-3.5 py-1.5 bg-[#041E96] text-white rounded-full text-xs font-bold sm:hidden"
          >
            Quote ↗
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl text-[#17394D] hover:bg-white/80 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-xl border-b border-[#17394D]/10 px-6 py-6 space-y-4 animate-in slide-in-from-top-4 duration-200 shadow-xl">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-semibold text-[#17394D] hover:text-[#041E96] py-1 border-b border-gray-100"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pt-2 flex flex-col gap-3">
            <a
              href="tel:+918438185811"
              className="flex items-center gap-2 text-sm font-semibold text-[#2F5D78]"
            >
              <PhoneCall className="w-4 h-4 text-[#041E96]" />
              <span>+91 84381 85811 (Chennai HQ)</span>
            </a>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onRequestQuote();
              }}
              className="w-full flex items-center justify-center gap-2 py-3 bg-[#041E96] text-white rounded-xl text-sm font-bold shadow-md shadow-[#041E96]/20"
            >
              <span>Request A Quote ↗</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
