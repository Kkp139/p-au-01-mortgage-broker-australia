"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-AU", {
    style: "currency",
    currency: "AUD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

function AnimatedNumber({ value, prefix = "" }: { value: number; prefix?: string }) {
  const [displayValue, setDisplayValue] = useState(value);

  useEffect(() => {
    const startValue = displayValue;
    const endValue = value;
    const duration = 600;
    const startTime = performance.now();

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(startValue + (endValue - startValue) * eased));
      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return (
    <span>
      {prefix}
      {formatCurrency(displayValue).replace("A$", "$")}
    </span>
  );
}

export default function Calculator() {
  const [loanBalance, setLoanBalance] = useState(500000);
  const [currentRate, setCurrentRate] = useState(6.5);
  const [newRate, setNewRate] = useState(5.89);
  const [loanTerm, setLoanTerm] = useState(25);

  // Monthly repayment calculation
  function monthlyRepayment(principal: number, annualRate: number, years: number): number {
    const r = annualRate / 100 / 12;
    const n = years * 12;
    if (r === 0) return principal / n;
    return (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  }

  const currentMonthly = monthlyRepayment(loanBalance, currentRate, loanTerm);
  const newMonthly = monthlyRepayment(loanBalance, newRate, loanTerm);
  const monthlySavings = Math.max(0, currentMonthly - newMonthly);
  const annualSavings = monthlySavings * 12;
  const fiveYearSavings = monthlySavings * 60;

  const isPositiveSaving = monthlySavings > 0;

  return (
    <section id="calculator" className="py-20 bg-white">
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
            Refinancing Calculator
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1e3a5f] mt-2 mb-4">
            How Much Could You Save by Refinancing?
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Enter your current loan details below to see your estimated savings when switching
            to a better rate through ClearPath Home Loans.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Left: Inputs */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-[#f8fafc] rounded-2xl p-8 border border-gray-100"
          >
            <h3 className="text-[#1e3a5f] font-bold text-xl mb-6">Your Loan Details</h3>

            {/* Loan Balance */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <label className="text-gray-700 font-medium text-sm">
                  Current Loan Balance
                </label>
                <span className="text-[#1e3a5f] font-bold text-sm">
                  {formatCurrency(loanBalance)}
                </span>
              </div>
              <input
                type="range"
                min={100000}
                max={2000000}
                step={10000}
                value={loanBalance}
                onChange={(e) => setLoanBalance(Number(e.target.value))}
                className="w-full accent-[#1e3a5f] h-2 rounded-full"
              />
              <div className="flex justify-between text-xs text-gray-400 mt-1">
                <span>$100k</span>
                <span>$2M</span>
              </div>
            </div>

            {/* Current Rate */}
            <div className="mb-6">
              <label className="text-gray-700 font-medium text-sm block mb-2">
                Current Interest Rate (% p.a.)
              </label>
              <div className="relative">
                <input
                  type="number"
                  min={1}
                  max={15}
                  step={0.01}
                  value={currentRate}
                  onChange={(e) => setCurrentRate(Number(e.target.value))}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 text-[#1e3a5f] font-semibold focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium">%</span>
              </div>
            </div>

            {/* New Rate */}
            <div className="mb-6">
              <label className="text-gray-700 font-medium text-sm block mb-2">
                New Rate with ClearPath (% p.a.)
              </label>
              <div className="relative">
                <input
                  type="number"
                  min={1}
                  max={15}
                  step={0.01}
                  value={newRate}
                  onChange={(e) => setNewRate(Number(e.target.value))}
                  className="w-full border-2 border-[#22c55e] rounded-xl px-4 py-3 text-[#22c55e] font-semibold focus:outline-none focus:ring-2 focus:ring-[#22c55e]"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[#22c55e] font-medium">%</span>
              </div>
              <p className="text-xs text-gray-500 mt-1">Variable rates from 5.89% p.a. (comparison rate 5.93% p.a.)</p>
            </div>

            {/* Loan Term */}
            <div className="mb-2">
              <div className="flex justify-between items-center mb-2">
                <label className="text-gray-700 font-medium text-sm">
                  Remaining Loan Term
                </label>
                <span className="text-[#1e3a5f] font-bold text-sm">{loanTerm} years</span>
              </div>
              <input
                type="range"
                min={1}
                max={30}
                step={1}
                value={loanTerm}
                onChange={(e) => setLoanTerm(Number(e.target.value))}
                className="w-full accent-[#1e3a5f] h-2 rounded-full"
              />
              <div className="flex justify-between text-xs text-gray-400 mt-1">
                <span>1 yr</span>
                <span>30 yrs</span>
              </div>
            </div>
          </motion.div>

          {/* Right: Results */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="bg-gradient-to-br from-[#1e3a5f] to-[#2a4f7a] rounded-2xl p-8 text-white mb-6">
              <h3 className="font-bold text-xl mb-6">Your Estimated Savings</h3>

              <AnimatePresence mode="wait">
                {isPositiveSaving ? (
                  <motion.div
                    key="positive"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-4"
                  >
                    {/* Monthly */}
                    <div className="bg-white/10 rounded-xl p-5 flex items-center justify-between">
                      <div>
                        <p className="text-gray-300 text-sm">Monthly Savings</p>
                        <p className="text-3xl font-extrabold text-[#22c55e] mt-1">
                          <AnimatedNumber value={Math.round(monthlySavings)} />
                        </p>
                      </div>
                      <div className="text-3xl">📅</div>
                    </div>

                    {/* Annual */}
                    <div className="bg-white/10 rounded-xl p-5 flex items-center justify-between">
                      <div>
                        <p className="text-gray-300 text-sm">Annual Savings</p>
                        <p className="text-3xl font-extrabold text-[#22c55e] mt-1">
                          <AnimatedNumber value={Math.round(annualSavings)} />
                        </p>
                      </div>
                      <div className="text-3xl">📆</div>
                    </div>

                    {/* 5-year */}
                    <div className="bg-[#22c55e]/20 border border-[#22c55e]/40 rounded-xl p-5 flex items-center justify-between">
                      <div>
                        <p className="text-gray-300 text-sm font-semibold">5-Year Total Savings</p>
                        <p className="text-4xl font-extrabold text-[#22c55e] mt-1">
                          <AnimatedNumber value={Math.round(fiveYearSavings)} />
                        </p>
                      </div>
                      <div className="text-4xl">💰</div>
                    </div>

                    {/* Repayment comparison */}
                    <div className="grid grid-cols-2 gap-3 mt-2">
                      <div className="bg-white/10 rounded-xl p-3 text-center">
                        <p className="text-gray-300 text-xs">Current repayment</p>
                        <p className="text-white font-bold">
                          {formatCurrency(Math.round(currentMonthly))}/mo
                        </p>
                      </div>
                      <div className="bg-white/10 rounded-xl p-3 text-center">
                        <p className="text-[#22c55e] text-xs">New repayment</p>
                        <p className="text-[#22c55e] font-bold">
                          {formatCurrency(Math.round(newMonthly))}/mo
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="negative"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="bg-orange-500/20 border border-orange-500/40 rounded-xl p-6 text-center"
                  >
                    <p className="text-orange-300 font-semibold text-lg">
                      Your new rate is higher than your current rate.
                    </p>
                    <p className="text-gray-300 text-sm mt-2">
                      Try lowering the new rate. Our brokers can find you rates from 5.89% p.a.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Disclaimer */}
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 mb-6">
              <p className="text-gray-500 text-xs leading-relaxed">
                <span className="font-semibold">These are estimates only.</span> Actual savings
                will vary based on your specific loan terms, lender fees, refinancing costs,
                and personal circumstances. Comparison rate based on a $150,000 loan over 25 years.
                Not financial advice. Please consult a licensed mortgage broker.
              </p>
            </div>

            {/* CTA */}
            <a
              href="#contact"
              className="block w-full bg-[#f97316] hover:bg-orange-500 text-white font-bold px-6 py-4 rounded-xl text-lg text-center transition-all duration-200 shadow-lg hover:-translate-y-0.5"
            >
              Get Your Exact Rate →
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
