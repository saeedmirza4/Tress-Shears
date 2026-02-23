"use client";

import { Scissors, Instagram, MapPin, Phone, Heart } from "lucide-react";

const quickLinks = [
  { label: "Home",      href: "#home" },
  { label: "About",     href: "#about" },
  { label: "Services",  href: "#services" },
  { label: "Stylist",   href: "#stylist" },
  { label: "Reviews",   href: "#reviews" },
  { label: "Book Now",  href: "#booking" },
];

export default function Footer() {
  const scroll = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-[#2C1810] text-white pt-16 pb-8" role="contentinfo">
      {/* Top decorative line */}
      <div className="h-px bg-gradient-to-r from-transparent via-[#C9956C]/50 to-transparent mb-16" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12 mb-14">
          {/* Brand column */}
          <div>
            <div className="flex items-center gap-2 mb-5">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#C9956C] to-[#7B3F5E] flex items-center justify-center shadow-md">
                <Scissors className="w-5 h-5 text-white" strokeWidth={2} />
              </div>
              <div className="flex flex-col leading-none">
                <span
                  className="font-serif text-xl text-white tracking-wide"
                  style={{ fontFamily: "var(--font-playfair, serif)" }}
                >
                  Tress <span className="text-[#C9956C]">&amp;</span> Shears
                </span>
                <span className="text-[10px] tracking-[0.2em] text-white/40 uppercase font-sans">
                  Hair Salon
                </span>
              </div>
            </div>
            <p className="text-white/55 text-sm font-sans leading-relaxed mb-6 max-w-xs">
              A boutique hair salon experience in Atlanta, GA. Your time is valued.
              Your hair is our art.
            </p>
            <a
              href="https://instagram.com/tressandshears"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow Tress and Shears on Instagram"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#C9956C]/20 to-[#7B3F5E]/20 border border-[#C9956C]/30 text-[#E8C4A8] rounded-full px-4 py-2 text-sm font-sans hover:from-[#C9956C]/30 hover:to-[#7B3F5E]/30 transition-all duration-300"
            >
              <Instagram className="w-4 h-4" />
              @tressandshears
            </a>
          </div>

          {/* Quick links */}
          <div>
            <h3
              className="font-serif text-lg text-white mb-5"
              style={{ fontFamily: "var(--font-playfair, serif)" }}
            >
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scroll(link.href)}
                    className="text-white/55 text-sm font-sans hover:text-[#C9956C] transition-colors duration-200 text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h3
              className="font-serif text-lg text-white mb-5"
              style={{ fontFamily: "var(--font-playfair, serif)" }}
            >
              Contact &amp; Location
            </h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#C9956C] mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-white/70 text-sm font-sans leading-relaxed">
                    519 Memorial Dr SE, Unit 204<br />
                    Floor 2, Atlanta, GA 30312
                  </p>
                  <p className="text-[#C9956C]/80 text-xs font-sans mt-1">
                    Inside Larkin On Memorial
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#C9956C] flex-shrink-0" />
                <a
                  href="tel:+14044050024"
                  className="text-white/70 text-sm font-sans hover:text-[#C9956C] transition-colors"
                >
                  (404) 405-0024
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/35 text-xs font-sans text-center sm:text-left">
            © 2026 Tress and Shears Hair Salon. All Rights Reserved.
          </p>
          <p className="text-white/25 text-xs font-sans flex items-center gap-1.5">
            Made with <Heart className="w-3 h-3 text-[#C9956C] fill-[#C9956C]" aria-hidden="true" /> in Atlanta, GA
          </p>
        </div>
      </div>
    </footer>
  );
}
