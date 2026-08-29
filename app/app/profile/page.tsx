"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Zap,
  ArrowLeft,
  Shield,
  ShieldCheck,
  Star,
  MapPin,
  Clock,
  ArrowRightLeft,
  LogOut,
  ChevronRight,
  Smartphone,
  Mail,
  Phone,
  Award,
  TrendingUp,
  CheckCircle2,
} from "lucide-react";
import {
  getCurrentUser,
  initDB,
  logoutUser,
  verifyKYC,
  getUserRequests,
  formatCurrency,
} from "../../lib/store";

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<ReturnType<typeof getCurrentUser>>(null);
  const [myRequests, setMyRequests] = useState<ReturnType<typeof getUserRequests>>([]);

  useEffect(() => {
    initDB();
    const u = getCurrentUser();
    if (!u) {
      router.push("/app");
      return;
    }
    setUser(u);
    setMyRequests(getUserRequests(u.id));
  }, [router]);

  if (!user) return null;

  const handleVerifyKYC = () => {
    verifyKYC(user.id);
    const u = getCurrentUser();
    setUser(u);
  };

  const handleLogout = () => {
    logoutUser();
    router.push("/app");
  };

  const completedExchanges = myRequests.filter((r) => r.status === "completed").length;
  const openExchanges = myRequests.filter((r) => r.status === "open").length;
  const activeExchanges = myRequests.filter(
    (r) => r.status === "matched" || r.status === "in_progress"
  ).length;

  return (
    <div className="min-h-screen bg-[#0A1628]">
      {/* Top Bar */}
      <nav className="sticky top-0 z-50 bg-[#0A1628]/90 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center gap-3">
          <Link
            href="/app/dashboard"
            className="p-2 rounded-lg hover:bg-white/5 transition-colors text-gray-400"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-green-400" strokeWidth={3} />
            <span className="text-lg font-bold text-white">Profile</span>
          </div>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto px-4 py-6">
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#111D33] border border-white/5 rounded-2xl p-6 mb-6 text-center"
        >
          <img
            src={user.avatar}
            alt={user.name}
            className="w-20 h-20 rounded-full mx-auto mb-4 bg-white/10"
          />
          <h1 className="text-xl font-bold text-white mb-1">{user.name}</h1>
          <p className="text-gray-400 text-sm mb-3">{user.email}</p>

          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="flex items-center gap-1 text-amber-400">
              <Star className="w-4 h-4 fill-current" />
              <span className="text-sm font-semibold">
                {user.rating > 0 ? user.rating.toFixed(1) : "New"}
              </span>
            </div>
            <div className="w-px h-4 bg-white/10" />
            <div className="flex items-center gap-1 text-gray-400 text-sm">
              <ArrowRightLeft className="w-4 h-4" />
              <span>{user.totalExchanges} exchanges</span>
            </div>
            <div className="w-px h-4 bg-white/10" />
            <div className="flex items-center gap-1 text-gray-400 text-sm">
              <Clock className="w-4 h-4" />
              <span>Since {new Date(user.joinedDate).toLocaleDateString("en-IN", { month: "short", year: "numeric" })}</span>
            </div>
          </div>

          {user.kycVerified ? (
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/10 border border-green-500/20 rounded-full text-green-400 text-sm font-medium">
              <ShieldCheck className="w-4 h-4" />
              KYC Verified
            </div>
          ) : (
            <button
              onClick={handleVerifyKYC}
              className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500/10 border border-amber-500/20 rounded-full text-amber-400 text-sm font-medium hover:bg-amber-500/20 transition-colors"
            >
              <Shield className="w-4 h-4" />
              Verify KYC to increase trust
            </button>
          )}
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-3 gap-3 mb-6"
        >
          {[
            { icon: <CheckCircle2 className="w-5 h-5" />, value: completedExchanges, label: "Completed", color: "text-green-400" },
            { icon: <Clock className="w-5 h-5" />, value: activeExchanges, label: "Active", color: "text-amber-400" },
            { icon: <ArrowRightLeft className="w-5 h-5" />, value: openExchanges, label: "Open", color: "text-blue-400" },
          ].map((stat, i) => (
            <div
              key={i}
              className="bg-[#111D33] border border-white/5 rounded-xl p-4 text-center"
            >
              <div className={`${stat.color} flex justify-center mb-2`}>{stat.icon}</div>
              <div className="text-white font-bold text-lg">{stat.value}</div>
              <div className="text-gray-500 text-xs">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Info Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="space-y-3 mb-6"
        >
          <h2 className="text-lg font-bold text-white mb-3">Account Info</h2>
          {[
            { icon: <Mail className="w-5 h-5" />, label: "Email", value: user.email },
            { icon: <Phone className="w-5 h-5" />, label: "Phone", value: user.phone },
            { icon: <MapPin className="w-5 h-5" />, label: "Location", value: "Delhi, India" },
            { icon: <Smartphone className="w-5 h-5" />, label: "Member Since", value: new Date(user.joinedDate).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }) },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-[#111D33] border border-white/5 rounded-xl p-4 flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-gray-400">
                  {item.icon}
                </div>
                <div>
                  <p className="text-gray-500 text-xs">{item.label}</p>
                  <p className="text-white text-sm font-medium">{item.value}</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-600" />
            </div>
          ))}
        </motion.div>

        {/* Safety Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-3 mb-6"
        >
          <h2 className="text-lg font-bold text-white mb-3">Your Safety</h2>
          {[
            { icon: <Shield className="w-5 h-5" />, title: "Aadhaar KYC", desc: "Government ID verified", status: user.kycVerified },
            { icon: <TrendingUp className="w-5 h-5" />, title: "Transaction Limits", desc: "₹10K per trade, ₹25K daily", status: true },
            { icon: <Award className="w-5 h-5" />, title: "Insurance Fund", desc: "Covered up to ₹10,000", status: true },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-[#111D33] border border-white/5 rounded-xl p-4 flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center text-green-400">
                  {item.icon}
                </div>
                <div>
                  <p className="text-white text-sm font-medium">{item.title}</p>
                  <p className="text-gray-500 text-xs">{item.desc}</p>
                </div>
              </div>
              {item.status ? (
                <CheckCircle2 className="w-5 h-5 text-green-400" />
              ) : (
                <button
                  onClick={handleVerifyKYC}
                  className="px-3 py-1 bg-amber-500/10 text-amber-400 text-xs font-semibold rounded-lg"
                >
                  Verify
                </button>
              )}
            </div>
          ))}
        </motion.div>

        {/* Logout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
        >
          <button
            onClick={handleLogout}
            className="w-full bg-red-500/10 border border-red-500/20 text-red-400 font-semibold py-3 rounded-xl hover:bg-red-500/20 transition-all flex items-center justify-center gap-2"
          >
            <LogOut className="w-5 h-5" />
            Sign Out
          </button>
        </motion.div>
      </div>
    </div>
  );
}
