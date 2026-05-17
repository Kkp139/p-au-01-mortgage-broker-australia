"use client";

import { motion } from "framer-motion";

const reviews = [
  {
    name: "Sarah & Tom W.",
    loanType: "First Home Buyer",
    rating: 5,
    date: "March 2025",
    text: "James was absolutely incredible throughout our first home journey. He found us a rate of 5.91% when our bank had quoted us 6.45%. That&apos;s saving us $380/month! He explained everything in plain English and was available on weekends too. Cannot recommend ClearPath highly enough.",
    saving: "$380/month saved",
    location: "Footscray, VIC",
  },
  {
    name: "Michael K.",
    loanType: "Refinancing",
    rating: 5,
    date: "January 2025",
    text: "Had been with my bank for 8 years and assumed I was getting a good rate. James showed me I was paying 6.8% when the market had moved to 5.95%. He refinanced us in 3 weeks and we now save $512 a month. I wish I&apos;d called him years earlier.",
    saving: "$512/month saved",
    location: "Richmond, VIC",
  },
  {
    name: "Priya M.",
    loanType: "Investment Property",
    rating: 5,
    date: "February 2025",
    text: "Purchased my second investment property with James&apos;s help. He structured the loans across both properties perfectly for tax purposes and got me an interest-only loan at a great rate. Very professional, very knowledgeable. Will be back for property #3!",
    saving: "Portfolio optimised",
    location: "South Yarra, VIC",
  },
  {
    name: "David & Lisa R.",
    loanType: "First Home Buyer",
    rating: 5,
    date: "April 2025",
    text: "We thought we couldn&apos;t afford to buy with only 8% deposit. James found us the First Home Guarantee which meant no LMI — saving us $22,000! He also helped us apply for the First Home Super Saver Scheme. Pre-approval in just 36 hours. Amazing service.",
    saving: "$22,000 LMI saved",
    location: "Werribee, VIC",
  },
  {
    name: "Chen F.",
    loanType: "Refinancing",
    rating: 5,
    date: "March 2025",
    text: "The process was so much simpler than I expected. James handled everything — all I had to do was sign the documents. He secured a rate 0.7% lower than my existing lender&apos;s &apos;loyalty rate&apos;. The savings more than covered any switching costs in the first year.",
    saving: "0.7% rate reduction",
    location: "Brunswick, VIC",
  },
  {
    name: "Angela T.",
    loanType: "First Home Buyer",
    rating: 5,
    date: "May 2025",
    text: "As a single buyer I was very nervous about whether I could get a loan. James was so patient and encouraging. He found a lender who accepted my casual income and got me approved. I moved into my first home last month and I still can&apos;t believe it. James made this possible.",
    saving: "Dream home achieved",
    location: "Maribyrnong, VIC",
  },
];

const loanTypeColors: Record<string, string> = {
  "First Home Buyer": "bg-green-100 text-green-800",
  Refinancing: "bg-blue-100 text-blue-800",
  "Investment Property": "bg-purple-100 text-purple-800",
};

export default function Reviews() {
  return (
    <section id="reviews" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-4"
        >
          <span className="text-[#22c55e] font-semibold text-sm uppercase tracking-widest">
            Client Reviews
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1e3a5f] mt-2 mb-4">
            What Our Clients Are Saying
          </h2>
        </motion.div>

        {/* Overall rating banner */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
        >
          <div className="flex items-center gap-2">
            <div className="text-4xl font-extrabold text-[#1e3a5f]">4.9</div>
            <div>
              <div className="text-[#f97316] text-xl">★★★★★</div>
              <div className="text-gray-500 text-sm">out of 5 stars</div>
            </div>
          </div>
          <div className="w-px h-10 bg-gray-200 hidden sm:block" />
          <div className="text-center sm:text-left">
            <div className="font-bold text-[#1e3a5f] text-lg">800+ Clients</div>
            <div className="text-gray-500 text-sm">Melbourne & surrounds</div>
          </div>
          <div className="w-px h-10 bg-gray-200 hidden sm:block" />
          <div className="text-center sm:text-left">
            <div className="font-bold text-[#1e3a5f] text-lg">Google Verified</div>
            <div className="text-gray-500 text-sm">All reviews are genuine</div>
          </div>
        </motion.div>

        {/* Reviews grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {reviews.map((review, i) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-[#f8fafc] border border-gray-100 rounded-2xl p-6 flex flex-col hover:shadow-md transition-shadow duration-300"
            >
              {/* Stars */}
              <div className="flex items-center gap-1 mb-3">
                {Array.from({ length: review.rating }).map((_, j) => (
                  <span key={j} className="text-[#f97316] text-sm">★</span>
                ))}
              </div>

              {/* Text */}
              <p
                className="text-gray-600 text-sm leading-relaxed flex-1 mb-4 italic"
                dangerouslySetInnerHTML={{ __html: `"${review.text}"` }}
              />

              {/* Saving highlight */}
              <div className="bg-[#22c55e]/10 border border-[#22c55e]/30 rounded-lg px-3 py-1.5 mb-4 inline-flex items-center gap-1.5">
                <span className="text-[#22c55e]">💰</span>
                <span className="text-[#16a34a] text-xs font-bold">{review.saving}</span>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[#1e3a5f] font-bold text-sm">{review.name}</p>
                  <p className="text-gray-500 text-xs">{review.location} · {review.date}</p>
                </div>
                <span
                  className={`text-xs font-semibold px-2 py-1 rounded-full ${loanTypeColors[review.loanType] || "bg-gray-100 text-gray-700"}`}
                >
                  {review.loanType}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <p className="text-gray-600 mb-6">
            Join 800+ Melburnians who found their best home loan through ClearPath.
          </p>
          <a
            href="#contact"
            className="inline-block bg-[#f97316] hover:bg-orange-500 text-white font-bold px-8 py-4 rounded-xl text-lg transition-all duration-200 shadow-lg hover:-translate-y-0.5"
          >
            Start Your Free Assessment
          </a>
        </motion.div>
      </div>
    </section>
  );
}
