"use client";

import { motion } from "framer-motion";
import {
  Smartphone,
  MapPin,
  MessageCircle,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

const steps = [
  {
    icon: <Smartphone className="w-8 h-8" />,
    number: "01",
    title: "Post Your Need",
    description:
      "Open Onli-Cash and post: \"I need ₹5000 cash\" or \"I have ₹5000 cash, need UPI money.\"",
    color: "from-green-400 to-emerald-500",
  },
  {
    icon: <MapPin className="w-8 h-8" />,
    number: "02",
    title: "Get Matched Nearby",
    description:
      "Our algorithm instantly matches you with someone within 500m radius who has the opposite need.",
    color: "from-blue-400 to-indigo-500",
  },
  {
    icon: <MessageCircle className="w-8 h-8" />,
    number: "03",
    title: "Chat & Meet Safely",
    description:
      "Chat or call in-app (no phone numbers shared). Meet at a pre-approved Safe Exchange Zone with CCTV.",
    color: "from-purple-400 to-pink-500",
  },
  {
    icon: <CheckCircle2 className="w-8 h-8" />,
    number: "04",
    title: "Escrow Releases",
    description:
      "Digital payment is held in escrow. Once both confirm the exchange is complete, money is released instantly.",
    color: "from-amber-400 to-orange-500",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-green-400 text-sm font-semibold tracking-wider uppercase">
            Simple Process
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-4">
            How <span className="text-gradient">Onli-Cash</span> Works
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Four simple steps to exchange cash for digital money — or vice versa.
            No mediator. Just two people and a smart escrow.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connection line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-green-500/20 via-blue-500/20 to-purple-500/20 -translate-y-1/2" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="relative group"
              >
                <div className="bg-[#111D33] border border-white/5 rounded-2xl p-8 hover:border-green-500/30 transition-all duration-300 h-full">
                  {/* Step number */}
                  <div
                    className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${step.color} text-white font-bold text-sm mb-6`}
                  >
                    {step.number}
                  </div>

                  {/* Icon */}
                  <div className="text-green-400 mb-4">{step.icon}</div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-white mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed text-sm">
                    {step.description}
                  </p>

                  {/* Arrow (desktop) */}
                  {i < 3 && (
                    <div className="hidden lg:block absolute top-1/2 -right-4 -translate-y-1/2 text-green-500/30">
                      <ArrowRight className="w-6 h-6" />
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
