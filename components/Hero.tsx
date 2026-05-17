"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

interface CounterProps {
  end: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
}

function AnimatedCounter({ end, suffix = "", prefix = "", duration = 2 }: CounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const startTime = performance.now();
          const animate = (now: number) => {
            const elapsed = (now - startTime) / 1000;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * end));
            if (progress < 1) requestAnimationFrame(animate);
            else setCount(end);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );
    const el = ref.current;
    if (el) observer.observe(el);
    return () => { if (el) observer.unobserve(el); };
  }, [end, duration]);

  return (
    <span ref={ref}>
      {prefix}{count}{suffix}
    </span>
  );
}

const stats = [
  { label: "Lenders", value: 40, suffix: "+", prefix: "" },
  { label: "Broker Fee", value: 0, suffix: "", prefix: "$" },
  { label: "Yrs Experience", value: 15, suffix: "", prefix: "" },
  { label: "Star Rating", value: 4.9, suffix: "★", prefix: "", isDecimal: true },
];

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-[#1e3a5f] via-[#1a3254] to-[#0f1f35] py-20 lg:py-28 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-[#22c55e]/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-[#f97316]/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Headline + CTAs */}
          <div>
            {/* Pre-approval badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-[#22c55e]/20 border border-[#22c55e]/40 text-[#22c55e] rounded-full px-4 py-1.5 text-sm font-semibold mb-6"
            >
              <span className="w-2 h-2 bg-[#22c55e] rounded-full animate-pulse" />
              Pre-Approval in 48 Hours
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6"
            >
              Find Your Best{" "}
              <span className="text-[#22c55e]">Home Loan Rate.</span>{" "}
              We Do the Work.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-gray-300 text-lg sm:text-xl leading-relaxed mb-8"
            >
              Access 40+ lenders, pay{" "}
              <span className="text-white font-semibold">$0 broker fee</span>, and get
              expert guidance from James Mitchell — your ASIC licensed Melbourne mortgage
              broker. We compare hundreds of home loan products to find your perfect match.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 mb-8"
            >
              <a
                href="#contact"
                className="bg-[#f97316] hover:bg-orange-500 text-white font-bold px-8 py-4 rounded-xl text-lg text-center transition-all duration-200 shadow-lg hover:shadow-orange-500/30 hover:-translate-y-0.5"
              >
                Get Free Assessment
              </a>
              <a
                href="#calculator"
                className="border-2 border-white/40 hover:border-white text-white font-semibold px-8 py-4 rounded-xl text-lg text-center transition-all duration-200 hover:bg-white/10"
              >
                Calculate Your Repayments
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-4 text-sm text-gray-400"
            >
              <span className="flex items-center gap-1.5">
                <span className="text-[#22c55e]">✓</span> ASIC Credit Licence #123456
              </span>
              <span className="flex items-center gap-1.5">
                <span className="text-[#22c55e]">✓</span> MFAA Member
              </span>
              <span className="flex items-center gap-1.5">
                <span className="text-[#22c55e]">✓</span> $0 Broker Fee
              </span>
            </motion.div>
          </div>

          {/* Right: Floating stats card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Floating card */}
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 shadow-2xl w-full max-w-sm">
                <h3 className="text-white font-bold text-lg mb-6 text-center">
                  Why Clients Choose ClearPath
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {stats.map((stat, i) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                      className="bg-white/10 rounded-xl p-4 text-center"
                    >
                      <div className="text-3xl font-extrabold text-[#22c55e]">
                        {stat.isDecimal ? (
                          <span>{stat.prefix}{stat.value}{stat.suffix}</span>
                        ) : (
                          <AnimatedCounter
                            end={stat.value}
                            suffix={stat.suffix}
                            prefix={stat.prefix}
                          />
                        )}
                      </div>
                      <div className="text-gray-300 text-xs mt-1 font-medium">
                        {stat.label}
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* James Mitchell bio */}
                <div className="mt-6 pt-6 border-t border-white/20 flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#22c55e] to-[#16a34a] rounded-full flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                    JM
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">James Mitchell</p>
                    <p className="text-gray-300 text-xs">Senior Mortgage Broker</p>
                    <p className="text-[#22c55e] text-xs">Melbourne, VIC</p>
                  </div>
                </div>
              </div>

              {/* Decorative floating badge */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" as const }}
                className="absolute -top-4 -right-4 bg-[#f97316] text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg"
              >
                🏆 4.9/5 Stars
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
