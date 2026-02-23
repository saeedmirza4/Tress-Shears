"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Scissors, Award, Heart } from "lucide-react";

const tags = ["Prompt", "Professional", "Knowledgeable", "Reasonably Priced", "Detail-Oriented", "Caring"];

export default function Stylist() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="stylist"
      aria-label="Meet Your Stylist"
      className="py-24 lg:py-32 bg-[#FAF3EC] relative overflow-hidden"
    >
      {/* Decorative circles */}
      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-[#C9956C]/5 pointer-events-none" aria-hidden="true" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-[#7B3F5E]/5 pointer-events-none" aria-hidden="true" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-xs tracking-[0.3em] text-[#C9956C] uppercase font-sans mb-4">
            The Artist Behind the Chair
          </p>
          <h2
            className="font-serif text-4xl sm:text-5xl text-[#2C1810] leading-tight mb-6"
            style={{ fontFamily: "var(--font-playfair, serif)" }}
          >
            Meet Your{" "}
            <span className="italic text-[#7B3F5E]">Stylist</span>
          </h2>
          <div className="divider-rose">
            <Heart className="w-4 h-4 text-[#C9956C] fill-[#C9956C]" aria-hidden="true" />
          </div>
        </motion.div>

        {/* Main card */}
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white rounded-3xl shadow-2xl shadow-[#C9956C]/10 overflow-hidden border border-[#E8D5C4]"
          >
            <div className="grid md:grid-cols-2 gap-0">
              {/* Photo placeholder */}
              <div className="relative bg-gradient-to-br from-[#C9956C]/15 via-[#FAF3EC] to-[#7B3F5E]/15 flex items-center justify-center min-h-[380px]">
                <img
                  src="https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=600&q=80"
                  alt="Master stylist Shimeka at Tress and Shears Hair Salon"
                  className="w-full h-full object-cover object-top absolute inset-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2C1810]/30 via-transparent to-transparent" />
                {/* Name badge overlay */}
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="bg-white/90 backdrop-blur-sm rounded-xl px-4 py-3 border border-white/60 shadow-lg">
                    <p
                      className="font-serif text-xl text-[#2C1810] font-semibold"
                      style={{ fontFamily: "var(--font-playfair, serif)" }}
                    >
                      Shimeka
                    </p>
                    <p className="text-xs text-[#C9956C] tracking-wide font-sans uppercase">
                      Owner &amp; Master Stylist
                    </p>
                  </div>
                </div>
                {/* Decorative frame corners */}
                <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-[#C9956C]/60 rounded-tl-lg pointer-events-none" aria-hidden="true" />
                <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-[#C9956C]/60 rounded-tr-lg pointer-events-none" aria-hidden="true" />
                <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-[#C9956C]/60 rounded-bl-lg pointer-events-none" aria-hidden="true" />
                <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-[#C9956C]/60 rounded-br-lg pointer-events-none" aria-hidden="true" />
              </div>

              {/* Content */}
              <div className="p-8 lg:p-10 flex flex-col justify-center">
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#C9956C] to-[#7B3F5E] flex items-center justify-center">
                    <Scissors className="w-4 h-4 text-white" strokeWidth={2} />
                  </div>
                  <span className="text-xs tracking-[0.2em] text-[#C9956C] uppercase font-sans">
                    Tress &amp; Shears
                  </span>
                </div>

                <blockquote className="relative">
                  <svg
                    className="w-8 h-8 text-[#C9956C]/30 mb-3"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                  <p className="text-[#2C1810] text-base leading-relaxed font-sans mb-6">
                    Shimeka is the heart and soul of Tress and Shears. Known for her
                    punctuality, expertise, and genuine care for every client, she brings
                    years of professional experience and passion to every chair. When you
                    sit in her chair, you&apos;re not just getting your hair done — you&apos;re
                    getting the best.
                  </p>
                </blockquote>

                <div className="flex items-center gap-3 mb-8">
                  <Award className="w-5 h-5 text-[#D4A852]" />
                  <p className="text-sm text-[#8A7A72] font-sans">
                    Owner &amp; Master Stylist — Atlanta, GA
                  </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1.5 rounded-full text-xs font-sans tracking-wide border border-[#C9956C]/30 text-[#7B3F5E] bg-[#C9956C]/8"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => document.querySelector("#booking")?.scrollIntoView({ behavior: "smooth" })}
                  className="self-start px-6 py-3 rounded-full bg-gradient-to-r from-[#C9956C] to-[#7B3F5E] text-white text-sm tracking-wide font-sans hover:shadow-lg hover:shadow-[#C9956C]/30 hover:-translate-y-0.5 transition-all duration-300"
                >
                  Book with Shimeka
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
