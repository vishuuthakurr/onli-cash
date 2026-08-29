"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, MessageCircle } from "lucide-react";

const faqs = [
  {
    question: "Is Onli-Cash legal in India?",
    answer:
      "Yes. Onli-Cash is a platform that connects two people for voluntary exchange — like OLX or Binance P2P. We are not a bank, not an NBFC, and not a lender. The digital payments go through RBI-regulated UPI channels. Every transaction is KYC-verified and fully traceable. We recommend consulting a fintech lawyer for compliance registration.",
    category: "Legal",
  },
  {
    question: "What about theft — won't thieves watch me exchange money?",
    answer:
      "This is where Onli-Cash beats random cash exchanges. We FORCE all meetings to pre-approved Safe Exchange Zones: bank parking lots, police station areas, stores with CCTV. We only allow exchanges during daylight hours (7 AM–8 PM). You can bring a friend (buddy system), share live location with emergency contacts, and use the one-tap SOS button. Unlike meeting someone from OLX or Facebook Marketplace, our system is designed for safety.",
    category: "Safety",
  },
  {
    question: "How do you prevent fraud — what if one person doesn't give cash?",
    answer:
      "Our escrow system makes fraud impossible. Here's how: When User A sends ₹5,000 digitally, the money is LOCKED in an escrow vault — not sent to User B yet. They meet. Cash is exchanged. BOTH parties confirm. Only then does the escrow release the money. If someone tries to cheat, the escrow protects the honest party. No other platform offers this for cash exchanges.",
    category: "Anti-Fraud",
  },
  {
    question: "Won't criminals use this for money laundering?",
    answer:
      "Every user must verify Aadhaar (government ID) + selfie + UPI-linked bank account. Transaction limits are strict: ₹10K per trade, ₹25K daily, ₹1L monthly. AI fraud detection flags repeat patterns, unusual hours, and volume spikes. Criminals want anonymity — Onli-Cash provides the opposite: a complete digital trail that police can trace in 5 minutes. Hawala operators won't use a platform where their government ID is logged.",
    category: "Anti-Crime",
  },
  {
    question: "Who is responsible if something goes wrong?",
    answer:
      "Every transaction has a unique ID (like a FIR number). Both parties digitally sign before exchange. Our 24-hour support team handles disputes. A small insurance fund (₹5–10 per transaction) covers fraud losses up to ₹10,000. We provide exportable transaction logs as PDF for police FIR filing. The complete digital trail — Aadhaar, UPI, GPS, timestamps — makes accountability clear.",
    category: "Liability",
  },
  {
    question: "How is this different from just meeting someone from OLX or Facebook?",
    answer:
      "OLX/Facebook: No KYC, no escrow, no safe zones, no insurance, no transaction limits, no SOS button. You're meeting a stranger with zero protection. Onli-Cash: Aadhaar-verified users, escrow-locked funds, CCTV-only meeting points, AI fraud detection, encrypted chat (no phone numbers shared), transaction limits, insurance fund, and SOS emergency button. We're what those platforms SHOULD be.",
    category: "Differentiation",
  },
  {
    question: "My teacher said this won't work in India. What's your answer?",
    answer:
      "Banks crash. ATMs run dry. Bank servers go down (happened in 2024). Banks close on Sundays and Saturdays. ATMs in rural areas are often empty. In these moments, people NEED cash. Onli-Cash fills a real gap. We're not replacing banks — we're the safety net when banks fail. Similar to how Uber filled the gap when taxis were unreliable, Onli-Cash fills the gap when banking infrastructure fails.",
    category: "Feasibility",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-green-500/30 to-transparent" />

      <div className="max-w-4xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-green-400 text-sm font-semibold tracking-wider uppercase">
            Answering Every Concern
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-4">
            Teacher & Inspector <span className="text-gradient">FAQ</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Every objection has been thought through. Here are honest,
            detailed answers to the toughest questions.
          </p>
        </motion.div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full bg-[#111D33] border border-white/5 rounded-xl p-5 text-left hover:border-green-500/30 transition-all duration-300"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <span className="text-xs font-semibold text-green-400 uppercase tracking-wider">
                      {faq.category}
                    </span>
                    <h3 className="text-white font-semibold text-base mt-1">
                      {faq.question}
                    </h3>
                  </div>
                  <motion.div
                    animate={{ rotate: openIndex === i ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="text-green-400 mt-1 flex-shrink-0"
                  >
                    <ChevronDown className="w-5 h-5" />
                  </motion.div>
                </div>

                <AnimatePresence>
                  {openIndex === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="text-gray-400 text-sm leading-relaxed mt-4 pt-4 border-t border-white/5">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-gray-500 text-sm mb-4">
            Still have questions? We&apos;re happy to discuss.
          </p>
          <a
            href="#cta"
            className="inline-flex items-center gap-2 px-6 py-3 bg-green-500/10 border border-green-500/20 text-green-400 rounded-full hover:bg-green-500/20 transition-all"
          >
            <MessageCircle className="w-4 h-4" />
            Ask Us Anything
          </a>
        </motion.div>
      </div>
    </section>
  );
}
