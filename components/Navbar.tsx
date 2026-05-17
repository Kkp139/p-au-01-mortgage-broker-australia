"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Lender Panel", href: "#lender-panel" },
  { label: "Calculators", href: "#calculator" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50">
      {/* Top green strip */}
      <div className="bg-[#22c55e] text-white text-center text-sm font-medium py-2 px-4">
        <span className="font-bold">Rate Alert:</span> Variable rates from{" "}
        <span className="font-bold">5.89% p.a.</span> — Get Pre-Approved Today{" "}
        <a href="#contact" className="underline font-semibold ml-2 hover:text-green-100 transition-colors">
          Apply Now →
        </a>
      </div>

      {/* Main navbar */}
      <nav
        className={`bg-[#1e3a5f] transition-shadow duration-300 ${
          scrolled ? "shadow-xl" : "shadow-md"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <a href="#" className="flex items-center gap-2 group">
              <span className="text-2xl">🏠</span>
              <div>
                <span className="text-white font-bold text-lg leading-tight block">
                  ClearPath
                </span>
                <span className="text-[#22c55e] text-xs font-medium tracking-wide block -mt-1">
                  Home Loans
                </span>
              </div>
            </a>

            {/* Desktop nav links */}
            <div className="hidden lg:flex items-center gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-gray-200 hover:text-white text-sm font-medium transition-colors duration-200 hover:underline underline-offset-4"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* CTA + Phone */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href="tel:1300255378"
                className="text-gray-200 text-sm font-medium hover:text-white transition-colors"
              >
                📞 1300 255 378
              </a>
              <a
                href="#contact"
                className="bg-[#f97316] hover:bg-orange-500 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors duration-200 shadow-md"
              >
                Get Free Assessment
              </a>
            </div>

            {/* Mobile hamburger */}
            <button
              className="lg:hidden text-white p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[#22c55e]"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              <div className="w-6 h-5 flex flex-col justify-between">
                <span
                  className={`block h-0.5 bg-white rounded transition-all duration-300 ${
                    menuOpen ? "rotate-45 translate-y-2.5" : ""
                  }`}
                />
                <span
                  className={`block h-0.5 bg-white rounded transition-all duration-300 ${
                    menuOpen ? "opacity-0" : ""
                  }`}
                />
                <span
                  className={`block h-0.5 bg-white rounded transition-all duration-300 ${
                    menuOpen ? "-rotate-45 -translate-y-2" : ""
                  }`}
                />
              </div>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden bg-[#162d4a] border-t border-white/10 overflow-hidden"
            >
              <div className="px-4 py-4 flex flex-col gap-3">
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="text-gray-200 hover:text-white text-base font-medium py-2 border-b border-white/10 last:border-0"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="tel:1300255378"
                  className="text-[#22c55e] font-semibold text-base mt-1"
                >
                  📞 1300 255 378
                </a>
                <a
                  href="#contact"
                  onClick={() => setMenuOpen(false)}
                  className="bg-[#f97316] text-white font-semibold px-4 py-3 rounded-lg text-center mt-1"
                >
                  Get Free Assessment
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
