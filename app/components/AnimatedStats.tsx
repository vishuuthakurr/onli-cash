"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Users,
  Banknote,
  MapPin,
  Clock,
  Shield,
  TrendingUp,
  Star,
  Zap,
} from "lucide-react";

const stats = [
  {
    icon: <Users className="w-6 h-6" />,
    value: 2847,
    suffix: "",
    label: "Beta Users",
    description: "Active in Delhi NCR",
    color: "text-blue-400",
    bg: "bg-blue-500/10",
  },
  {
    icon: <Banknote className="w-6 h-6" />,
    value: 12.4,
    suffix: "L",
    prefix: "₹",
    label: "Exchanged Today",
    description: "Zero fraud incidents",
    color: "text-green-400",
    bg: "bg-green-500/10",
  },
  {
    icon: <MapPin className="w-6 h-6" />,
    value: 340,
    suffix: "+",
    label: "Safe Zones",
    description: "CCTV monitored",
    color: "text-purple-400",
    bg: "bg-purple-500/10",
  },
  {
    icon: <Clock className="w-6 h-6" />,
    value: 3,
    suffix: " min",
    label: "Avg. Exchange Time",
    description: "Match to completion",
    color: "text-amber-400",
    bg: "bg-amber-500/10",
  },
  {
    icon: <Shield className="w-6 h-6" />,
    value: 100,
    suffix: "%",
    label: "Fraud-Free",
    description: "Escrow protected",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
  },
  {
    icon: <TrendingUp className="w-6 h-6" />,
    value: 4.8,
    suffix: "",
    label: "Average Rating",
    description: "User satisfaction",
    color: "text-rose-400",
    bg: "bg-rose-500/10",
  },
  {
    icon: <Star className="w-6 h-6" />,
    value: 892,
    suffix: "",
    label: "5-Star Reviews",
    description: "From beta testers",
    color: "text-yellow-400",
    bg: "bg-yellow-500/10",
  },
  {
    icon: <Zap className="w-6 h-6" />,
    value: 0,
    suffix: "",
    label: "Platform Fee",
    description: "100% free to use",
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
  },
];

function AnimatedCounter({
  target,
  suffix,
  prefix,
}: {
  target: number;
  suffix?: string;
  prefix?: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    const stepTime = duration / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(current);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, target]);

  const displayValue =
    target % 1 !== 0 ? count.toFixed(1) : Math.floor(count).toLocaleString();

  return (
    <span ref={ref}>
      {prefix}
      {displayValue}
      {suffix}
    </span>
  );
}

export default function AnimatedStats() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-green-500/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-green-500/30 to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-green-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-green-400 text-sm font-semibold tracking-wider uppercase">
            By The Numbers
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-4">
            Trusted by <span className="text-gradient">Thousands</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Real numbers from our beta program. Every exchange is escrow-protected,
            KYC-verified, and CCTV-monitored.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="bg-white/5 border border-white/5 rounded-2xl p-5 text-center hover:border-white/10 transition-all duration-300"
            >
              <div
                className={`w-12 h-12 rounded-xl ${stat.bg} flex items-center justify-center mx-auto mb-3 ${stat.color}`}
              >
                {stat.icon}
              </div>
              <p className={`text-2xl md:text-3xl font-black ${stat.color} mb-1`}>
                <AnimatedCounter
                  target={stat.value}
                  suffix={stat.suffix}
                  prefix={stat.prefix}
                />
              </p>
              <p className="text-white text-sm font-medium mb-0.5">{stat.label}</p>
              <p className="text-white/40 text-xs">{stat.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
