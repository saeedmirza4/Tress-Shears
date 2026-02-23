"use client";

import { motion, useInView, type Variants } from "framer-motion";
import { useRef } from "react";

const services = [
  {
    emoji: "✂️",
    name: "Haircut & Style",
    description: "Precision cut tailored to your face shape and lifestyle, finished with a beautiful blowout.",
    price: "$65",
    highlight: false,
  },
  {
    emoji: "💆‍♀️",
    name: "Wash, Blow Dry & Style",
    description: "A luxurious wash followed by a smooth, professional blowout and style.",
    price: "$75",
    highlight: false,
  },
  {
    emoji: "🌀",
    name: "Natural Hair Styling",
    description: "Twist-outs, braid-outs, wash & gos — embracing your natural texture beautifully.",
    price: "$80",
    highlight: true,
  },
  {
    emoji: "🎨",
    name: "Color Treatment",
    description: "From subtle highlights to bold transformations — vibrant, long-lasting color.",
    price: "$120+",
    highlight: false,
  },
  {
    emoji: "🔥",
    name: "Silk Press",
    description: "A heat-based straightening service that leaves hair silky smooth with incredible shine.",
    price: "$85",
    highlight: true,
  },
  {
    emoji: "💇‍♀️",
    name: "Trim & Treatment",
    description: "Remove damage and split ends while nourishing your hair with a targeted treatment.",
    price: "$55",
    highlight: false,
  },
  {
    emoji: "🌿",
    name: "Deep Conditioning Treatment",
    description: "An intensive moisture and protein treatment to restore health and softness.",
    price: "$45",
    highlight: false,
  },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.08, ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number] },
  }),
};

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="services" aria-label="Services and Pricing" className="py-24 lg:py-32 bg-[#FDF8F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-xs tracking-[0.3em] text-[#C9956C] uppercase font-sans mb-4">
            What We Offer
          </p>
          <h2
            className="font-serif text-4xl sm:text-5xl text-[#2C1810] leading-tight mb-6"
            style={{ fontFamily: "var(--font-playfair, serif)" }}
          >
            Services &amp;{" "}
            <span className="italic text-[#7B3F5E]">Pricing</span>
          </h2>
          <div className="divider-rose">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 2L14.09 8.26L20.18 9.27L16 13.14L17.18 19.02L12 16.77L6.82 19.02L8 13.14L3.82 9.27L9.91 8.26L12 2Z" fill="#C9956C" />
            </svg>
          </div>
          <p className="text-[#8A7A72] text-lg max-w-xl mx-auto font-sans">
            Quality services at fair prices — every time, without compromise.
          </p>
        </motion.div>

        {/* Services grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {services.map((s, i) => (
            <motion.div
              key={s.name}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              variants={fadeUp}
              custom={i + 1}
              className={`relative rounded-2xl p-6 border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl group cursor-default ${
                s.highlight
                  ? "bg-gradient-to-br from-[#7B3F5E]/8 to-[#C9956C]/8 border-[#C9956C]/40 shadow-md"
                  : "bg-white border-[#E8D5C4] shadow-sm hover:shadow-[#C9956C]/15"
              }`}
            >
              {s.highlight && (
                <span className="absolute top-4 right-4 text-[10px] tracking-widest uppercase bg-gradient-to-r from-[#C9956C] to-[#7B3F5E] text-white px-2.5 py-1 rounded-full font-sans">
                  Popular
                </span>
              )}
              <div className="text-3xl mb-4" aria-hidden="true">{s.emoji}</div>
              <div className="flex items-start justify-between gap-2 mb-3">
                <h3
                  className="font-serif text-xl text-[#2C1810]"
                  style={{ fontFamily: "var(--font-playfair, serif)" }}
                >
                  {s.name}
                </h3>
                <span className="font-serif text-xl font-semibold text-[#C9956C] whitespace-nowrap" style={{ fontFamily: "var(--font-playfair, serif)" }}>
                  {s.price}
                </span>
              </div>
              <p className="text-sm text-[#8A7A72] leading-relaxed font-sans">{s.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Pricing note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="text-center"
        >
          <div className="inline-block bg-[#FAF3EC] border border-[#E8D5C4] rounded-2xl px-8 py-5 max-w-2xl">
            <p className="text-sm text-[#8A7A72] font-sans leading-relaxed">
              <span className="text-[#C9956C] font-semibold">Note:</span> Prices may vary based
              on hair length and texture. Book a consultation for an exact quote.
            </p>
          </div>

          <div className="mt-10">
            <button
              onClick={() => document.querySelector("#booking")?.scrollIntoView({ behavior: "smooth" })}
              className="px-8 py-4 rounded-full bg-gradient-to-r from-[#C9956C] to-[#7B3F5E] text-white text-sm tracking-widest uppercase font-sans shadow-lg hover:shadow-xl hover:shadow-[#C9956C]/30 hover:-translate-y-1 transition-all duration-300"
            >
              Book a Service
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
