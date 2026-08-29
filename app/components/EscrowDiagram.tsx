"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Lock,
  Unlock,
  Banknote,
  Smartphone,
  Shield,
} from "lucide-react";

export default function EscrowDiagram() {
  return (
    <section id="escrow" className="py-24 relative">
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
            Trust Mechanism
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-4">
            The <span className="text-gradient">Escrow</span> System
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Neither party can cheat. The digital money is locked in a smart vault
            until both sides confirm the physical cash has been exchanged.
          </p>
        </motion.div>

        {/* Visual Flow */}
        <div className="bg-[#111D33] border border-white/5 rounded-3xl p-8 md:p-12">
          {/* Flow Diagram */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
            {/* User A */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-center flex-1"
            >
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center mx-auto mb-4">
                <Smartphone className="w-10 h-10 text-[#0A1628]" />
              </div>
              <h4 className="text-white font-bold text-lg">User A</h4>
              <p className="text-gray-400 text-sm mt-1">
                Has ₹5,000 digital
                <br />
                Needs cash
              </p>
            </motion.div>

            {/* Arrow */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <ArrowRight className="w-8 h-8 text-green-500/50 hidden md:block" />
            </motion.div>

            {/* Escrow Vault */}
            <motion.div
              initial={{ opacity: 0, y: -30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-center flex-1"
            >
              <div className="relative w-24 h-24 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center mx-auto mb-4">
                <Lock className="w-12 h-12 text-[#0A1628]" />
                <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
                  <Shield className="w-4 h-4 text-[#0A1628]" />
                </div>
              </div>
              <h4 className="text-white font-bold text-lg">Escrow Vault</h4>
              <p className="text-gray-400 text-sm mt-1">
                ₹5,000 locked
                <br />
                Until both confirm
              </p>
            </motion.div>

            {/* Arrow */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <ArrowRight className="w-8 h-8 text-green-500/50 hidden md:block" />
            </motion.div>

            {/* User B */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="text-center flex-1"
            >
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center mx-auto mb-4">
                <Banknote className="w-10 h-10 text-white" />
              </div>
              <h4 className="text-white font-bold text-lg">User B</h4>
              <p className="text-gray-400 text-sm mt-1">
                Has ₹5,000 cash
                <br />
                Needs digital
              </p>
            </motion.div>
          </div>

          {/* Steps Timeline */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              {
                step: "1",
                title: "Digital Payment Sent",
                desc: "User A pays ₹5,000 via UPI → Escrow locks it",
                icon: <Smartphone className="w-5 h-5" />,
              },
              {
                step: "2",
                title: "Safe Zone Meetup",
                desc: "Both meet at CCTV-monitored location",
                icon: <Shield className="w-5 h-5" />,
              },
              {
                step: "3",
                title: "Cash Exchanged",
                desc: "User B hands over physical ₹5,000 cash",
                icon: <Banknote className="w-5 h-5" />,
              },
              {
                step: "4",
                title: "Both Confirm → Done",
                desc: "Escrow releases money to User B instantly",
                icon: <Unlock className="w-5 h-5" />,
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className="bg-[#0A1628] border border-white/5 rounded-xl p-5 text-center"
              >
                <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center text-green-400 mx-auto mb-3">
                  {item.icon}
                </div>
                <div className="text-green-400 text-xs font-bold mb-1">
                  STEP {item.step}
                </div>
                <h5 className="text-white font-semibold text-sm mb-1">
                  {item.title}
                </h5>
                <p className="text-gray-500 text-xs">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Key Point */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-8 bg-green-500/5 border border-green-500/20 rounded-xl p-5 text-center"
          >
            <p className="text-green-400 font-semibold text-sm">
              🔒 <strong>Key Insight:</strong> Neither user sends anything before
              the other is ready. The escrow acts as a trustless smart lock — no
              mediator needed, no trust required.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
