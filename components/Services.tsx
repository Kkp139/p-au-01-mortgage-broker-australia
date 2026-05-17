"use client";

import { motion } from "framer-motion";

const services = [
  {
    icon: "🏡",
    title: "First Home Buyer",
    description:
      "Navigating your first home purchase can be overwhelming. We guide you through every step — from borrowing power to settlement — making your dream home a reality.",
    benefit: "Access First Home Guarantee & stamp duty concessions",
    href: "#first-home-buyer",
    color: "from-[#22c55e]/20 to-[#22c55e]/5",
    borderColor: "border-[#22c55e]/30",
    iconBg: "bg-[#22c55e]/20",
  },
  {
    icon: "🔄",
    title: "Refinancing",
    description:
      "Is your current lender still giving you the best deal? We compare your existing loan against 40+ lenders to find real savings — often $200–$500/month.",
    benefit: "Average client saves $312/month by refinancing",
    href: "#calculator",
    color: "from-[#1e3a5f]/20 to-[#1e3a5f]/5",
    borderColor: "border-[#1e3a5f]/30",
    iconBg: "bg-[#1e3a5f]/20",
  },
  {
    icon: "🏢",
    title: "Investment Property",
    description:
      "Grow your property portfolio with expert investment loan structuring. We help you maximise your borrowing capacity and optimise your tax position.",
    benefit: "Interest-only options & offset accounts available",
    href: "#contact",
    color: "from-[#f97316]/10 to-[#f97316]/5",
    borderColor: "border-[#f97316]/30",
    iconBg: "bg-[#f97316]/20",
  },
  {
    icon: "🏗️",
    title: "Commercial Loans",
    description:
      "Whether you're purchasing commercial premises or funding your business expansion, we connect you with specialist commercial lenders for competitive rates.",
    benefit: "Up to 80% LVR on commercial properties",
    href: "#contact",
    color: "from-purple-500/10 to-purple-500/5",
    borderColor: "border-purple-500/30",
    iconBg: "bg-purple-500/20",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

export default function Services() {
  return (
    <section id="services" className="py-20 bg-[#f8fafc]">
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
            Our Services
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1e3a5f] mt-2 mb-4">
            Home Loans for Every Situation
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Whether you&apos;re buying your first home, refinancing, or building a portfolio,
            we have the expertise and lender access to get you the right loan.
          </p>
        </motion.div>

        {/* Cards grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={cardVariants}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className={`bg-gradient-to-br ${service.color} border ${service.borderColor} rounded-2xl p-6 flex flex-col group cursor-pointer bg-white shadow-sm hover:shadow-xl transition-shadow duration-300`}
            >
              <div className={`w-14 h-14 ${service.iconBg} rounded-xl flex items-center justify-center text-2xl mb-5`}>
                {service.icon}
              </div>
              <h3 className="text-[#1e3a5f] font-bold text-xl mb-3">{service.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed flex-1 mb-4">
                {service.description}
              </p>
              <div className="bg-white/80 border border-gray-200 rounded-lg px-3 py-2 text-xs text-[#22c55e] font-semibold mb-4">
                ✓ {service.benefit}
              </div>
              <a
                href={service.href}
                className="text-[#1e3a5f] font-semibold text-sm flex items-center gap-1 group-hover:text-[#f97316] transition-colors duration-200"
              >
                Learn More{" "}
                <span className="group-hover:translate-x-1 transition-transform duration-200 inline-block">
                  →
                </span>
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
