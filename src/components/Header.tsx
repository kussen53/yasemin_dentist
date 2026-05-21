"use client";

import { useState, useEffect } from "react";
import { Phone, Menu, X, MapPin, Mail } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Hizmetlerimiz", href: "#services" },
    { name: "Hakkımızda", href: "#about" },
    { name: "Süreç", href: "#process" },
    { name: "İletişim", href: "#contact" },
  ];

  return (
    <>
      {/* Top Bar - Hidden on mobile */}
      <div className="hidden lg:block bg-primary text-white/90 text-sm py-2">
        <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
          <div className="flex gap-6">
            <a href="tel:+902163706279" className="flex items-center gap-2 hover:text-white transition-colors">
              <Phone size={14} /> (0216) 370 62 79
            </a>
            <a href="mailto:info@yaseminulusansoyman.com" className="flex items-center gap-2 hover:text-white transition-colors">
              <Mail size={14} /> info@yaseminulusansoyman.com
            </a>
            <span className="flex items-center gap-2">
              <MapPin size={14} /> Maltepe, İstanbul
            </span>
          </div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors" aria-label="Instagram">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
            <a href="#" className="hover:text-white transition-colors" aria-label="Facebook">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
              </svg>
            </a>
          </div>
        </div>
      </div>

      <header
        className={clsx(
          "sticky top-0 w-full z-50 transition-all duration-300 ease-out-custom",
          isScrolled ? "glass-header py-3" : "bg-neutral py-5"
        )}
      >
        <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
          <Link href="/" className="flex flex-col group">
            <span className="font-heading font-bold text-2xl md:text-3xl text-primary leading-none group-hover:text-accent transition-colors">
              Dt. Yasemin Ulusan Soyman
            </span>
            <span className="text-xs md:text-sm text-secondary/70 mt-1 uppercase tracking-widest font-medium">
              Ağız ve Diş Sağlığı Polikliniği
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-secondary/80 hover:text-primary hover:font-medium transition-all duration-300 text-sm tracking-wide uppercase"
              >
                {link.name}
              </Link>
            ))}
            <a
              href="tel:+902163706279"
              className="flex items-center gap-2 bg-gradient-to-r from-primary to-[#0f766e] text-white px-6 py-3 rounded-full hover:shadow-depth-2 hover:scale-105 transition-all duration-300 ease-out-custom"
            >
              <Phone size={18} className="text-accent-light" />
              <span className="font-medium tracking-wide">Randevu Al</span>
            </a>
          </nav>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden text-primary p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="absolute top-full left-0 w-full bg-neutral shadow-depth-2 overflow-hidden lg:hidden border-t border-neutral-secondary/30"
            >
              <div className="flex flex-col items-center py-8 gap-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className="text-lg font-medium text-secondary uppercase tracking-wider"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                ))}
                <a
                  href="tel:+902163706279"
                  className="flex items-center gap-2 bg-primary text-white px-8 py-3 rounded-full mt-4 w-11/12 justify-center"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Phone size={18} className="text-accent-light" />
                  <span className="font-medium">Hemen Arayın</span>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
