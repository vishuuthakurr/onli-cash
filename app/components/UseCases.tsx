"use client";

import { motion } from "framer-motion";
import { Heart, ShoppingBag, Plane, Clock, WifiOff, MapPin } from "lucide-react";

const scenarios = [
  {
    icon: <Heart className="w-8 h-8" />,
    title: "Sunday Medical Emergency",
    problem:
      "It's Sunday. Banks are closed. ATMs are empty. You need ₹5,000 cash for an emergency medical bill.",
    solution:
      "Open Onli-Cash → Find someone 300m away with cash who needs UPI money → Meet at the Reliance Fresh store (4 CCTV cameras) → Done in 3 minutes.",
    result: "Medical bill paid. Life saved. No bank needed.",
    gradient: "from-red-400 to-pink-500",
  },
  {
    icon: <ShoppingBag className="w-8 h-8" />,
    title: "Festival Shopping",
    problem:
      "Diwali shopping. Your PhonePe wallet has ₹10,000 but the local shopkeeper only accepts cash.",
    solution:
      "Post on Onli-Cash → Match with nearby user → Meet at the bank ATM area → Exchange complete.",
    result: "Festival shopping done. Shopkeeper happy. No ATM queue.",
    gradient: "from-amber-400 to-orange-500",
  },
  {
    icon: <Plane className="w-8 h-8" />,
    title: "Traveler's Need",
    problem:
      "You're new in town. Your UPI works but the auto-rickshaw driver needs cash.",
    solution:
      "Find a cash-for-digital match nearby → Meet at the police station safe zone → Quick exchange.",
    result: "Got local cash. Reached destination. Total time: 5 minutes.",
    gradient: "from-blue-400 to-indigo-500",
  },
];

export default function UseCases() {
  return (
    <section id="use-cases" className="py-24 relative">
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
            Real Problems, Real Solutions
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-4">
            Why <span className="text-gradient">Onli-Cash</span> Matters
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Banks crash. ATMs run dry. Servers go down. Onli-Cash works when
            nothing else does.
          </p>
        </motion.div>

        {/* Scenarios */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {scenarios.map((scenario, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="bg-[#111D33] border border-white/5 rounded-2xl overflow-hidden hover:border-green-500/30 transition-all duration-300"
            >
              {/* Header */}
              <div className={`bg-gradient-to-r ${scenario.gradient} p-6`}>
                <div className="text-white/90">{scenario.icon}</div>
                <h3 className="text-white font-bold text-xl mt-3">
                  {scenario.title}
                </h3>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                {/* Problem */}
                <div className="flex gap-3">
                  <div className="w-6 h-6 rounded-full bg-red-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-red-400 text-xs font-bold">!</span>
                  </div>
                  <div>
                    <span className="text-red-400 text-xs font-semibold uppercase tracking-wider">
                      Problem
                    </span>
                    <p className="text-gray-300 text-sm mt-1">
                      {scenario.problem}
                    </p>
                  </div>
                </div>

                {/* Solution */}
                <div className="flex gap-3">
                  <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-green-400 text-xs font-bold">✓</span>
                  </div>
                  <div>
                    <span className="text-green-400 text-xs font-semibold uppercase tracking-wider">
                      Onli-Cash Solution
                    </span>
                    <p className="text-gray-300 text-sm mt-1">
                      {scenario.solution}
                    </p>
                  </div>
                </div>

                {/* Result */}
                <div className="bg-green-500/5 border border-green-500/20 rounded-lg p-3">
                  <p className="text-green-400 text-sm font-medium">
                    ✨ {scenario.result}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { icon: <Clock className="w-5 h-5" />, stat: "3 min", label: "Average Exchange Time" },
            { icon: <WifiOff className="w-5 h-5" />, stat: "24/7", label: "Works When Banks Don't" },
            { icon: <MapPin className="w-5 h-5" />, stat: "500m", label: "Max Matching Radius" },
            { icon: <Heart className="w-5 h-5" />, stat: "Zero", label: "Fraud Incidents" },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-[#111D33] border border-white/5 rounded-xl p-5 text-center"
            >
              <div className="text-green-400 flex justify-center mb-2">
                {item.icon}
              </div>
              <div className="text-2xl font-bold text-white">{item.stat}</div>
              <div className="text-xs text-gray-500 mt-1">{item.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
