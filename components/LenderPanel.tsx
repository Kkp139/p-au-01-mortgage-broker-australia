"use client";

import { motion } from "framer-motion";

const lenders = [
  { name: "CBA", fullName: "Commonwealth Bank", color: "bg-yellow-50 border-yellow-200 text-yellow-800" },
  { name: "ANZ", fullName: "ANZ Bank", color: "bg-blue-50 border-blue-200 text-blue-800" },
  { name: "Westpac", fullName: "Westpac Banking", color: "bg-red-50 border-red-200 text-red-800" },
  { name: "NAB", fullName: "National Australia Bank", color: "bg-red-50 border-red-300 text-red-900" },
  { name: "Macquarie", fullName: "Macquarie Bank", color: "bg-slate-50 border-slate-200 text-slate-800" },
  { name: "ING", fullName: "ING Direct", color: "bg-orange-50 border-orange-200 text-orange-800" },
  { name: "Suncorp", fullName: "Suncorp Bank", color: "bg-teal-50 border-teal-200 text-teal-800" },
  { name: "Bank of Melbourne", fullName: "Bank of Melbourne", color: "bg-indigo-50 border-indigo-200 text-indigo-800" },
  { name: "AMP", fullName: "AMP Bank", color: "bg-green-50 border-green-200 text-green-800" },
  { name: "Bendigo", fullName: "Bendigo Bank", color: "bg-purple-50 border-purple-200 text-purple-800" },
  { name: "St. George", fullName: "St. George Bank", color: "bg-emerald-50 border-emerald-200 text-emerald-800" },
  { name: "ME Bank", fullName: "ME Bank", color: "bg-sky-50 border-sky-200 text-sky-800" },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.07 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

export default function LenderPanel() {
  return (
    <section id="lender-panel" className="py-20 bg-white">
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
            Lender Panel
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1e3a5f] mt-2 mb-4">
            Access to 40+ Lenders
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            We shop the market so you don&apos;t have to. Our extensive lender panel means
            you get truly competitive rates — not just what your bank offers.
          </p>
        </motion.div>

        {/* Lender grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-8"
        >
          {lenders.map((lender) => (
            <motion.div
              key={lender.name}
              variants={itemVariants}
              whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
              className={`border-2 ${lender.color} rounded-xl p-4 flex flex-col items-center justify-center text-center cursor-default`}
            >
              <div className="font-bold text-base leading-tight">{lender.name}</div>
              <div className="text-xs opacity-70 mt-0.5 leading-tight">{lender.fullName}</div>
            </motion.div>
          ))}

          {/* +28 more card */}
          <motion.div
            variants={itemVariants}
            className="border-2 border-dashed border-[#1e3a5f]/30 bg-[#1e3a5f]/5 rounded-xl p-4 flex flex-col items-center justify-center text-center col-span-2 sm:col-span-1"
          >
            <div className="text-[#1e3a5f] font-extrabold text-2xl">+28</div>
            <div className="text-[#1e3a5f]/70 text-xs font-medium mt-0.5">More Lenders</div>
          </motion.div>
        </motion.div>

        {/* Key message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="bg-gradient-to-r from-[#1e3a5f] to-[#2a4f7a] rounded-2xl p-8 text-white text-center"
        >
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
            <div className="flex items-center gap-3">
              <span className="text-3xl">🏦</span>
              <div className="text-left">
                <p className="font-bold text-lg">Big 4 Banks</p>
                <p className="text-gray-300 text-sm">CBA, ANZ, Westpac, NAB</p>
              </div>
            </div>
            <div className="text-[#22c55e] text-3xl font-bold hidden sm:block">+</div>
            <div className="flex items-center gap-3">
              <span className="text-3xl">🏢</span>
              <div className="text-left">
                <p className="font-bold text-lg">Specialist Lenders</p>
                <p className="text-gray-300 text-sm">Non-conforming & niche products</p>
              </div>
            </div>
            <div className="text-[#22c55e] text-3xl font-bold hidden sm:block">+</div>
            <div className="flex items-center gap-3">
              <span className="text-3xl">💳</span>
              <div className="text-left">
                <p className="font-bold text-lg">Credit Unions & Mutuals</p>
                <p className="text-gray-300 text-sm">Often the lowest rates available</p>
              </div>
            </div>
          </div>
          <p className="mt-6 text-gray-300 text-sm max-w-xl mx-auto">
            We hold a comprehensive lender panel and are not owned by any bank, ensuring
            our recommendations are always in <span className="text-white font-semibold">your best interest.</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
