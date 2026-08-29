"use client";

import { motion } from "framer-motion";
import { Check, X, Minus } from "lucide-react";

const features = [
  { label: "Works when banks are closed", atm: "no", p2p: "no", onli: "yes" },
  { label: "Escrow fraud protection", atm: "na", p2p: "no", onli: "yes" },
  { label: "KYC-verified users", atm: "na", p2p: "no", onli: "yes" },
  { label: "Safe Exchange Zones (CCTV)", atm: "na", p2p: "no", onli: "yes" },
  { label: "Anonymous communication", atm: "na", p2p: "no", onli: "yes" },
  { label: "No middleman / mediator", atm: "yes", p2p: "no", onli: "yes" },
  { label: "Nearby matching (500m radius)", atm: "na", p2p: "no", onli: "yes" },
  { label: "AI fraud detection", atm: "no", p2p: "no", onli: "yes" },
  { label: "Insurance fund for losses", atm: "no", p2p: "no", onli: "yes" },
  { label: "SOS emergency button", atm: "no", p2p: "no", onli: "yes" },
  { label: "Digital trail for police", atm: "yes", p2p: "no", onli: "yes" },
  { label: "Transaction limits (anti-laundering)", atm: "yes", p2p: "no", onli: "yes" },
];

function StatusIcon({ status }: { status: string }) {
  if (status === "yes")
    return (
      <div className="w-7 h-7 rounded-full bg-green-500/20 flex items-center justify-center">
        <Check className="w-4 h-4 text-green-400" />
      </div>
    );
  if (status === "no")
    return (
      <div className="w-7 h-7 rounded-full bg-red-500/20 flex items-center justify-center">
        <X className="w-4 h-4 text-red-400" />
      </div>
    );
  return (
    <div className="w-7 h-7 rounded-full bg-gray-500/10 flex items-center justify-center">
      <Minus className="w-4 h-4 text-gray-500" />
    </div>
  );
}

export default function Comparison() {
  return (
    <section id="comparison" className="py-24 relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-green-500/30 to-transparent" />

      <div className="max-w-5xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-green-400 text-sm font-semibold tracking-wider uppercase">
            Why Onli-Cash
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-4">
            Feature <span className="text-gradient">Comparison</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            How Onli-Cash stacks up against ATMs and general P2P payment apps.
          </p>
        </motion.div>

        {/* Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-[#111D33] border border-white/5 rounded-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="grid grid-cols-4 gap-4 p-5 border-b border-white/5">
            <div className="text-gray-500 text-sm font-medium">Feature</div>
            <div className="text-center">
              <span className="text-gray-400 text-sm font-semibold">ATM</span>
            </div>
            <div className="text-center">
              <span className="text-gray-400 text-sm font-semibold">
                P2P Apps
              </span>
              <br />
              <span className="text-gray-600 text-xs">(PhonePe, GPay)</span>
            </div>
            <div className="text-center">
              <span className="text-green-400 text-sm font-bold">
                Onli-Cash
              </span>
            </div>
          </div>

          {/* Rows */}
          {features.map((f, i) => (
            <div
              key={i}
              className={`grid grid-cols-4 gap-4 p-5 ${
                i < features.length - 1 ? "border-b border-white/5" : ""
              } hover:bg-white/[0.02] transition-colors`}
            >
              <div className="text-gray-300 text-sm">{f.label}</div>
              <div className="flex justify-center">
                <StatusIcon status={f.atm} />
              </div>
              <div className="flex justify-center">
                <StatusIcon status={f.p2p} />
              </div>
              <div className="flex justify-center">
                <StatusIcon status={f.onli} />
              </div>
            </div>
          ))}
        </motion.div>

        {/* Bottom Note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-gray-600 text-xs mt-6"
        >
          N/A = Not Applicable (e.g., ATMs don&apos;t have escrow because they
          dispense their own cash)
        </motion.p>
      </div>
    </section>
  );
}
