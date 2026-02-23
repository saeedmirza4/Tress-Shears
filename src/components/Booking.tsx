"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { CalendarCheck, CheckCircle2 } from "lucide-react";

const services = [
  "Haircut & Style — $65",
  "Wash, Blow Dry & Style — $75",
  "Natural Hair Styling — $80",
  "Color Treatment — $120+",
  "Silk Press — $85",
  "Trim & Treatment — $55",
  "Deep Conditioning Treatment — $45",
  "Consultation (Free)",
];

const hairTypes = ["Natural", "Relaxed", "Color-Treated", "Transitioning", "Other"];

interface FormData {
  fullName: string;
  phone: string;
  email: string;
  service: string;
  preferredDate: string;
  preferredTime: string;
  hairType: string;
  notes: string;
}

const initialForm: FormData = {
  fullName: "",
  phone: "",
  email: "",
  service: "",
  preferredDate: "",
  preferredTime: "",
  hairType: "",
  notes: "",
};

export default function Booking() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [form, setForm] = useState<FormData>(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Mock submission — replace with Calendly / GlossGenius / Square API
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1400);
  };

  const inputBase =
    "w-full bg-white border border-[#E8D5C4] rounded-xl px-4 py-3.5 text-[#2C1810] text-sm font-sans placeholder:text-[#B0A098] focus:outline-none focus:border-[#C9956C] focus:ring-2 focus:ring-[#C9956C]/20 transition-all duration-200";

  const labelBase = "block text-xs tracking-wide text-[#7B3F5E] uppercase font-sans mb-1.5";

  return (
    <section
      id="booking"
      aria-label="Book an Appointment"
      className="py-24 lg:py-32 bg-[#FDF8F2] relative overflow-hidden"
    >
      {/* Decorative */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#C9956C]/40 to-transparent" aria-hidden="true" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br from-[#C9956C] to-[#7B3F5E] mb-6 shadow-lg shadow-[#C9956C]/30">
            <CalendarCheck className="w-6 h-6 text-white" />
          </div>
          <p className="text-xs tracking-[0.3em] text-[#C9956C] uppercase font-sans mb-4">
            Ready to Transform?
          </p>
          <h2
            className="font-serif text-4xl sm:text-5xl text-[#2C1810] leading-tight mb-4"
            style={{ fontFamily: "var(--font-playfair, serif)" }}
          >
            Book an{" "}
            <span className="italic text-[#7B3F5E]">Appointment</span>
          </h2>
          <p className="text-[#8A7A72] font-sans max-w-md mx-auto">
            Fill out the form below and Shimeka will confirm your appointment promptly.
          </p>
        </motion.div>

        {/* Form card */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="bg-white rounded-3xl shadow-2xl shadow-[#C9956C]/10 border border-[#E8D5C4] overflow-hidden"
        >
          {submitted ? (
            /* Success state */
            <div className="flex flex-col items-center justify-center text-center py-24 px-8">
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 16 }}
                className="w-20 h-20 rounded-full bg-gradient-to-br from-[#C9956C]/20 to-[#7B3F5E]/20 flex items-center justify-center mb-6 border-2 border-[#C9956C]/30"
              >
                <CheckCircle2 className="w-10 h-10 text-[#C9956C]" strokeWidth={1.5} />
              </motion.div>
              <h3
                className="font-serif text-3xl text-[#2C1810] mb-4"
                style={{ fontFamily: "var(--font-playfair, serif)" }}
              >
                Request Received!
              </h3>
              <p className="text-[#8A7A72] font-sans text-lg leading-relaxed max-w-md">
                Thank you! Shimeka will confirm your appointment shortly. 💛
              </p>
              <button
                onClick={() => { setSubmitted(false); setForm(initialForm); }}
                className="mt-8 px-6 py-3 rounded-full border border-[#C9956C] text-[#C9956C] text-sm font-sans hover:bg-[#C9956C] hover:text-white transition-all duration-300"
              >
                Book Another Appointment
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              {/* Pink header bar */}
              <div className="bg-gradient-to-r from-[#C9956C]/15 to-[#7B3F5E]/15 px-8 py-5 border-b border-[#E8D5C4]">
                <p className="text-sm text-[#7B3F5E] font-sans font-semibold">
                  Appointment Request Form
                </p>
                <p className="text-xs text-[#8A7A72] font-sans mt-0.5">
                  All fields marked * are required
                </p>
              </div>

              <div className="p-8 sm:p-10 space-y-7">
                {/* Row 1: Name + Phone */}
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="fullName" className={labelBase}>
                      Full Name <span className="text-[#C9956C]">*</span>
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Your full name"
                      value={form.fullName}
                      onChange={handleChange}
                      className={inputBase}
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className={labelBase}>
                      Phone Number <span className="text-[#C9956C]">*</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      placeholder="(404) 000-0000"
                      value={form.phone}
                      onChange={handleChange}
                      className={inputBase}
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className={labelBase}>
                    Email Address <span className="text-[#C9956C]">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={handleChange}
                    className={inputBase}
                  />
                </div>

                {/* Service */}
                <div>
                  <label htmlFor="service" className={labelBase}>
                    Service <span className="text-[#C9956C]">*</span>
                  </label>
                  <select
                    id="service"
                    name="service"
                    required
                    value={form.service}
                    onChange={handleChange}
                    className={inputBase}
                  >
                    <option value="" disabled>Select a service…</option>
                    {services.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                {/* Row 2: Date + Time */}
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="preferredDate" className={labelBase}>
                      Preferred Date <span className="text-[#C9956C]">*</span>
                    </label>
                    <input
                      id="preferredDate"
                      name="preferredDate"
                      type="date"
                      required
                      value={form.preferredDate}
                      onChange={handleChange}
                      min={new Date().toISOString().split("T")[0]}
                      className={inputBase}
                    />
                  </div>
                  <div>
                    <label htmlFor="preferredTime" className={labelBase}>
                      Preferred Time <span className="text-[#C9956C]">*</span>
                    </label>
                    <input
                      id="preferredTime"
                      name="preferredTime"
                      type="time"
                      required
                      value={form.preferredTime}
                      onChange={handleChange}
                      min="08:00"
                      max="18:00"
                      className={inputBase}
                    />
                  </div>
                </div>

                {/* Hair Type */}
                <div>
                  <label htmlFor="hairType" className={labelBase}>
                    Hair Type
                  </label>
                  <select
                    id="hairType"
                    name="hairType"
                    value={form.hairType}
                    onChange={handleChange}
                    className={inputBase}
                  >
                    <option value="" disabled>Select your hair type…</option>
                    {hairTypes.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>

                {/* Notes */}
                <div>
                  <label htmlFor="notes" className={labelBase}>
                    Special Notes or Requests
                  </label>
                  <textarea
                    id="notes"
                    name="notes"
                    rows={4}
                    placeholder="Any specific instructions, concerns, or style references…"
                    value={form.notes}
                    onChange={handleChange}
                    className={`${inputBase} resize-none`}
                  />
                </div>

                {/* Submit */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-[#C9956C] to-[#7B3F5E] text-white text-sm tracking-widest uppercase font-sans shadow-lg hover:shadow-xl hover:shadow-[#C9956C]/30 hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
                  >
                    {loading ? (
                      <span className="flex items-center justify-center gap-2">
                        <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Sending…
                      </span>
                    ) : (
                      "Request My Appointment"
                    )}
                  </button>
                  <p className="text-center text-xs text-[#8A7A72] font-sans mt-3">
                    Your information is kept private and never shared.
                  </p>
                </div>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
