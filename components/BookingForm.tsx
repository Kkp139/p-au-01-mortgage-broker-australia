"use client";

import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";

const loanTypes = [
  "First Home Buyer",
  "Refinancing",
  "Investment Property",
  "Commercial Loan",
  "Construction Loan",
  "Not Sure Yet",
];

const whyBook = [
  { icon: "⏱️", title: "Save Time", text: "We compare 40+ lenders in hours, not weeks." },
  { icon: "💰", title: "Save Money", text: "Average client saves $312/month vs going direct." },
  { icon: "🆓", title: "Free Service", text: "$0 broker fee — we are paid by the lender." },
  { icon: "🔒", title: "No Obligation", text: "A free assessment, zero pressure." },
];

interface FormData {
  name: string;
  phone: string;
  email: string;
  loanType: string;
  propertyValue: string;
  loanAmount: string;
  message: string;
}

export default function BookingForm() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    phone: "",
    email: "",
    loanType: "",
    propertyValue: "",
    loanAmount: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    // Simulate submission
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  }

  const inputClass =
    "w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#22c55e] focus:border-transparent transition-all text-sm";

  const labelClass = "block text-gray-300 text-sm font-medium mb-1.5";

  return (
    <section id="contact" className="py-20 bg-[#1e3a5f]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="text-[#22c55e] font-semibold text-sm uppercase tracking-widest">
            Book a Free Consultation
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2 mb-4">
            Let&apos;s Find Your Best Home Loan
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Fill out the form below and James will contact you within 2 business hours.
            No jargon, no pressure — just expert, free advice.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Contact info + why book */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            {/* James card */}
            <div className="bg-white/10 border border-white/20 rounded-2xl p-6 mb-8">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-[#22c55e] to-[#16a34a] rounded-full flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                  JM
                </div>
                <div>
                  <h3 className="text-white font-bold text-xl">James Mitchell</h3>
                  <p className="text-gray-300 text-sm">Senior Mortgage Broker</p>
                  <p className="text-[#22c55e] text-sm font-medium">ASIC Lic. #123456 | MFAA Member</p>
                </div>
              </div>
              <div className="space-y-2">
                <a
                  href="tel:1300255378"
                  className="flex items-center gap-3 text-gray-200 hover:text-white transition-colors text-sm"
                >
                  <span className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center text-lg flex-shrink-0">📞</span>
                  1300 255 378
                </a>
                <div className="flex items-center gap-3 text-gray-200 text-sm">
                  <span className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center text-lg flex-shrink-0">📍</span>
                  Melbourne, VIC, Australia
                </div>
                <div className="flex items-center gap-3 text-gray-200 text-sm">
                  <span className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center text-lg flex-shrink-0">⏰</span>
                  Mon–Sat 8am–7pm AEST
                </div>
              </div>
            </div>

            {/* Why book */}
            <div className="space-y-4">
              <h3 className="text-white font-bold text-lg mb-4">Why book with ClearPath?</h3>
              {whyBook.map((item) => (
                <div key={item.title} className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#22c55e]/20 border border-[#22c55e]/30 rounded-xl flex items-center justify-center text-xl flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">{item.title}</p>
                    <p className="text-gray-300 text-sm">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-8 border-t border-white/20">
              <p className="text-gray-300 text-sm mb-3">Or call us directly:</p>
              <a
                href="tel:1300255378"
                className="inline-flex items-center gap-2 bg-[#22c55e] hover:bg-green-400 text-white font-bold px-6 py-3 rounded-xl transition-colors duration-200 text-lg"
              >
                📞 1300 255 378
              </a>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="bg-white/10 border border-[#22c55e]/40 rounded-2xl p-10 text-center"
                >
                  <div className="text-6xl mb-4">🎉</div>
                  <h3 className="text-white font-bold text-2xl mb-3">
                    Thanks, {formData.name.split(" ")[0]}!
                  </h3>
                  <p className="text-gray-300 mb-2">
                    Your enquiry has been received. James will contact you within 2 business hours.
                  </p>
                  <p className="text-gray-400 text-sm mb-6">
                    In the meantime, feel free to call us on{" "}
                    <a href="tel:1300255378" className="text-[#22c55e] font-semibold">
                      1300 255 378
                    </a>
                  </p>
                  <div className="inline-flex items-center gap-2 bg-[#22c55e]/20 border border-[#22c55e]/30 rounded-xl px-6 py-3 text-[#22c55e] font-semibold">
                    ✓ Message Sent Successfully
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="bg-white/10 border border-white/20 rounded-2xl p-8 space-y-4"
                >
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className={labelClass}>Full Name *</label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Sarah Johnson"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className={labelClass}>Phone Number *</label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="04XX XXX XXX"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className={labelClass}>Email Address *</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="sarah@example.com"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="loanType" className={labelClass}>Loan Type *</label>
                    <select
                      id="loanType"
                      name="loanType"
                      required
                      value={formData.loanType}
                      onChange={handleChange}
                      className={`${inputClass} appearance-none`}
                    >
                      <option value="" disabled>Select loan type...</option>
                      {loanTypes.map((type) => (
                        <option key={type} value={type} className="text-black">
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="propertyValue" className={labelClass}>
                        Estimated Property Value
                      </label>
                      <input
                        id="propertyValue"
                        name="propertyValue"
                        type="text"
                        value={formData.propertyValue}
                        onChange={handleChange}
                        placeholder="e.g. $750,000"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="loanAmount" className={labelClass}>
                        Loan Amount Needed
                      </label>
                      <input
                        id="loanAmount"
                        name="loanAmount"
                        type="text"
                        value={formData.loanAmount}
                        onChange={handleChange}
                        placeholder="e.g. $600,000"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className={labelClass}>Additional Message</label>
                    <textarea
                      id="message"
                      name="message"
                      rows={3}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us a bit about your situation..."
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-[#f97316] hover:bg-orange-500 disabled:bg-orange-400 text-white font-bold py-4 rounded-xl text-lg transition-all duration-200 shadow-lg hover:-translate-y-0.5 disabled:translate-y-0 flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      "Book My Free Assessment →"
                    )}
                  </button>

                  <p className="text-gray-400 text-xs text-center">
                    By submitting, you agree to be contacted by ClearPath Home Loans.
                    We respect your privacy and will never share your details.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
