"use client";

import { motion } from "framer-motion";

const steps = [
  {
    step: "01",
    title: "Check Your Borrowing Power",
    description:
      "We assess your income, expenses, and existing debts to calculate exactly how much you can borrow. No guesswork — real numbers from real lenders.",
    icon: "💰",
    tips: ["Income verification", "Expense assessment", "Serviceability calculation"],
  },
  {
    step: "02",
    title: "Get Pre-Approval",
    description:
      "A pre-approval gives you confidence to make offers. We submit to your best-matched lender and typically secure pre-approval within 48 hours.",
    icon: "✅",
    tips: ["48-hour turnaround", "Conditional approval letter", "Valid for 90 days"],
  },
  {
    step: "03",
    title: "Find Your Property",
    description:
      "Shop with confidence knowing your budget. We support you through property searches, building & pest inspections, and making offers with your agent.",
    icon: "🏠",
    tips: ["Know your max bid", "Cooling-off period advice", "Auction strategy"],
  },
  {
    step: "04",
    title: "Settlement & Move In",
    description:
      "We coordinate with your conveyancer and lender to ensure a smooth settlement. Then hand over the keys — your new home is yours!",
    icon: "🔑",
    tips: ["Conveyancer coordination", "Final loan drawdown", "Key handover"],
  },
];

const grants = [
  {
    name: "First Home Guarantee",
    description:
      "Buy with just 5% deposit, no Lenders Mortgage Insurance (LMI). Government guarantees up to 15% of your loan.",
    value: "Save up to $30,000 in LMI",
    icon: "🏛️",
    available: "50,000 places per year",
  },
  {
    name: "First Home Super Saver Scheme",
    description:
      "Withdraw up to $50,000 of voluntary super contributions (taxed at 15% not your marginal rate) for your deposit.",
    value: "Withdraw up to $50,000",
    icon: "💼",
    available: "Available year-round",
  },
  {
    name: "Stamp Duty Concessions",
    description:
      "Victoria offers full or partial stamp duty exemptions for first home buyers. The thresholds and amounts vary by property value.",
    value: "Up to $55,000 saving (VIC)",
    icon: "📋",
    available: "VIC: <$600k full exemption",
  },
];

export default function FirstHomeBuyer() {
  return (
    <section id="first-home-buyer" className="py-20 bg-[#f8fafc]">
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
            First Home Buyers
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1e3a5f] mt-2 mb-4">
            Your Complete First Home Buyer Guide
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            We&apos;ve helped hundreds of first home buyers into their dream homes. Here&apos;s
            exactly how the process works — with James guiding you every step of the way.
          </p>
        </motion.div>

        {/* 4-step process */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {steps.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="relative bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300"
            >
              {/* Step connector line (desktop) */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 -right-3 w-6 h-0.5 bg-[#22c55e]/40 z-10" />
              )}

              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-[#1e3a5f] text-white rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">
                  {step.step}
                </div>
                <span className="text-2xl">{step.icon}</span>
              </div>
              <h3 className="text-[#1e3a5f] font-bold text-lg mb-2">{step.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">{step.description}</p>
              <ul className="space-y-1">
                {step.tips.map((tip) => (
                  <li key={tip} className="text-xs text-gray-500 flex items-center gap-1.5">
                    <span className="text-[#22c55e] font-bold">✓</span> {tip}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Government grants section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h3 className="text-2xl font-extrabold text-[#1e3a5f] text-center mb-8">
            Government Grants & Incentives You May Qualify For
          </h3>
          <div className="grid sm:grid-cols-3 gap-6">
            {grants.map((grant, i) => (
              <motion.div
                key={grant.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-gradient-to-br from-[#1e3a5f] to-[#2a4f7a] text-white rounded-2xl p-6"
              >
                <div className="text-3xl mb-3">{grant.icon}</div>
                <h4 className="font-bold text-lg mb-2">{grant.name}</h4>
                <p className="text-gray-300 text-sm leading-relaxed mb-4">{grant.description}</p>
                <div className="bg-[#22c55e]/20 border border-[#22c55e]/40 rounded-lg px-3 py-2 mb-2">
                  <p className="text-[#22c55e] font-bold text-sm">{grant.value}</p>
                </div>
                <p className="text-gray-400 text-xs">{grant.available}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <p className="text-gray-600 mb-6 text-lg">
            Ready to take the first step? Book a free consultation with James — no obligation, no jargon.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#contact"
              className="bg-[#f97316] hover:bg-orange-500 text-white font-bold px-8 py-4 rounded-xl text-lg transition-all duration-200 shadow-lg hover:-translate-y-0.5"
            >
              Book Free First Home Consultation
            </a>
            <a
              href="tel:1300255378"
              className="border-2 border-[#1e3a5f] text-[#1e3a5f] font-semibold px-8 py-4 rounded-xl text-lg transition-all duration-200 hover:bg-[#1e3a5f] hover:text-white"
            >
              📞 Call 1300 255 378
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
