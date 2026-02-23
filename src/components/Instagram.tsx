"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Instagram, ExternalLink } from "lucide-react";

// Curated Unsplash images representing diverse hair styles
const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80",
    alt: "Beautiful natural hair styling result",
  },
  {
    src: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=600&q=80",
    alt: "Luxurious salon blowout",
  },
  {
    src: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=600&q=80",
    alt: "Professional hair coloring treatment",
  },
  {
    src: "https://images.unsplash.com/photo-1619451334792-150fd785ee74?w=600&q=80",
    alt: "Elegant silk press result",
  },
  {
    src: "https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=600&q=80",
    alt: "Natural hair braid styling",
  },
  {
    src: "https://images.unsplash.com/photo-1526045612212-70caf35c14df?w=600&q=80",
    alt: "Salon styling tools and accessories",
  },
  {
    src: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=600&q=80",
    alt: "Curly hair wash and style",
  },
  {
    src: "https://images.unsplash.com/photo-1554519515-242161756769?w=600&q=80",
    alt: "Deep conditioning treatment",
  },
  {
    src: "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=600&q=80",
    alt: "Professional haircut and finish",
  },
];

export default function InstagramFeed() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="instagram"
      aria-label="Instagram Gallery"
      className="py-24 lg:py-32 bg-[#FDF8F2]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <Instagram className="w-5 h-5 text-[#C9956C]" />
            <p className="text-xs tracking-[0.3em] text-[#C9956C] uppercase font-sans">
              Follow Our Work
            </p>
          </div>
          <h2
            className="font-serif text-4xl sm:text-5xl text-[#2C1810] leading-tight mb-4"
            style={{ fontFamily: "var(--font-playfair, serif)" }}
          >
            The Latest{" "}
            <span className="italic text-[#7B3F5E]">Styles</span>
          </h2>
          <p className="text-[#8A7A72] font-sans text-base mb-2">
            See the latest styles straight from the salon
          </p>
          <a
            href="https://instagram.com/tressandshears"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[#C9956C] font-sans text-sm hover:text-[#7B3F5E] transition-colors"
          >
            @tressandshears
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-3 gap-2 sm:gap-3 rounded-2xl overflow-hidden">
          {galleryImages.map((img, i) => (
            <motion.a
              key={i}
              href="https://instagram.com/tressandshears"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              aria-label={`View on Instagram: ${img.alt}`}
              className="relative overflow-hidden rounded-xl group aspect-square block"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#7B3F5E]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-start p-3">
                <Instagram className="w-5 h-5 text-white" />
              </div>
            </motion.a>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-10"
        >
          <a
            href="https://instagram.com/tressandshears"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full border-2 border-[#C9956C] text-[#C9956C] text-sm tracking-wide font-sans hover:bg-[#C9956C] hover:text-white transition-all duration-300"
          >
            <Instagram className="w-4 h-4" />
            Follow on Instagram
          </a>
        </motion.div>
      </div>
    </section>
  );
}
