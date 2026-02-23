"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Star, Quote } from "lucide-react";

const reviews = [
  {
    quote:
      "Shimeka is the answer to everything your stylist should be: Prompt, professional, honest, reasonably priced — and she KEEPS her schedule.",
    author: "Delisa R. Jackson",
    rating: 5,
    verified: true,
  },
  {
    quote:
      "Great service. You definitely don't have to spend hours in the salon. Your appointment is your appointment.",
    author: "Theresa Stanford",
    rating: 5,
    verified: true,
  },
  {
    quote:
      "Very professional. I made my appointment for 1:00pm and Shimeka was there on time and ready to do my hair.",
    author: "Jocelyn Mitchell",
    rating: 5,
    verified: true,
  },
];

export default function Reviews() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      id="reviews"
      aria-label="Client Reviews"
      className="py-24 lg:py-32 bg-gradient-to-br from-[#2C1810] via-[#4A2535] to-[#2C1810] relative overflow-hidden"
    >
      {/* Background texture */}
      <div className="absolute inset-0 opacity-5" aria-hidden="true">
        <svg width="100%" height="100%">
          <defs>
            <pattern id="dots" x="0" y="0" width="30" height="30" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.5" fill="#C9956C" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dots)" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Rating hero */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-xs tracking-[0.3em] text-[#E8C4A8] uppercase font-sans mb-6">
            What Our Clients Say
          </p>

          {/* Big rating display */}
          <div className="inline-flex flex-col items-center gap-3 bg-white/8 backdrop-blur-sm border border-white/15 rounded-3xl px-10 py-8 mb-8">
            <div className="flex gap-1.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-7 h-7 text-[#D4A852] fill-[#D4A852]" />
              ))}
            </div>
            <p
              className="font-serif text-7xl text-white font-bold"
              style={{ fontFamily: "var(--font-playfair, serif)" }}
            >
              5.0
            </p>
            <p className="text-[#E8C4A8] text-sm font-sans tracking-wide">
              Based on 12 Google Reviews
            </p>
          </div>

          <h2
            className="font-serif text-4xl sm:text-5xl text-white leading-tight max-w-2xl mx-auto"
            style={{ fontFamily: "var(--font-playfair, serif)" }}
          >
            Flawless Results,{" "}
            <span className="italic text-[#E8C4A8]">Every Time</span>
          </h2>
        </motion.div>

        {/* Review cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <motion.div
              key={r.author}
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 + i * 0.15 }}
              className="bg-white/8 backdrop-blur-sm border border-white/15 rounded-2xl p-8 hover:bg-white/12 hover:-translate-y-1 transition-all duration-300 group"
            >
              <Quote className="w-8 h-8 text-[#C9956C]/60 mb-5" />
              <p className="text-white/85 text-base leading-relaxed font-sans mb-6 italic">
                &ldquo;{r.quote}&rdquo;
              </p>
              <div className="flex items-center justify-between mt-auto">
                <div>
                  <p
                    className="font-serif text-[#E8C4A8] font-semibold"
                    style={{ fontFamily: "var(--font-playfair, serif)" }}
                  >
                    {r.author}
                  </p>
                  {r.verified && (
                    <p className="text-xs text-white/40 font-sans mt-0.5 flex items-center gap-1">
                      <svg className="w-3 h-3 text-[#D4A852]" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                      Verified Google Review
                    </p>
                  )}
                </div>
                <div className="flex gap-0.5">
                  {[...Array(r.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-[#D4A852] fill-[#D4A852]" />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.65 }}
          className="text-center mt-12"
        >
          <a
            href="https://g.co/kgs/example"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[#E8C4A8] text-sm font-sans tracking-wide hover:text-white transition-colors border-b border-[#E8C4A8]/40 hover:border-white pb-0.5"
          >
            Read all reviews on Google
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
