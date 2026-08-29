"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Zap,
  MapPin,
  Shield,
  MessageCircle,
  Lock,
  ArrowRight,
  Banknote,
  CheckCircle2,
  Clock,
  Smartphone,
} from "lucide-react";

const screens = [
  {
    id: "dashboard",
    label: "Dashboard",
    content: (
      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-white/60 text-xs">Good morning</p>
            <p className="text-white font-bold text-sm">Rahul 👋</p>
          </div>
          <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
            <span className="text-xs">RS</span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 mb-3">
          <div className="bg-white/5 rounded-lg p-2 text-center">
            <p className="text-green-400 font-bold text-lg">₹5K</p>
            <p className="text-white/40 text-[10px]">Need Cash</p>
          </div>
          <div className="bg-white/5 rounded-lg p-2 text-center">
            <p className="text-blue-400 font-bold text-lg">3</p>
            <p className="text-white/40 text-[10px]">Matches</p>
          </div>
        </div>
        <div className="space-y-2">
          <div className="bg-white/5 rounded-lg p-2.5 flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-purple-500/20" />
            <div className="flex-1">
              <p className="text-white text-xs font-medium">Priya Patel</p>
              <p className="text-white/40 text-[10px]">Has cash • ₹3,000</p>
            </div>
            <MapPin className="w-3 h-3 text-green-400" />
            <span className="text-green-400 text-[10px]">387m</span>
          </div>
          <div className="bg-white/5 rounded-lg p-2.5 flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-amber-500/20" />
            <div className="flex-1">
              <p className="text-white text-xs font-medium">Amit Kumar</p>
              <p className="text-white/40 text-[10px]">Has digital • ₹10K</p>
            </div>
            <MapPin className="w-3 h-3 text-green-400" />
            <span className="text-green-400 text-[10px]">420m</span>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "match",
    label: "Match Found",
    content: (
      <div className="p-4">
        <div className="text-center mb-4">
          <div className="w-14 h-14 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-2">
            <CheckCircle2 className="w-7 h-7 text-green-400" />
          </div>
          <p className="text-white font-bold text-sm">Match Found!</p>
          <p className="text-white/50 text-[10px]">387m away • 4.9★</p>
        </div>
        <div className="bg-white/5 rounded-xl p-3 mb-3">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-9 h-9 rounded-full bg-purple-500/30 flex items-center justify-center">
              <span className="text-xs">PP</span>
            </div>
            <div>
              <p className="text-white text-xs font-medium">Priya Patel</p>
              <p className="text-white/40 text-[10px]">45 exchanges • Verified</p>
            </div>
            <Shield className="w-3 h-3 text-green-400 ml-auto" />
          </div>
          <div className="border-t border-white/5 pt-2 mt-2">
            <div className="flex justify-between text-[10px]">
              <span className="text-white/50">Exchange</span>
              <span className="text-green-400 font-bold">₹5,000</span>
            </div>
            <div className="flex justify-between text-[10px] mt-1">
              <span className="text-white/50">Location</span>
              <span className="text-white">SBI Main Branch</span>
            </div>
          </div>
        </div>
        <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-2 text-center">
          <Lock className="w-4 h-4 text-green-400 mx-auto mb-1" />
          <p className="text-green-400 text-[10px] font-medium">Escrow Lock Active</p>
          <p className="text-white/40 text-[9px]">₹5,000 secured in vault</p>
        </div>
      </div>
    ),
  },
  {
    id: "chat",
    label: "Secure Chat",
    content: (
      <div className="p-4">
        <div className="flex items-center gap-2 mb-3 pb-2 border-b border-white/5">
          <div className="w-7 h-7 rounded-full bg-purple-500/20 flex items-center justify-center">
            <span className="text-[10px]">PP</span>
          </div>
          <div className="flex-1">
            <p className="text-white text-xs font-medium">Priya Patel</p>
            <p className="text-green-400 text-[9px]">Online</p>
          </div>
          <Shield className="w-3 h-3 text-green-400" />
        </div>
        <div className="bg-green-500/10 rounded-xl rounded-tl-sm p-2 mb-2 ml-6 max-w-[80%]">
          <p className="text-white text-[10px]">Hi! I have ₹5K cash. Can we meet at SBI? 🏦</p>
          <p className="text-white/30 text-[8px] text-right mt-1">11:32 AM ✓✓</p>
        </div>
        <div className="bg-white/5 rounded-xl rounded-tr-sm p-2 mb-2 mr-6 max-w-[80%]">
          <p className="text-white text-[10px]">Perfect! I&apos;ll be there in 5 mins 🏃</p>
          <p className="text-white/30 text-[8px] text-right mt-1">11:33 AM ✓✓</p>
        </div>
        <div className="bg-green-500/10 rounded-xl rounded-tl-sm p-2 mb-2 ml-6 max-w-[80%]">
          <p className="text-white text-[10px]">Great! I&apos;m at the ATM area 📍</p>
          <p className="text-white/30 text-[8px] text-right mt-1">11:38 AM ✓✓</p>
        </div>
        <div className="flex items-center gap-2 mt-3">
          <div className="flex-1 bg-white/5 rounded-full px-3 py-1.5">
            <p className="text-white/30 text-[10px]">Type a message...</p>
          </div>
          <div className="w-7 h-7 rounded-full bg-green-500 flex items-center justify-center">
            <ArrowRight className="w-3 h-3 text-[#0A1628]" />
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "complete",
    label: "Exchange Complete",
    content: (
      <div className="p-4">
        <div className="text-center py-4">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-3"
          >
            <CheckCircle2 className="w-8 h-8 text-green-400" />
          </motion.div>
          <p className="text-white font-bold text-sm mb-1">Exchange Complete!</p>
          <p className="text-green-400 text-2xl font-black mb-3">₹5,000</p>
          <div className="bg-white/5 rounded-xl p-3 text-left space-y-2">
            <div className="flex justify-between text-[10px]">
              <span className="text-white/50">Status</span>
              <span className="text-green-400 font-medium">✓ Released</span>
            </div>
            <div className="flex justify-between text-[10px]">
              <span className="text-white/50">Time</span>
              <span className="text-white">3 min 42 sec</span>
            </div>
            <div className="flex justify-between text-[10px]">
              <span className="text-white/50">Location</span>
              <span className="text-white">SBI Main Branch</span>
            </div>
            <div className="flex justify-between text-[10px]">
              <span className="text-white/50">With</span>
              <span className="text-white">Priya Patel (4.9★)</span>
            </div>
          </div>
          <div className="mt-3 bg-green-500/10 border border-green-500/20 rounded-lg p-2">
            <p className="text-green-400 text-[10px] font-medium">🎉 Rate your experience</p>
            <div className="flex justify-center gap-1 mt-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <span key={s} className="text-amber-400 text-sm">★</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    ),
  },
];

export default function PhoneMockup() {
  const [activeScreen, setActiveScreen] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveScreen((prev) => (prev + 1) % screens.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [isPaused]);

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-green-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-green-400 text-sm font-semibold tracking-wider uppercase">
            Live Preview
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-4">
            See It <span className="text-gradient">In Action</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            From posting a request to completing an exchange — watch the full flow
            come to life in your hands.
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Phone */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Phone frame */}
            <div className="relative w-[280px] md:w-[320px] mx-auto">
              {/* Glow behind phone */}
              <div className="absolute inset-0 bg-gradient-to-b from-green-500/20 to-emerald-500/10 rounded-[3rem] blur-2xl scale-110" />

              {/* Phone body */}
              <div className="relative bg-[#0D1B2A] rounded-[2.5rem] border-2 border-white/10 p-2 shadow-2xl shadow-green-500/10">
                {/* Notch */}
                <div className="flex justify-center mb-2">
                  <div className="w-24 h-5 bg-black rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-green-500/50" />
                  </div>
                </div>

                {/* Status bar */}
                <div className="flex items-center justify-between px-4 mb-2">
                  <span className="text-white/40 text-[9px]">9:41</span>
                  <div className="flex gap-1">
                    <div className="w-3 h-1.5 bg-white/30 rounded-sm" />
                    <div className="w-1.5 h-1.5 bg-white/30 rounded-full" />
                  </div>
                </div>

                {/* App header */}
                <div className="flex items-center gap-2 px-3 mb-2">
                  <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center">
                    <Zap className="w-3 h-3 text-[#0A1628]" strokeWidth={3} />
                  </div>
                  <span className="text-white text-xs font-bold">OnliCash</span>
                </div>

                {/* Screen content */}
                <div className="bg-[#0A1628] rounded-2xl overflow-hidden min-h-[340px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeScreen}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                    >
                      {screens[activeScreen].content}
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Home indicator */}
                <div className="flex justify-center mt-2">
                  <div className="w-20 h-1 bg-white/20 rounded-full" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Screen controls + info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 max-w-lg"
          >
            <div className="space-y-3 mb-8">
              {screens.map((screen, i) => (
                <button
                  key={screen.id}
                  onClick={() => {
                    setActiveScreen(i);
                    setIsPaused(true);
                    setTimeout(() => setIsPaused(false), 5000);
                  }}
                  className={`w-full text-left p-4 rounded-xl border transition-all duration-300 ${
                    activeScreen === i
                      ? "bg-green-500/10 border-green-500/30"
                      : "bg-white/5 border-white/5 hover:border-white/10"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                        activeScreen === i
                          ? "bg-green-500/20"
                          : "bg-white/5"
                      }`}
                    >
                      <Smartphone
                        className={`w-4 h-4 ${
                          activeScreen === i
                            ? "text-green-400"
                            : "text-white/40"
                        }`}
                      />
                    </div>
                    <div>
                      <p
                        className={`text-sm font-semibold ${
                          activeScreen === i ? "text-white" : "text-white/60"
                        }`}
                      >
                        {screen.label}
                      </p>
                      <p className="text-xs text-white/40">
                        {i === 0 && "See your dashboard with nearby matches"}
                        {i === 1 && "Smart matching with escrow protection"}
                        {i === 2 && "Encrypted in-app messaging"}
                        {i === 3 && "Instant escrow release on confirmation"}
                      </p>
                    </div>
                    <div className="ml-auto">
                      <motion.div
                        className={`w-2 h-2 rounded-full ${
                          activeScreen === i
                            ? "bg-green-400"
                            : "bg-white/10"
                        }`}
                        animate={
                          activeScreen === i
                            ? { scale: [1, 1.5, 1] }
                            : {}
                        }
                        transition={{ repeat: Infinity, duration: 2 }}
                      />
                    </div>
                  </div>
                </button>
              ))}
            </div>

            <div className="bg-white/5 border border-white/10 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="w-4 h-4 text-green-400" />
                <span className="text-white text-sm font-semibold">
                  Average exchange time: 3 minutes
                </span>
              </div>
              <p className="text-white/40 text-xs">
                From match to completion. No mediator. No waiting. Just two people,
                one safe zone, and a smart escrow lock.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
