"use client";

import { useState, useEffect } from "react";
import { Scissors, Menu, X, Instagram } from "lucide-react";

const navLinks = [
  { label: "Home",     href: "#home" },
  { label: "About",    href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Stylist",  href: "#stylist" },
  { label: "Reviews",  href: "#reviews" },
  { label: "Location", href: "#location" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#FDF8F2]/95 backdrop-blur-md shadow-sm border-b border-[#E8D5C4]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <button
            onClick={() => handleNav("#home")}
            className="flex items-center gap-2 group"
            aria-label="Tress and Shears – Go to top"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#C9956C] to-[#7B3F5E] flex items-center justify-center shadow-sm">
              <Scissors className="w-4 h-4 text-white" strokeWidth={2} />
            </div>
            <div className="flex flex-col leading-none">
              <span
                className="font-serif text-lg font-600 text-[#2C1810] tracking-wide"
                style={{ fontFamily: "var(--font-playfair, serif)" }}
              >
                Tress <span className="text-[#C9956C]">&amp;</span> Shears
              </span>
              <span className="text-[10px] tracking-[0.18em] text-[#8A7A72] uppercase font-sans">
                Hair Salon
              </span>
            </div>
          </button>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNav(link.href)}
                className="text-sm tracking-wide text-[#2C1810] hover:text-[#C9956C] transition-colors duration-200 font-sans relative group"
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-[#C9956C] transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
            <a
              href="https://instagram.com/tressandshears"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-[#C9956C] hover:text-[#7B3F5E] transition-colors"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <button
              onClick={() => handleNav("#booking")}
              className="ml-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#C9956C] to-[#7B3F5E] text-white text-sm tracking-wide font-sans hover:shadow-lg hover:shadow-[#C9956C]/30 transition-all duration-300 hover:-translate-y-0.5"
            >
              Book Now
            </button>
          </nav>

          {/* Mobile hamburger */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 rounded-md text-[#2C1810] hover:text-[#C9956C] transition-colors"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          open ? "max-h-[420px] opacity-100" : "max-h-0 opacity-0"
        } bg-[#FDF8F2] border-t border-[#E8D5C4]`}
      >
        <div className="px-6 py-6 flex flex-col gap-4">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNav(link.href)}
              className="text-left text-base text-[#2C1810] hover:text-[#C9956C] transition-colors font-sans py-1"
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => handleNav("#booking")}
            className="mt-2 w-full py-3 rounded-full bg-gradient-to-r from-[#C9956C] to-[#7B3F5E] text-white text-sm tracking-wide font-sans"
          >
            Book an Appointment
          </button>
          <a
            href="https://instagram.com/tressandshears"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-[#C9956C] text-sm font-sans"
          >
            <Instagram className="w-4 h-4" />
            @tressandshears
          </a>
        </div>
      </div>
    </header>
  );
}
