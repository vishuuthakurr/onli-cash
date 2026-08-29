"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Banknote,
  Smartphone,
  MapPin,
  Shield,
  MessageCircle,
  CheckCircle2,
  Lock,
  AlertTriangle,
  ArrowRight,
  Users,
  Zap,
} from "lucide-react";

const demoSteps = [
  {
    id: 1,
    icon: <Banknote className="w-6 h-6" />,
    title: "I need ₹5,000 cash",
    subtitle: "Rahul posts a request",
    description:
      "Rahul opens Onli-Cash, selects \"Need Cash\", and enters ₹5,000. His request is now visible to nearby users.",
    visual: (
      <div className="bg-[#0D1B2A] rounded-xl p-4 border border-white/5">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">
            <span className="text-sm">RS</span>
          </div>
          <div>
            <p className="text-white text-sm font-medium">Rahul Sharma</p>
            <p className="text-white/40 text-xs">Posted 2 min ago</p>
          </div>
        </div>
        <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-400 text-xs font-medium">Looking for Cash</p>
              <p className="text-white text-xl font-bold">₹5,000</p>
            </div>
            <Smartphone className="w-5 h-5 text-green-400" />
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 2,
    icon: <MapPin className="w-6 h-6" />,
    title: "Priya is 387m away",
    subtitle: "Smart nearby matching",
    description:
      "Priya has ₹5,000 cash and needs UPI money. She appears as a match — rated 4.9★ with 45 successful exchanges. Distance: 387 meters.",
    visual: (
      <div className="bg-[#0D1B2A] rounded-xl p-4 border border-white/5">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center">
            <span className="text-sm">PP</span>
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <p className="text-white text-sm font-medium">Priya Patel</p>
              <Shield className="w-3 h-3 text-green-400" />
            </div>
            <p className="text-white/40 text-xs">4.9★ • 45 exchanges</p>
          </div>
          <div className="text-right">
            <p className="text-green-400 text-sm font-bold">387m</p>
            <p className="text-white/40 text-[10px]">away</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="bg-white/5 rounded-lg p-2 text-center">
            <p className="text-green-400 text-xs font-medium">Has Cash</p>
            <p className="text-white font-bold">₹5,000</p>
          </div>
          <div className="bg-white/5 rounded-lg p-2 text-center">
            <p className="text-blue-400 text-xs font-medium">Needs Digital</p>
            <p className="text-white font-bold">UPI</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 3,
    icon: <Shield className="w-6 h-6" />,
    title: "Meet at SBI Branch",
    subtitle: "Safe Exchange Zone",
    description:
      "Both agree to meet at SBI Main Branch on MG Road — a CCTV-monitored Safe Zone. The app only allows verified locations.",
    visual: (
      <div className="bg-[#0D1B2A] rounded-xl p-4 border border-white/5">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
            <MapPin className="w-5 h-5 text-green-400" />
          </div>
          <div>
            <p className="text-white text-sm font-medium">SBI Main Branch</p>
            <p className="text-white/40 text-xs">123 MG Road, Connaught Place</p>
          </div>
        </div>
        <div className="flex gap-2 mb-2">
          <span className="px-2 py-0.5 bg-blue-500/10 text-blue-400 text-[10px] rounded-full font-medium">BANK</span>
          <span className="px-2 py-0.5 bg-green-500/10 text-green-400 text-[10px] rounded-full font-medium">📹 CCTV</span>
          <span className="px-2 py-0.5 bg-amber-500/10 text-amber-400 text-[10px] rounded-full font-medium">Verified</span>
        </div>
        <div className="bg-white/5 rounded-lg p-2">
          <div className="flex items-center gap-2">
            <Users className="w-3 h-3 text-green-400" />
            <p className="text-white/60 text-[10px]">Both users heading to this location</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 4,
    icon: <Lock className="w-6 h-6" />,
    title: "Escrow locked ₹5,000",
    subtitle: "Neither can cheat",
    description:
      "Rahul sends ₹5,000 digitally — it goes into escrow. The money is frozen until BOTH confirm the physical cash was exchanged. Zero fraud possible.",
    visual: (
      <div className="bg-[#0D1B2A] rounded-xl p-4 border border-white/5">
        <div className="text-center mb-3">
          <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-2">
            <Lock className="w-6 h-6 text-green-400" />
          </div>
          <p className="text-green-400 text-sm font-bold">Escrow Lock Active</p>
        </div>
        <div className="flex items-center justify-between bg-white/5 rounded-lg p-3 mb-2">
          <div className="text-center">
            <p className="text-white/50 text-[10px]">Rahul</p>
            <p className="text-blue-400 text-xs font-bold">₹5,000 paid</p>
          </div>
          <ArrowRight className="w-4 h-4 text-green-400" />
          <div className="text-center bg-green-500/10 px-3 py-1 rounded-lg">
            <p className="text-green-400 text-[10px]">VAULT</p>
            <p className="text-white text-sm font-bold">₹5,000</p>
          </div>
          <ArrowRight className="w-4 h-4 text-green-400" />
          <div className="text-center">
            <p className="text-white/50 text-[10px]">Priya</p>
            <p className="text-amber-400 text-xs font-bold">Pending</p>
          </div>
        </div>
        <div className="bg-amber-500/10 border border-amber-500/20 rounded-lg p-2 flex items-center gap-2">
          <AlertTriangle className="w-3 h-3 text-amber-400 shrink-0" />
          <p className="text-amber-400 text-[10px]">Waiting for physical cash handover confirmation</p>
        </div>
      </div>
    ),
  },
  {
    id: 5,
    icon: <MessageCircle className="w-6 h-6" />,
    title: "Chat & exchange",
    subtitle: "Encrypted & anonymous",
    description:
      "They coordinate via encrypted in-app chat. No phone numbers shared. Messages auto-delete after 24 hours. Meet, exchange cash, done.",
    visual: (
      <div className="bg-[#0D1B2A] rounded-xl p-4 border border-white/5">
        <div className="flex items-center gap-2 mb-3 pb-2 border-b border-white/5">
          <div className="w-6 h-6 rounded-full bg-purple-500/20" />
          <p className="text-white text-xs font-medium">Priya Patel</p>
          <span className="text-green-400 text-[9px] ml-auto">Encrypted 🔒</span>
        </div>
        <div className="space-y-2">
          <div className="bg-white/5 rounded-lg rounded-tl-sm p-2 ml-4 max-w-[75%]">
            <p className="text-white text-[10px]">I&apos;m near the ATM area 📍</p>
          </div>
          <div className="bg-green-500/10 rounded-lg rounded-tr-sm p-2 mr-4 max-w-[75%] ml-auto">
            <p className="text-white text-[10px]">I can see you! Walking over 🏃</p>
          </div>
          <div className="bg-white/5 rounded-lg rounded-tl-sm p-2 ml-4 max-w-[75%]">
            <p className="text-white text-[10px]">Got the cash ₹5,000 ✅</p>
          </div>
          <div className="bg-green-500/10 rounded-lg rounded-tr-sm p-2 mr-4 max-w-[75%] ml-auto">
            <p className="text-white text-[10px]">Confirmed! Escrow released 🎉</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 6,
    icon: <CheckCircle2 className="w-6 h-6" />,
    title: "Done in 3 minutes!",
    subtitle: "Both confirmed → Released",
    description:
      "Rahul got his cash. Priya got her UPI money. Escrow released instantly. Both rate each other. Zero fraud. Zero mediator. 100% safe.",
    visual: (
      <div className="bg-[#0D1B2A] rounded-xl p-4 border border-white/5">
        <div className="text-center mb-3">
          <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-2">
            <CheckCircle2 className="w-6 h-6 text-green-400" />
          </div>
          <p className="text-green-400 text-sm font-bold">Exchange Complete!</p>
        </div>
        <div className="flex items-center justify-between bg-white/5 rounded-lg p-3 mb-2">
          <div className="text-center">
            <p className="text-white text-xs font-medium">Rahul</p>
            <p className="text-green-400 text-[10px]">Got ₹5,000 cash ✓</p>
          </div>
          <Zap className="w-4 h-4 text-green-400" />
          <div className="text-center">
            <p className="text-white text-xs font-medium">Priya</p>
            <p className="text-green-400 text-[10px]">Got ₹5,000 UPI ✓</p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="bg-white/5 rounded-lg p-2">
            <p className="text-green-400 text-sm font-bold">3:42</p>
            <p className="text-white/40 text-[9px]">Duration</p>
          </div>
          <div className="bg-white/5 rounded-lg p-2">
            <p className="text-amber-400 text-sm font-bold">5★</p>
            <p className="text-white/40 text-[9px]">Both Rated</p>
          </div>
          <div className="bg-white/5 rounded-lg p-2">
            <p className="text-blue-400 text-sm font-bold">₹0</p>
            <p className="text-white/40 text-[9px]">Platform Fee</p>
          </div>
        </div>
      </div>
    ),
  },
];

export default function InteractiveDemo() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="demo" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-green-400 text-sm font-semibold tracking-wider uppercase">
            Interactive Demo
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-4">
            Walk Through a <span className="text-gradient">Live Exchange</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Click each step to see exactly how a real cash↔digital exchange works on Onli-Cash.
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          {/* Step selector (left) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/2"
          >
            <div className="space-y-3">
              {demoSteps.map((step, i) => (
                <button
                  key={step.id}
                  onClick={() => setActiveStep(i)}
                  className={`w-full text-left rounded-xl border transition-all duration-300 overflow-hidden ${
                    activeStep === i
                      ? "bg-green-500/10 border-green-500/30"
                      : "bg-white/5 border-white/5 hover:border-white/10"
                  }`}
                >
                  <div className="p-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                          activeStep === i
                            ? "bg-green-500/20 text-green-400"
                            : "bg-white/5 text-white/40"
                        }`}
                      >
                        {step.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-[10px] font-bold ${
                              activeStep === i ? "text-green-400" : "text-white/30"
                            }`}
                          >
                            STEP {step.id}
                          </span>
                        </div>
                        <p
                          className={`text-sm font-semibold ${
                            activeStep === i ? "text-white" : "text-white/60"
                          }`}
                        >
                          {step.title}
                        </p>
                        <p className="text-xs text-white/40">{step.subtitle}</p>
                      </div>
                      <div
                        className={`w-2 h-2 rounded-full shrink-0 ${
                          activeStep === i ? "bg-green-400" : "bg-white/10"
                        }`}
                      />
                    </div>
                  </div>
                  {activeStep === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      transition={{ duration: 0.3 }}
                      className="px-4 pb-4"
                    >
                      <p className="text-white/60 text-sm leading-relaxed ml-13">
                        {step.description}
                      </p>
                    </motion.div>
                  )}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Visual (right) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:w-1/2 flex items-center"
          >
            <div className="w-full sticky top-24">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep}
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -20, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                >
                  {demoSteps[activeStep].visual}
                </motion.div>
              </AnimatePresence>

              {/* Navigation arrows */}
              <div className="flex items-center justify-between mt-6">
                <button
                  onClick={() =>
                    setActiveStep((prev) =>
                      prev > 0 ? prev - 1 : demoSteps.length - 1
                    )
                  }
                  className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white/60 text-sm hover:bg-white/10 transition-colors"
                >
                  ← Previous
                </button>
                <div className="flex gap-1.5">
                  {demoSteps.map((_, i) => (
                    <div
                      key={i}
                      className={`w-1.5 h-1.5 rounded-full transition-all ${
                        i === activeStep
                          ? "bg-green-400 w-6"
                          : "bg-white/20"
                      }`}
                    />
                  ))}
                </div>
                <button
                  onClick={() =>
                    setActiveStep((prev) =>
                      prev < demoSteps.length - 1 ? prev + 1 : 0
                    )
                  }
                  className="px-4 py-2 bg-green-500/10 border border-green-500/20 rounded-lg text-green-400 text-sm hover:bg-green-500/20 transition-colors"
                >
                  Next →
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
