"use client";

import { motion } from "framer-motion";
import { Star, ChevronDown } from "lucide-react";

export default function Hero() {
  const scroll = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      aria-label="Hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1562322140-8baeececf3df?w=1920&q=85"
          alt="Elegant hair salon interior"
          className="w-full h-full object-cover object-center"
        />
        {/* Multi-stop gradient overlay for warmth */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#2C1810]/70 via-[#4A2535]/50 to-[#C9956C]/30" />
        {/* Soft vignette */}
        <div className="absolute inset-0 bg-radial-gradient" style={{
          background: "radial-gradient(ellipse at center, transparent 30%, #2C1810/40 100%)"
        }} />
      </div>

      {/* Decorative botanical SVG top-right */}
      <div className="absolute top-8 right-8 opacity-20 hidden md:block pointer-events-none" aria-hidden="true">
        <svg width="160" height="160" viewBox="0 0 160 160" fill="none">
          <circle cx="80" cy="80" r="60" stroke="#C9956C" strokeWidth="0.5" />
          <circle cx="80" cy="80" r="40" stroke="#C9956C" strokeWidth="0.5" />
          <circle cx="80" cy="80" r="20" stroke="#C9956C" strokeWidth="0.5" />
          <line x1="20" y1="80" x2="140" y2="80" stroke="#C9956C" strokeWidth="0.5" />
          <line x1="80" y1="20" x2="80" y2="140" stroke="#C9956C" strokeWidth="0.5" />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto">
        {/* Rating badge */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/25 text-white rounded-full px-4 py-2 text-sm font-sans mb-8"
        >
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3.5 h-3.5 text-[#D4A852] fill-[#D4A852]" />
            ))}
          </div>
          <span className="font-semibold">5.0 / 5</span>
          <span className="text-white/70">·</span>
          <span className="text-white/80">12 Reviews</span>
          <span className="text-white/70">·</span>
          <span className="text-white/80">Atlanta, GA</span>
        </motion.div>

        {/* Salon name */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white leading-tight mb-4"
          style={{ fontFamily: "var(--font-playfair, serif)" }}
        >
          Tress <span className="italic text-[#E8C4A8]">&amp;</span> Shears
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.55 }}
          className="text-[11px] sm:text-xs tracking-[0.35em] text-[#E8C4A8] uppercase font-sans mb-6"
        >
          Hair Salon
        </motion.p>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="font-serif italic text-xl sm:text-2xl md:text-3xl text-white/90 mb-10 max-w-2xl mx-auto leading-relaxed"
          style={{ fontFamily: "var(--font-playfair, serif)" }}
        >
          &ldquo;Your Time is Valued. Your Hair is Our Art.&rdquo;
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={() => scroll("#booking")}
            className="px-8 py-4 rounded-full bg-gradient-to-r from-[#C9956C] to-[#7B3F5E] text-white text-sm tracking-widest uppercase font-sans shadow-xl hover:shadow-2xl hover:shadow-[#C9956C]/40 hover:-translate-y-1 transition-all duration-300 min-w-[200px]"
            aria-label="Book an Appointment"
          >
            Book an Appointment
          </button>
          <button
            onClick={() => scroll("#services")}
            className="px-8 py-4 rounded-full bg-white/15 backdrop-blur-sm border border-white/40 text-white text-sm tracking-widest uppercase font-sans hover:bg-white/25 hover:-translate-y-1 transition-all duration-300 min-w-[200px]"
            aria-label="View Services"
          >
            View Services
          </button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={() => scroll("#about")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.4 }}
        aria-label="Scroll to about section"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 hover:text-white transition-colors animate-bounce"
      >
        <ChevronDown className="w-6 h-6" />
      </motion.button>
    </section>
  );
}
