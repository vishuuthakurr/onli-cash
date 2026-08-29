"use client";

import { motion } from "framer-motion";
import {
  ArrowDown,
  Banknote,
  Smartphone,
  Shield,
  Users,
  MapPin,
} from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-green-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-green-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 text-center">
        {/* Floating particles */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-green-400/30 rounded-full"
            style={{
              left: `${15 + i * 15}%`,
              top: `${20 + (i % 3) * 25}%`,
            }}
            animate={{
              y: [-20, 20, -20],
              opacity: [0.2, 0.6, 0.2],
            }}
            transition={{
              repeat: Infinity,
              duration: 3 + i * 0.5,
              delay: i * 0.3,
            }}
          />
        ))}
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, type: "spring" }}
          className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/10 border border-green-500/20 rounded-full text-green-400 text-sm mb-8"
        >
          <Shield className="w-4 h-4" />
          Escrow-Protected • KYC Verified • 100% Legal
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl font-black leading-tight mb-6"
        >
          Need <span className="text-gradient">Cash?</span>
          <br />
          Have <span className="text-gradient">Digital?</span>
          <br />
          <span className="text-white/60 text-4xl md:text-5xl lg:text-6xl">
            Connect Instantly.
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Onli-Cash connects two nearby people who want to swap{" "}
          <span className="text-white font-medium">cash ↔ digital money</span>{" "}
          — safely, anonymously, and without any mediator. Escrow-protected.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
        >
          <a
            href="/app"
            className="px-8 py-4 bg-gradient-to-r from-green-400 to-emerald-500 text-[#0A1628] font-bold text-lg rounded-full hover:shadow-xl hover:shadow-green-500/25 transition-all hover:scale-105"
          >
            Get Early Access
          </a>
          <a
            href="#how-it-works"
            className="px-8 py-4 border border-white/20 text-white font-semibold text-lg rounded-full hover:bg-white/5 transition-all"
          >
            See How It Works
          </a>
        </motion.div>

        {/* Live Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-wrap justify-center gap-8 md:gap-16"
        >
          {[
            {
              icon: <Users className="w-5 h-5" />,
              value: "2,847",
              label: "Beta Users",
            },
            {
              icon: <Banknote className="w-5 h-5" />,
              value: "₹12.4L",
              label: "Exchanged Today",
            },
            {
              icon: <MapPin className="w-5 h-5" />,
              value: "340+",
              label: "Safe Zones",
            },
            {
              icon: <Smartphone className="w-5 h-5" />,
              value: "100%",
              label: "Fraud-Free",
            },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="flex items-center justify-center gap-2 text-green-400 mb-1">
                {stat.icon}
                <span className="text-2xl md:text-3xl font-bold text-white">
                  {stat.value}
                </span>
              </div>
              <span className="text-sm text-gray-500">{stat.label}</span>
            </div>
          ))}
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <ArrowDown className="w-6 h-6 text-gray-500" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
