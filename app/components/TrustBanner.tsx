"use client";

import { motion } from "framer-motion";
import { Shield, Star, Award, CheckCircle2, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Rahul Sharma",
    role: "Beta Tester • Delhi",
    rating: 5,
    text: "Bank servers were down on Sunday. Got ₹5,000 cash in 3 minutes through Onli-Cash. The escrow system gave me total peace of mind.",
    avatar: "RS",
    color: "from-blue-500 to-indigo-500",
  },
  {
    name: "Priya Patel",
    role: "Power User • 45 exchanges",
    rating: 5,
    text: "I always have extra cash and need digital money for UPI payments. Onli-Cash matched me with someone 387m away. Done in under 4 minutes.",
    avatar: "PP",
    color: "from-purple-500 to-pink-500",
  },
  {
    name: "Amit Kumar",
    role: "Small Business Owner • Gurgaon",
    rating: 5,
    text: "My shop needs cash for daily operations but customers pay via UPI. Onli-Cash solves this perfectly. No mediator, no fees.",
    avatar: "AK",
    color: "from-amber-500 to-orange-500",
  },
];

const securityBadges = [
  {
    icon: <Shield className="w-5 h-5" />,
    title: "RBI Compliant",
    description: "All transactions through regulated UPI channels",
  },
  {
    icon: <CheckCircle2 className="w-5 h-5" />,
    title: "Aadhaar KYC",
    description: "100% identity verified user base",
  },
  {
    icon: <Award className="w-5 h-5" />,
    title: "Insurance Fund",
    description: "Covered up to ₹10,000 per incident",
  },
];

export default function TrustBanner() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 right-0 w-96 h-96 bg-green-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 left-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-green-400 text-sm font-semibold tracking-wider uppercase">
            Trusted & Verified
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-4">
            What Our <span className="text-gradient">Users Say</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Real stories from beta testers who use Onli-Cash every day.
          </p>
        </motion.div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              whileHover={{ y: -4 }}
              className="bg-white/5 border border-white/5 rounded-2xl p-6 hover:border-green-500/20 transition-all duration-300 relative"
            >
              <Quote className="absolute top-4 right-4 w-8 h-8 text-green-500/10" />

              <div className="flex items-center gap-1 mb-4">
                {[...Array(t.rating)].map((_, s) => (
                  <Star
                    key={s}
                    className="w-4 h-4 text-amber-400 fill-amber-400"
                  />
                ))}
              </div>

              <p className="text-white/80 text-sm leading-relaxed mb-6">
                &ldquo;{t.text}&rdquo;
              </p>

              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white text-xs font-bold`}
                >
                  {t.avatar}
                </div>
                <div>
                  <p className="text-white text-sm font-medium">{t.name}</p>
                  <p className="text-white/40 text-xs">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Security badges */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-[#111D33] to-[#0A1628] border border-green-500/10 rounded-2xl p-8"
        >
          <h3 className="text-center text-white text-lg font-bold mb-6">
            Security & Compliance
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {securityBadges.map((badge, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center text-green-400 shrink-0">
                  {badge.icon}
                </div>
                <div>
                  <p className="text-white text-sm font-medium">{badge.title}</p>
                  <p className="text-white/40 text-xs">{badge.description}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
