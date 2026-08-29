"use client";

import { motion } from "framer-motion";
import {
  Lock,
  Fingerprint,
  ShieldCheck,
  Brain,
  MessageCircle,
  SlidersHorizontal,
  Siren,
} from "lucide-react";

const features = [
  {
    icon: <Lock className="w-7 h-7" />,
    title: "Escrow Lock",
    description:
      "Digital money is frozen until BOTH parties confirm the cash exchange. Nobody can cheat.",
    tag: "Anti-Fraud",
  },
  {
    icon: <Fingerprint className="w-7 h-7" />,
    title: "Aadhaar KYC",
    description:
      "Every user verified with government ID. Criminals won't use a platform where they're fully traceable.",
    tag: "Verification",
  },
  {
    icon: <ShieldCheck className="w-7 h-7" />,
    title: "Safe Exchange Zones",
    description:
      "App only allows meeting at CCTV-monitored locations: banks, police stations, stores.",
    tag: "Physical Safety",
  },
  {
    icon: <Brain className="w-7 h-7" />,
    title: "AI Fraud Detection",
    description:
      "Flags suspicious patterns in real-time: repeat users, unusual hours, volume spikes.",
    tag: "Intelligence",
  },
  {
    icon: <MessageCircle className="w-7 h-7" />,
    title: "Private Chat & Call",
    description:
      "In-app encrypted communication. No phone numbers, no real names, messages auto-delete.",
    tag: "Privacy",
  },
  {
    icon: <SlidersHorizontal className="w-7 h-7" />,
    title: "Transaction Limits",
    description:
      "₹10K per trade, ₹25K daily cap. Makes money laundering impossible on the platform.",
    tag: "Compliance",
  },
  {
    icon: <Siren className="w-7 h-7" />,
    title: "SOS Emergency Button",
    description:
      "One-tap alert to emergency contact + nearest police station during any exchange.",
    tag: "Emergency",
  },
];

export default function SafetyFeatures() {
  return (
    <section id="safety" className="py-24 relative">
      {/* Background accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-green-500/30 to-transparent" />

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
            Built for Safety
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-4">
            <span className="text-gradient">7-Layer</span> Protection
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Every concern your teacher raised — we built a feature to solve it.
            Onli-Cash is safer than meeting someone from OLX or Facebook Marketplace.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`group bg-[#111D33] border border-white/5 rounded-2xl p-7 hover:border-green-500/30 transition-all duration-300 card-glow ${
                i === 6 ? "md:col-span-2 lg:col-span-1" : ""
              }`}
            >
              {/* Tag */}
              <span className="inline-block px-3 py-1 bg-green-500/10 text-green-400 text-xs font-semibold rounded-full mb-4">
                {feature.tag}
              </span>

              {/* Icon */}
              <div className="w-14 h-14 rounded-xl bg-green-500/10 flex items-center justify-center text-green-400 mb-5 group-hover:bg-green-500/20 transition-colors">
                {feature.icon}
              </div>

              {/* Content */}
              <h3 className="text-lg font-bold text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
