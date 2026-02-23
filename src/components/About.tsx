"use client";

import { motion, useInView, type Variants } from "framer-motion";
import { useRef } from "react";
import { Clock, Star, MessageCircle, Scissors } from "lucide-react";

const features = [
  {
    icon: Clock,
    title: "Your Appointment = Your Time",
    description: "No waiting, no delays. When you book with us, your time is respected from the moment you walk in.",
    color: "#C9956C",
  },
  {
    icon: Star,
    title: "Perfect 5.0 Google Rating",
    description: "Consistently flawless results have earned us a perfect rating across every single review.",
    color: "#D4A852",
  },
  {
    icon: MessageCircle,
    title: "Honest & Transparent Pricing",
    description: "No hidden fees, no surprises. We give you straightforward pricing before any service begins.",
    color: "#7B3F5E",
  },
  {
    icon: Scissors,
    title: "Expert Styling by Shimeka",
    description: "Every client receives the full attention and expertise of owner and master stylist Shimeka.",
    color: "#A87550",
  },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.12, ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number] },
  }),
};

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" aria-label="About Tress and Shears" className="py-24 lg:py-32 bg-[#FAF3EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={fadeUp}
          custom={0}
          className="text-center mb-16"
        >
          <p className="text-xs tracking-[0.3em] text-[#C9956C] uppercase font-sans mb-4">
            Our Story
          </p>
          <h2
            className="font-serif text-4xl sm:text-5xl text-[#2C1810] leading-tight mb-6"
            style={{ fontFamily: "var(--font-playfair, serif)" }}
          >
            A Boutique Salon{" "}
            <span className="italic text-[#7B3F5E]">Built on Trust</span>
          </h2>
          <div className="divider-rose">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 2L14.09 8.26L20.18 9.27L16 13.14L17.18 19.02L12 16.77L6.82 19.02L8 13.14L3.82 9.27L9.91 8.26L12 2Z" fill="#C9956C" />
            </svg>
          </div>
        </motion.div>

        {/* Content grid */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-[#C9956C]/20">
              <img
                src="https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=800&q=80"
                alt="Stylist at work in a beautiful hair salon"
                className="w-full h-80 lg:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2C1810]/30 to-transparent" />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-5 border border-[#E8D5C4]">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#C9956C] to-[#7B3F5E] flex items-center justify-center">
                  <Star className="w-5 h-5 text-white fill-white" />
                </div>
                <div>
                  <p className="font-serif text-2xl font-bold text-[#2C1810] leading-none" style={{ fontFamily: "var(--font-playfair, serif)" }}>
                    5.0
                  </p>
                  <p className="text-xs text-[#8A7A72] font-sans">Google Rating</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.35 }}
          >
            <p className="text-[#8A7A72] text-lg leading-relaxed font-sans mb-6">
              Nestled on the second floor of the{" "}
              <span className="text-[#C9956C] font-semibold">Larkin On Memorial</span>{" "}
              building in the heart of Atlanta, Tress and Shears is the boutique
              salon experience you&apos;ve been searching for.
            </p>
            <p className="text-[#8A7A72] text-lg leading-relaxed font-sans mb-6">
              Owner and master stylist{" "}
              <span className="text-[#2C1810] font-semibold">Shimeka</span> has built
              a reputation that speaks for itself — consistently on time, refreshingly
              honest, and delivering beautiful, lasting results every single appointment.
            </p>
            <p className="text-[#8A7A72] text-lg leading-relaxed font-sans mb-10">
              At Tress and Shears, you&apos;re not just another client in a crowded
              waiting room. You are the appointment — and we treat you that way from
              the moment you walk through our door.
            </p>
            <button
              onClick={() => document.querySelector("#booking")?.scrollIntoView({ behavior: "smooth" })}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#2C1810] text-white text-sm tracking-wide font-sans hover:bg-[#C9956C] transition-colors duration-300"
            >
              Book Your Visit
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </motion.div>
        </div>

        {/* Feature cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              variants={fadeUp}
              custom={i + 2}
              className="bg-white rounded-2xl p-6 border border-[#E8D5C4] shadow-sm hover:shadow-lg hover:shadow-[#C9956C]/10 hover:-translate-y-1 transition-all duration-300 group"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                style={{ backgroundColor: `${f.color}18` }}
              >
                <f.icon className="w-6 h-6" style={{ color: f.color }} strokeWidth={1.5} />
              </div>
              <h3
                className="font-serif text-lg text-[#2C1810] mb-2 leading-snug"
                style={{ fontFamily: "var(--font-playfair, serif)" }}
              >
                {f.title}
              </h3>
              <p className="text-sm text-[#8A7A72] leading-relaxed font-sans">
                {f.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
