"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Phone, Clock, Building2, ExternalLink } from "lucide-react";

const hours = [
  { day: "Monday",    time: "8:00 AM – 6:00 PM" },
  { day: "Tuesday",   time: "8:00 AM – 6:00 PM" },
  { day: "Wednesday", time: "8:00 AM – 6:00 PM" },
  { day: "Thursday",  time: "8:00 AM – 6:00 PM" },
  { day: "Friday",    time: "8:00 AM – 6:00 PM" },
  { day: "Saturday",  time: "8:00 AM – 6:00 PM" },
  { day: "Sunday",    time: "Closed" },
];

const today = new Date().toLocaleDateString("en-US", { weekday: "long" });

export default function Location() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="location"
      aria-label="Location and Hours"
      className="py-24 lg:py-32 bg-[#FAF3EC]"
    >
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
            Find Us
          </p>
          <h2
            className="font-serif text-4xl sm:text-5xl text-[#2C1810] leading-tight mb-6"
            style={{ fontFamily: "var(--font-playfair, serif)" }}
          >
            Hours &amp;{" "}
            <span className="italic text-[#7B3F5E]">Location</span>
          </h2>
          <div className="divider-rose">
            <MapPin className="w-4 h-4 text-[#C9956C]" aria-hidden="true" />
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Info panel */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-8"
          >
            {/* Address card */}
            <div className="bg-white rounded-2xl p-7 border border-[#E8D5C4] shadow-sm">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#C9956C]/15 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-[#C9956C]" />
                </div>
                <div>
                  <h3
                    className="font-serif text-xl text-[#2C1810] mb-1"
                    style={{ fontFamily: "var(--font-playfair, serif)" }}
                  >
                    Our Location
                  </h3>
                  <p className="text-[#8A7A72] font-sans text-sm leading-relaxed">
                    519 Memorial Dr SE, Unit 204<br />
                    Floor 2, Atlanta, GA 30312
                  </p>
                  <div className="flex items-center gap-1.5 mt-3">
                    <Building2 className="w-3.5 h-3.5 text-[#C9956C]" />
                    <span className="text-xs text-[#C9956C] font-sans tracking-wide">
                      Located inside Larkin On Memorial — Floor 2
                    </span>
                  </div>
                  <a
                    href="https://maps.google.com/?q=519+Memorial+Dr+SE,+Atlanta,+GA+30312"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-[#7B3F5E] font-sans mt-3 hover:text-[#C9956C] transition-colors"
                  >
                    Get Directions
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>

            {/* Phone card */}
            <div className="bg-white rounded-2xl p-7 border border-[#E8D5C4] shadow-sm">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#7B3F5E]/15 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-[#7B3F5E]" />
                </div>
                <div>
                  <h3
                    className="font-serif text-xl text-[#2C1810] mb-1"
                    style={{ fontFamily: "var(--font-playfair, serif)" }}
                  >
                    Call Us
                  </h3>
                  <a
                    href="tel:+14044050024"
                    className="text-[#C9956C] font-sans text-lg font-semibold hover:text-[#7B3F5E] transition-colors"
                  >
                    (404) 405-0024
                  </a>
                  <p className="text-[#8A7A72] text-xs font-sans mt-1">
                    Call or text to inquire about availability
                  </p>
                </div>
              </div>
            </div>

            {/* Hours card */}
            <div className="bg-white rounded-2xl p-7 border border-[#E8D5C4] shadow-sm">
              <div className="flex items-center gap-4 mb-5">
                <div className="w-10 h-10 rounded-xl bg-[#D4A852]/15 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-[#D4A852]" />
                </div>
                <h3
                  className="font-serif text-xl text-[#2C1810]"
                  style={{ fontFamily: "var(--font-playfair, serif)" }}
                >
                  Business Hours
                </h3>
              </div>
              <div className="space-y-2.5">
                {hours.map((h) => (
                  <div
                    key={h.day}
                    className={`flex items-center justify-between py-2 border-b border-[#F0E6D8] last:border-0 ${
                      h.day === today ? "bg-[#C9956C]/6 -mx-3 px-3 rounded-lg" : ""
                    }`}
                  >
                    <span
                      className={`text-sm font-sans ${
                        h.day === today ? "text-[#C9956C] font-semibold" : "text-[#2C1810]"
                      }`}
                    >
                      {h.day}
                      {h.day === today && (
                        <span className="ml-2 text-[10px] bg-[#C9956C] text-white rounded-full px-2 py-0.5">
                          Today
                        </span>
                      )}
                    </span>
                    <span
                      className={`text-sm font-sans ${
                        h.time === "Closed"
                          ? "text-[#8A7A72]"
                          : h.day === today
                          ? "text-[#C9956C] font-semibold"
                          : "text-[#8A7A72]"
                      }`}
                    >
                      {h.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Map embed */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="rounded-2xl overflow-hidden shadow-2xl shadow-[#C9956C]/15 border border-[#E8D5C4] h-[520px] lg:h-full min-h-[420px]"
          >
            <iframe
              title="Tress and Shears Hair Salon location on Google Maps"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3317.218826393714!2d-84.36988852397143!3d33.73891637328284!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88f5047e88b7d3f5%3A0x63000b89f8b5e14e!2s519%20Memorial%20Dr%20SE%2C%20Atlanta%2C%20GA%2030312!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "420px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              aria-label="Map showing 519 Memorial Dr SE, Atlanta, GA 30312"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
