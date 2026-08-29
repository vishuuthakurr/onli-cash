"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Zap,
  Banknote,
  Smartphone,
  Plus,
  MapPin,
  Clock,
  Star,
  Shield,
  LogOut,
  MessageCircle,
  ArrowRightLeft,
  ChevronRight,
} from "lucide-react";
import {
  getCurrentUser,
  getOpenRequests,
  getUserRequests,
  initDB,
  logoutUser,
  getAllUsers,
  getUserById,
  formatCurrency,
  timeAgo,
  getChatsForUser,
  getTransactionsForUser,
  resetDB,
} from "../../lib/store";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<ReturnType<typeof getCurrentUser>>(null);
  const [openRequests, setOpenRequests] = useState<ReturnType<typeof getOpenRequests>>([]);
  const [myRequests, setMyRequests] = useState<ReturnType<typeof getUserRequests>>([]);
  const [chats, setChats] = useState<ReturnType<typeof getChatsForUser>>([]);
  const [txns, setTxns] = useState<ReturnType<typeof getTransactionsForUser>>([]);

  useEffect(() => {
    initDB();
    const u = getCurrentUser();
    if (!u) {
      router.push("/app");
      return;
    }
    setUser(u);
    setOpenRequests(getOpenRequests().filter((r) => r.userId !== u.id));
    setMyRequests(getUserRequests(u.id));
    setChats(getChatsForUser(u.id));
    setTxns(getTransactionsForUser(u.id));
  }, [router]);

  if (!user) return null;

  const handleLogout = () => {
    logoutUser();
    router.push("/app");
  };

  const handleReset = () => {
    resetDB();
    logoutUser();
    router.push("/app");
  };

  const activeChats = chats.filter((c) => c.messages.length > 0);
  const openReqs = myRequests.filter((r) => r.status === "open");
  const matchedReqs = myRequests.filter((r) => r.status === "matched" || r.status === "in_progress");

  return (
    <div className="min-h-screen bg-[#0A1628]">
      {/* Top Bar */}
      <nav className="sticky top-0 z-50 bg-[#0A1628]/90 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center">
              <Zap className="w-5 h-5 text-[#0A1628]" strokeWidth={3} />
            </div>
            <span className="text-lg font-bold text-white">
              Onli<span className="text-gradient">Cash</span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/app/chat"
              className="relative p-2 rounded-lg hover:bg-white/5 transition-colors text-gray-400 hover:text-white"
            >
              <MessageCircle className="w-5 h-5" />
              {activeChats.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-green-500 rounded-full text-[10px] text-[#0A1628] font-bold flex items-center justify-center">
                  {activeChats.length}
                </span>
              )}
            </Link>
            <Link
              href="/app/profile"
              className="flex items-center gap-2 px-3 py-1.5 bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
            >
              <img
                src={user.avatar}
                alt={user.name}
                className="w-7 h-7 rounded-full bg-white/10"
              />
              <span className="text-white text-sm font-medium hidden sm:block">
                {user.name.split(" ")[0]}
              </span>
            </Link>
            <button
              onClick={handleLogout}
              className="p-2 rounded-lg hover:bg-white/5 transition-colors text-gray-500 hover:text-red-400"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-4 py-6">
        {/* Welcome + Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold text-white">
                Hello, {user.name.split(" ")[0]} 👋
              </h1>
              <div className="flex items-center gap-2 mt-1">
                <MapPin className="w-4 h-4 text-green-400" />
                <span className="text-gray-400 text-sm">
                  Matched within 500m radius
                </span>
                {user.kycVerified && (
                  <span className="px-2 py-0.5 bg-green-500/10 text-green-400 text-xs rounded-full flex items-center gap-1">
                    <Shield className="w-3 h-3" /> KYC Verified
                  </span>
                )}
              </div>
            </div>
            <Link
              href="/app/exchange"
              className="bg-gradient-to-r from-green-400 to-emerald-500 text-[#0A1628] font-bold px-5 py-2.5 rounded-full hover:shadow-lg hover:shadow-green-500/25 transition-all flex items-center gap-2 text-sm"
            >
              <Plus className="w-4 h-4" />
              New Exchange
            </Link>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { icon: <ArrowRightLeft className="w-5 h-5" />, value: openReqs.length, label: "Open Requests", color: "text-blue-400" },
              { icon: <Clock className="w-5 h-5" />, value: matchedReqs.length, label: "In Progress", color: "text-amber-400" },
              { icon: <MessageCircle className="w-5 h-5" />, value: activeChats.length, label: "Active Chats", color: "text-purple-400" },
              { icon: <Star className="w-5 h-5" />, value: user.rating > 0 ? user.rating.toFixed(1) : "New", label: "Rating", color: "text-green-400" },
            ].map((stat, i) => (
              <div
                key={i}
                className="bg-[#111D33] border border-white/5 rounded-xl p-4"
              >
                <div className={`${stat.color} mb-2`}>{stat.icon}</div>
                <div className="text-white font-bold text-lg">{stat.value}</div>
                <div className="text-gray-500 text-xs">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* My Active Requests */}
        {matchedReqs.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-6"
          >
            <h2 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
              <Clock className="w-5 h-5 text-amber-400" />
              Active Exchanges
            </h2>
            <div className="space-y-3">
              {matchedReqs.map((req) => {
                const matchedUser = req.matchedWith ? getUserById(req.matchedWith) : null;
                return (
                  <Link
                    key={req.id}
                    href={`/app/transaction?requestId=${req.id}`}
                    className="block bg-[#111D33] border border-amber-500/20 rounded-xl p-4 hover:border-amber-500/40 transition-all"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center">
                          {req.type === "need_cash" ? (
                            <Banknote className="w-5 h-5 text-amber-400" />
                          ) : (
                            <Smartphone className="w-5 h-5 text-amber-400" />
                          )}
                        </div>
                        <div>
                          <p className="text-white font-medium text-sm">
                            {req.type === "need_cash" ? "Need Cash" : "Need Digital"} —{" "}
                            {formatCurrency(req.amount)}
                          </p>
                          {matchedUser && (
                            <p className="text-gray-500 text-xs mt-0.5">
                              Matched with {matchedUser.name}
                            </p>
                          )}
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-gray-500" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* My Open Requests */}
        {openReqs.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mb-6"
          >
            <h2 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
              <Plus className="w-5 h-5 text-green-400" />
              Your Open Requests
            </h2>
            <div className="space-y-3">
              {openReqs.map((req) => (
                <div
                  key={req.id}
                  className="bg-[#111D33] border border-green-500/20 rounded-xl p-4 flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center">
                      {req.type === "need_cash" ? (
                        <Banknote className="w-5 h-5 text-green-400" />
                      ) : (
                        <Smartphone className="w-5 h-5 text-green-400" />
                      )}
                    </div>
                    <div>
                      <p className="text-white font-medium text-sm">
                        {req.type === "need_cash" ? "Looking for Cash" : "Looking for Digital"} —{" "}
                        {formatCurrency(req.amount)}
                      </p>
                      <p className="text-gray-500 text-xs mt-0.5">
                        Posted {timeAgo(req.createdAt)} • Waiting for match
                      </p>
                    </div>
                  </div>
                  <Link
                    href={`/app/exchange?match=${req.id}`}
                    className="px-3 py-1.5 bg-green-500/10 text-green-400 text-xs font-semibold rounded-lg hover:bg-green-500/20 transition-colors"
                  >
                    Find Match
                  </Link>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Nearby Requests (from other users) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-blue-400" />
            Nearby Requests
          </h2>

          {openRequests.length === 0 ? (
            <div className="bg-[#111D33] border border-white/5 rounded-xl p-8 text-center">
              <div className="text-gray-500 text-4xl mb-3">🔍</div>
              <p className="text-gray-400 text-sm">
                No open requests nearby right now. Create your own request to get matched!
              </p>
              <Link
                href="/app/exchange"
                className="inline-flex items-center gap-2 mt-4 px-5 py-2 bg-green-500/10 text-green-400 rounded-full text-sm font-semibold hover:bg-green-500/20 transition-colors"
              >
                <Plus className="w-4 h-4" /> Create Request
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {openRequests.map((req) => {
                const poster = getUserById(req.userId);
                if (!poster) return null;
                return (
                  <div
                    key={req.id}
                    className="bg-[#111D33] border border-white/5 rounded-xl p-4 hover:border-blue-500/30 transition-all"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <img
                          src={poster.avatar}
                          alt={poster.name}
                          className="w-10 h-10 rounded-full bg-white/10"
                        />
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="text-white font-medium text-sm">
                              {poster.name}
                            </p>
                            {poster.kycVerified && (
                              <Shield className="w-3.5 h-3.5 text-green-400" />
                            )}
                            <div className="flex items-center gap-0.5 text-amber-400 text-xs">
                              <Star className="w-3 h-3 fill-current" />
                              {poster.rating > 0 ? poster.rating.toFixed(1) : "New"}
                            </div>
                          </div>
                          <p className="text-gray-400 text-xs mt-0.5">
                            {req.type === "need_cash"
                              ? "Has digital, needs cash"
                              : "Has cash, needs digital"}{" "}
                            • {formatCurrency(req.amount)} • {timeAgo(req.createdAt)}
                          </p>
                        </div>
                      </div>
                      <Link
                        href={`/app/exchange?match=${req.id}`}
                        className="px-3 py-1.5 bg-blue-500/10 text-blue-400 text-xs font-semibold rounded-lg hover:bg-blue-500/20 transition-colors"
                      >
                        Connect
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </motion.div>

        {/* Reset Button (debug) */}
        <div className="mt-12 text-center">
          <button
            onClick={handleReset}
            className="text-gray-600 text-xs hover:text-gray-400 transition-colors"
          >
            Reset demo data
          </button>
        </div>
      </div>
    </div>
  );
}
