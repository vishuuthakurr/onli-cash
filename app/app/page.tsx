"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Zap,
  Mail,
  ArrowRight,
  ArrowLeft,
  Shield,
  Lock,
  Eye,
  EyeOff,
  CheckCircle2,
  Loader2,
  Smartphone,
  MapPin,
  Banknote,
  MessageCircle,
} from "lucide-react";
import { loginUser, initDB } from "../lib/store";

// Demo OTP for testing - always "123456"
const DEMO_OTP = "123456";

const floatingFeatures = [
  { icon: <Banknote className="w-5 h-5" />, text: "Cash ↔ Digital", delay: 0 },
  { icon: <Shield className="w-5 h-5" />, text: "Escrow Protected", delay: 0.5 },
  { icon: <MapPin className="w-5 h-5" />, text: "500m Matching", delay: 1 },
  { icon: <MessageCircle className="w-5 h-5" />, text: "Encrypted Chat", delay: 1.5 },
];

export default function LoginPage() {
  const router = useRouter();
  const [step, setStep] = useState<"email" | "otp">("email");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otpTimer, setOtpTimer] = useState(0);
  const [showDemoOtp, setShowDemoOtp] = useState(false);

  // OTP countdown timer
  useEffect(() => {
    if (otpTimer <= 0) return;
    const timer = setInterval(() => setOtpTimer((t) => t - 1), 1000);
    return () => clearInterval(timer);
  }, [otpTimer]);

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    initDB();

    // Check if user exists
    const user = loginUser(email);
    if (!user) {
      setError("Email not registered. Try: rahul@example.com");
      setLoading(false);
      return;
    }

    // Simulate sending OTP
    setTimeout(() => {
      setOtpSent(true);
      setStep("otp");
      setOtpTimer(60);
      setLoading(false);
      setShowDemoOtp(true);
    }, 1000);
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      const next = document.querySelector(`input[name="otp-${index + 1}"]`) as HTMLInputElement;
      if (next) next.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      const prev = document.querySelector(`input[name="otp-${index - 1}"]`) as HTMLInputElement;
      if (prev) prev.focus();
    }
  };

  const handleVerifyOtp = () => {
    const enteredOtp = otp.join("");
    if (enteredOtp.length !== 6) {
      setError("Please enter the complete 6-digit OTP");
      return;
    }

    setLoading(true);
    setError("");

    // Simulate OTP verification
    setTimeout(() => {
      if (enteredOtp === DEMO_OTP) {
        // OTP verified - log in
        initDB();
        loginUser(email);
        router.push("/app/dashboard");
      } else {
        setError("Invalid OTP. Use 123456 for demo.");
        setLoading(false);
      }
    }, 800);
  };

  const handleResendOtp = () => {
    if (otpTimer > 0) return;
    setOtpTimer(60);
    setOtp(["", "", "", "", "", ""]);
    setError("");
  };

  const handleGoogleLogin = () => {
    setLoading(true);
    // Simulate Google auth - auto-login as Rahul
    setTimeout(() => {
      initDB();
      loginUser("rahul@example.com");
      router.push("/app/dashboard");
    }, 1200);
  };

  const handleDemoLogin = (demoEmail: string) => {
    setEmail(demoEmail);
    setError("");
    // Auto-send OTP for demo
    setLoading(true);
    initDB();
    const user = loginUser(demoEmail);
    if (user) {
      setTimeout(() => {
        setOtpSent(true);
        setStep("otp");
        setOtpTimer(60);
        setLoading(false);
        setShowDemoOtp(true);
      }, 800);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A1628] flex">
      {/* Left Side - Branding (hidden on mobile) */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden items-center justify-center">
        {/* Background effects */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-green-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-green-500/5 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-lg px-12">
          {/* Logo */}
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

          {/* Headline */}
          <motion.h2
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl font-black text-white mb-4 leading-tight"
          >
            Exchange cash for digital
            <br />
            <span className="text-gradient">safely & instantly</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="text-gray-400 text-lg mb-10"
          >
            Join thousands of users who swap cash ↔ UPI money through escrow-protected exchanges.
          </motion.p>

          {/* Floating feature cards */}
          <div className="grid grid-cols-2 gap-3">
            {floatingFeatures.map((feat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + feat.delay }}
                className="bg-white/5 border border-white/5 rounded-xl p-4 flex items-center gap-3 hover:bg-white/10 transition-colors"
              >
                <div className="text-green-400">{feat.icon}</div>
                <span className="text-white/80 text-sm font-medium">{feat.text}</span>
              </motion.div>
            ))}
          </div>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="mt-10 flex items-center gap-6 text-gray-500 text-sm"
          >
            <div className="flex items-center gap-2">
              <Lock className="w-4 h-4 text-green-400" />
              <span>256-bit Encrypted</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-green-400" />
              <span>Aadhaar KYC</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-12">
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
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

          {/* Back to landing */}
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-gray-500 text-sm hover:text-white transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" /> Back to home
          </Link>

          <AnimatePresence mode="wait">
            {/* STEP 1: Email */}
            {step === "email" && (
              <motion.div
                key="email"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h1 className="text-3xl font-black text-white mb-2">
                  Welcome to Onli<span className="text-gradient">Cash</span>
                </h1>
                <p className="text-gray-400 text-sm mb-8">
                  Enter your email to receive a verification code
                </p>

                {/* Google Sign In */}
                <button
                  onClick={handleGoogleLogin}
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-3 bg-white text-gray-800 font-semibold py-3.5 rounded-xl hover:bg-gray-100 transition-colors mb-4 disabled:opacity-50"
                >
                  {loading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <>
                      <svg className="w-5 h-5" viewBox="0 0 24 24">
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                      </svg>
                      Continue with Google
                    </>
                  )}
                </button>

                {/* Divider */}
                <div className="flex items-center gap-4 my-6">
                  <div className="flex-1 h-px bg-white/10" />
                  <span className="text-gray-500 text-xs uppercase">or sign in with email</span>
                  <div className="flex-1 h-px bg-white/10" />
                </div>

                {/* Email Form */}
                <form onSubmit={handleSendOtp} className="space-y-4">
                  <div>
                    <label className="text-gray-400 text-sm mb-1.5 block">Email address</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          setError("");
                        }}
                        placeholder="you@example.com"
                        className="w-full bg-[#0D1B2A] border border-white/10 rounded-xl pl-12 pr-4 py-3.5 text-white placeholder-gray-600 focus:border-green-500/50 focus:ring-1 focus:ring-green-500/20 focus:outline-none transition-all text-sm"
                        required
                        autoFocus
                      />
                    </div>
                  </div>

                  {error && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-red-500/10 border border-red-500/20 rounded-lg p-3 text-red-400 text-sm flex items-center gap-2"
                    >
                      <span className="shrink-0">⚠️</span> {error}
                    </motion.div>
                  )}

                  <button
                    type="submit"
                    disabled={loading || !email}
                    className="w-full bg-gradient-to-r from-green-400 to-emerald-500 text-[#0A1628] font-bold py-3.5 rounded-xl hover:shadow-lg hover:shadow-green-500/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-sm"
                  >
                    {loading ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      <>
                        Send Verification Code
                        <ArrowRight className="w-5 h-5" />
                      </>
                    )}
                  </button>
                </form>

                {/* Quick demo accounts */}
                <div className="mt-8">
                  <p className="text-gray-600 text-xs text-center mb-3 uppercase tracking-wider">Quick demo login</p>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => handleDemoLogin("rahul@example.com")}
                      disabled={loading}
                      className="bg-white/5 border border-white/10 rounded-xl p-3 text-left hover:bg-white/10 transition-all disabled:opacity-50 group"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center text-white text-xs font-bold shrink-0">
                          RS
                        </div>
                        <div className="min-w-0">
                          <p className="text-white text-xs font-semibold truncate">Rahul Sharma</p>
                          <p className="text-gray-500 text-[10px] truncate">rahul@example.com</p>
                        </div>
                      </div>
                    </button>
                    <button
                      onClick={() => handleDemoLogin("priya@example.com")}
                      disabled={loading}
                      className="bg-white/5 border border-white/10 rounded-xl p-3 text-left hover:bg-white/10 transition-all disabled:opacity-50 group"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-xs font-bold shrink-0">
                          PP
                        </div>
                        <div className="min-w-0">
                          <p className="text-white text-xs font-semibold truncate">Priya Patel</p>
                          <p className="text-gray-500 text-[10px] truncate">priya@example.com</p>
                        </div>
                      </div>
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* STEP 2: OTP Verification */}
            {step === "otp" && (
              <motion.div
                key="otp"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <button
                  onClick={() => {
                    setStep("email");
                    setOtp(["", "", "", "", "", ""]);
                    setError("");
                    setOtpSent(false);
                    setShowDemoOtp(false);
                  }}
                  className="inline-flex items-center gap-1.5 text-gray-500 text-sm hover:text-white transition-colors mb-6"
                >
                  <ArrowLeft className="w-4 h-4" /> Change email
                </button>

                {/* Success icon */}
                <div className="w-16 h-16 rounded-2xl bg-green-500/10 border border-green-500/20 flex items-center justify-center mb-6">
                  <Smartphone className="w-8 h-8 text-green-400" />
                </div>

                <h1 className="text-2xl font-black text-white mb-2">Verify your email</h1>
                <p className="text-gray-400 text-sm mb-1">
                  We sent a 6-digit code to
                </p>
                <p className="text-white font-medium text-sm mb-8">{email}</p>

                {/* Demo OTP hint */}
                {showDemoOtp && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-green-500/10 border border-green-500/20 rounded-xl p-4 mb-6"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle2 className="w-4 h-4 text-green-400" />
                      <span className="text-green-400 text-sm font-semibold">Demo Mode</span>
                    </div>
                    <p className="text-green-400/70 text-xs mb-2">Use this OTP to sign in:</p>
                    <button
                      onClick={() => {
                        const digits = DEMO_OTP.split("");
                        setOtp(digits);
                        // Focus last input
                        const last = document.querySelector('input[name="otp-5"]') as HTMLInputElement;
                        if (last) last.focus();
                      }}
                      className="text-3xl font-mono font-black text-green-400 tracking-[0.5em] hover:opacity-80 transition-opacity"
                    >
                      {DEMO_OTP}
                    </button>
                    <p className="text-green-400/50 text-[10px] mt-2">Tap the code to auto-fill</p>
                  </motion.div>
                )}

                {/* OTP Input */}
                <div className="flex justify-center gap-2.5 mb-6">
                  {otp.map((digit, i) => (
                    <input
                      key={i}
                      type="text"
                      inputMode="numeric"
                      name={`otp-${i}`}
                      value={digit}
                      onChange={(e) => handleOtpChange(i, e.target.value.replace(/\D/g, ""))}
                      onKeyDown={(e) => handleOtpKeyDown(i, e)}
                      className={`w-12 h-14 text-center text-xl font-bold rounded-xl border transition-all focus:outline-none ${
                        digit
                          ? "bg-green-500/10 border-green-500/50 text-green-400"
                          : "bg-[#0D1B2A] border-white/10 text-white focus:border-green-500/50"
                      }`}
                      maxLength={1}
                    />
                  ))}
                </div>

                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-red-500/10 border border-red-500/20 rounded-lg p-3 text-red-400 text-sm text-center mb-4"
                  >
                    {error}
                  </motion.div>
                )}

                <button
                  onClick={handleVerifyOtp}
                  disabled={loading || otp.join("").length !== 6}
                  className="w-full bg-gradient-to-r from-green-400 to-emerald-500 text-[#0A1628] font-bold py-3.5 rounded-xl hover:shadow-lg hover:shadow-green-500/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-sm mb-4"
                >
                  {loading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <>
                      Verify & Sign In
                      <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </button>

                {/* Resend OTP */}
                <div className="text-center">
                  {otpTimer > 0 ? (
                    <p className="text-gray-500 text-sm">
                      Resend code in{" "}
                      <span className="text-green-400 font-medium">{otpTimer}s</span>
                    </p>
                  ) : (
                    <button
                      onClick={handleResendOtp}
                      className="text-green-400 text-sm font-medium hover:underline"
                    >
                      Resend verification code
                    </button>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Footer */}
          <div className="mt-8 text-center">
            <p className="text-gray-600 text-xs">
              By continuing, you agree to our{" "}
              <a href="#" className="text-gray-400 hover:underline">Terms</a>
              {" "}and{" "}
              <a href="#" className="text-gray-400 hover:underline">Privacy Policy</a>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
