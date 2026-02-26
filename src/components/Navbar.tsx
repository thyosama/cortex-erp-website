'use client';

import Logo from "@/components/Logo";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div className="container">
        <div className="mt-4 rounded-2xl glass px-5 py-3">
          <div className="flex items-center justify-between">
            <Logo size="text-2xl" />
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6 text-sm text-gray-300">
              <a href="#services" className="hover:text-white transition-colors">Services</a>
              <a href="#process" className="hover:text-white transition-colors">Process</a>
              <a href="#industries" className="hover:text-white transition-colors">Industries</a>
              <a href="#testimonials" className="hover:text-white transition-colors">Testimonials</a>
              <a href="#contact" className="px-3 py-2 rounded-lg bg-brand-500 text-white shadow-glow hover:bg-brand-600 transition-colors">Contact</a>
            </nav>
            
            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-gray-300 hover:text-white"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
          
          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <nav className="md:hidden mt-4 pt-4 border-t border-white/10 flex flex-col gap-3 text-sm text-gray-300">
              <a href="#services" onClick={() => setMobileMenuOpen(false)} className="hover:text-white transition-colors py-2">Services</a>
              <a href="#process" onClick={() => setMobileMenuOpen(false)} className="hover:text-white transition-colors py-2">Process</a>
              <a href="#industries" onClick={() => setMobileMenuOpen(false)} className="hover:text-white transition-colors py-2">Industries</a>
              <a href="#testimonials" onClick={() => setMobileMenuOpen(false)} className="hover:text-white transition-colors py-2">Testimonials</a>
              <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-lg bg-brand-500 text-white shadow-glow text-center">Contact</a>
            </nav>
          )}
        </div>
      </div>
    </header>
  );
}
