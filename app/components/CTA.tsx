"use client";

import { motion } from "framer-motion";
import { ArrowRight, Zap } from "lucide-react";

export default function CTA() {
  return (
    <section id="cta" className="py-24 relative">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-[#111D33] to-[#0A1628] border border-green-500/20 rounded-3xl p-12 md:p-16 relative overflow-hidden"
        >
          {/* Background glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-green-500/10 rounded-full blur-3xl" />

          <div className="relative">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center mx-auto mb-6">
              <Zap className="w-8 h-8 text-[#0A1628]" strokeWidth={3} />
            </div>

            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Ready to <span className="text-gradient">Revolutionize</span>{" "}
              Cash Exchange?
            </h2>
            <p className="text-gray-400 text-lg max-w-xl mx-auto mb-8">
              Join our beta program. Be among the first to experience safe,
              anonymous, escrow-protected cash exchanges.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-green-400 to-emerald-500 text-[#0A1628] font-bold text-lg rounded-full hover:shadow-xl hover:shadow-green-500/25 transition-all hover:scale-105"
              >
                Join Beta Program
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-white/20 text-white font-semibold text-lg rounded-full hover:bg-white/5 transition-all"
              >
                Download APK (Coming Soon)
              </a>
            </div>

            <p className="text-gray-600 text-xs mt-6">
              🔒 Your data is encrypted. We never sell your information. KYC
              verification required.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
