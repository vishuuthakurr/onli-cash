"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Zap,
  Mail,
  User,
  Phone,
  ArrowRight,
  ArrowLeft,
  Shield,
  CheckCircle2,
  Loader2,
  Lock,
} from "lucide-react";
import { registerUser, initDB } from "../../lib/store";

export default function RegisterPage() {
  const router = useRouter();
  const [step, setStep] = useState<"details" | "success">("details");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    initDB();

    setTimeout(() => {
      try {
        registerUser(name, email, phone);
        setStep("success");
        setTimeout(() => router.push("/app/dashboard"), 2000);
      } catch (err) {
        setError("Email already registered. Try logging in instead.");
        setLoading(false);
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#0A1628] flex">
      {/* Left Side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden items-center justify-center">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-green-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-lg px-12">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3 mb-12"
          >
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center shadow-lg shadow-green-500/25">
              <Zap className="w-7 h-7 text-[#0A1628]" strokeWidth={3} />
            </div>
            <span className="text-3xl font-black text-white">
              Onli<span className="text-gradient">Cash</span>
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl font-black text-white mb-4 leading-tight"
          >
            Start exchanging
            <br />
            <span className="text-gradient">in under 2 minutes</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="text-gray-400 text-lg mb-10"
          >
            KYC-verified users. Escrow-protected exchanges. Zero platform fees.
          </motion.p>

          <div className="space-y-4">
            {[
              { icon: <CheckCircle2 className="w-5 h-5" />, text: "Instant matching within 500m radius" },
              { icon: <Lock className="w-5 h-5" />, text: "Escrow lock — nobody can cheat" },
              { icon: <Shield className="w-5 h-5" />, text: "CCTV-monitored Safe Exchange Zones" },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="flex items-center gap-3"
              >
                <div className="text-green-400">{item.icon}</div>
                <span className="text-white/70 text-sm">{item.text}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-12">
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full max-w-md"
        >
          {/* Mobile logo */}
          <div className="text-center mb-8 lg:hidden">
            <Link href="/" className="inline-flex items-center gap-2">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center">
                <Zap className="w-6 h-6 text-[#0A1628]" strokeWidth={3} />
              </div>
              <span className="text-2xl font-bold text-white">
                Onli<span className="text-gradient">Cash</span>
              </span>
            </Link>
          </div>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-gray-500 text-sm hover:text-white transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" /> Back to home
          </Link>

          {step === "details" ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <h1 className="text-3xl font-black text-white mb-2">
                Create your account
              </h1>
              <p className="text-gray-400 text-sm mb-8">
                Fill in your details to get started
              </p>

              <form onSubmit={handleRegister} className="space-y-4">
                <div>
                  <label className="text-gray-400 text-sm mb-1.5 block">Full name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Rahul Sharma"
                      className="w-full bg-[#0D1B2A] border border-white/10 rounded-xl pl-12 pr-4 py-3.5 text-white placeholder-gray-600 focus:border-green-500/50 focus:ring-1 focus:ring-green-500/20 focus:outline-none transition-all text-sm"
                      required
                      autoFocus
                    />
                  </div>
                </div>

                <div>
                  <label className="text-gray-400 text-sm mb-1.5 block">Email address</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full bg-[#0D1B2A] border border-white/10 rounded-xl pl-12 pr-4 py-3.5 text-white placeholder-gray-600 focus:border-green-500/50 focus:ring-1 focus:ring-green-500/20 focus:outline-none transition-all text-sm"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="text-gray-400 text-sm mb-1.5 block">Phone number</label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full bg-[#0D1B2A] border border-white/10 rounded-xl pl-12 pr-4 py-3.5 text-white placeholder-gray-600 focus:border-green-500/50 focus:ring-1 focus:ring-green-500/20 focus:outline-none transition-all text-sm"
                      required
                    />
                  </div>
                </div>

                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-red-500/10 border border-red-500/20 rounded-lg p-3 text-red-400 text-sm"
                  >
                    ⚠️ {error}
                  </motion.div>
                )}

                <button
                  type="submit"
                  disabled={loading || !name || !email || !phone}
                  className="w-full bg-gradient-to-r from-green-400 to-emerald-500 text-[#0A1628] font-bold py-3.5 rounded-xl hover:shadow-lg hover:shadow-green-500/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-sm"
                >
                  {loading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <>
                      Create Account
                      <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </button>
              </form>

              <p className="text-center text-gray-500 text-sm mt-6">
                Already have an account?{" "}
                <Link href="/app" className="text-green-400 hover:underline font-medium">
                  Sign in
                </Link>
              </p>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6"
              >
                <CheckCircle2 className="w-10 h-10 text-green-400" />
              </motion.div>
              <h2 className="text-2xl font-bold text-white mb-2">Account Created! 🎉</h2>
              <p className="text-gray-400 text-sm mb-4">Welcome to Onli-Cash, {name}</p>
              <p className="text-gray-600 text-xs">Redirecting to dashboard...</p>
              <Loader2 className="w-5 h-5 text-green-400 animate-spin mx-auto mt-4" />
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
