"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const credentials = [
  {
    icon: "🏛️",
    title: "ASIC Credit Licence",
    detail: "#123456",
    description:
      "Fully licensed under Australian Securities and Investments Commission. We are legally obligated to act in your best interests.",
    color: "border-blue-200 bg-blue-50",
  },
  {
    icon: "🏆",
    title: "MFAA Member",
    detail: "Mortgage & Finance",
    description:
      "Member of the Mortgage & Finance Association of Australia — the industry&apos;s peak professional body with strict ethical standards.",
    color: "border-purple-200 bg-purple-50",
  },
  {
    icon: "🏦",
    title: "40+ Lender Panel",
    detail: "Australia-wide",
    description:
      "Access to over 40 lenders including all major banks, specialist lenders, and credit unions. We find the right fit for you.",
    color: "border-green-200 bg-green-50",
  },
  {
    icon: "💸",
    title: "$0 Broker Fee",
    detail: "Always free to you",
    description:
      "Our service is 100% free to borrowers. We are paid a commission by the lender upon settlement — transparent and fair.",
    color: "border-orange-200 bg-orange-50",
  },
  {
    icon: "📊",
    title: "98% Approval Rate",
    detail: "Industry leading",
    description:
      "Our meticulous pre-assessment process means we only submit applications we are confident will be approved. No wasted credit inquiries.",
    color: "border-teal-200 bg-teal-50",
  },
  {
    icon: "⭐",
    title: "15+ Years Experience",
    detail: "Est. 2009",
    description:
      "James Mitchell has been arranging home loans since 2009. That&apos;s 15+ years of lender relationships, market knowledge, and happy clients.",
    color: "border-yellow-200 bg-yellow-50",
  },
];

interface StatCounterProps {
  value: string;
  label: string;
}

function StatCounter({ value, label }: StatCounterProps) {
  const [shown, setShown] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setShown(true); },
      { threshold: 0.5 }
    );
    const el = ref.current;
    if (el) observer.observe(el);
    return () => { if (el) observer.unobserve(el); };
  }, []);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={shown ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.5 }}
      className="text-center"
    >
      <div className="text-4xl sm:text-5xl font-extrabold text-white mb-1">{value}</div>
      <div className="text-gray-300 text-sm font-medium">{label}</div>
    </motion.div>
  );
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};
const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Credentials() {
  return (
    <section id="why-clearpath" className="py-20 bg-[#f8fafc]">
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
            Why Choose Us
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1e3a5f] mt-2 mb-4">
            Why Choose ClearPath Home Loans?
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            We hold ourselves to the highest professional standards. Here&apos;s what sets us
            apart from going directly to a bank.
          </p>
        </motion.div>

        {/* Credentials grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-14"
        >
          {credentials.map((cred) => (
            <motion.div
              key={cred.title}
              variants={cardVariants}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className={`border-2 ${cred.color} rounded-2xl p-6 hover:shadow-md transition-shadow duration-300`}
            >
              <div className="flex items-start gap-4">
                <div className="text-3xl flex-shrink-0">{cred.icon}</div>
                <div>
                  <h3 className="text-[#1e3a5f] font-bold text-lg leading-tight">{cred.title}</h3>
                  <p className="text-[#22c55e] font-semibold text-sm mb-2">{cred.detail}</p>
                  <p
                    className="text-gray-600 text-sm leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: cred.description }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-gradient-to-r from-[#1e3a5f] via-[#2a4f7a] to-[#1e3a5f] rounded-2xl p-10"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <StatCounter value="$450M+" label="Loans Settled" />
            <StatCounter value="800+" label="Happy Clients" />
            <StatCounter value="98%" label="Approval Rate" />
            <StatCounter value="4.9★" label="Google Rating" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
