"use client";

import { Suspense, useEffect, useState, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Zap,
  ArrowLeft,
  Lock,
  Unlock,
  Banknote,
  Smartphone,
  Shield,
  MapPin,
  Clock,
  CheckCircle2,
  AlertTriangle,
  MessageCircle,
  Loader2,
  User as UserIcon,
  ArrowRight,
} from "lucide-react";
import {
  getCurrentUser,
  initDB,
  getAllRequests,
  getUserById,
  formatCurrency,
  getSafeZones,
  getTransactionByRequestId,
  confirmTransaction,
  advanceTransactionStep,
  completeRequest,
} from "../../lib/store";
import type { ExchangeRequest, User, SafeZone, Transaction } from "../../lib/types";

function TransactionPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const requestId = searchParams.get("requestId");

  const [request, setRequest] = useState<ExchangeRequest | null>(null);
  const [transaction, setTransaction] = useState<Transaction | null>(null);
  const [currentUser, setCurrentUser] = useState<User | undefined>(undefined);
  const [matchedUser, setMatchedUser] = useState<User | undefined>(undefined);
  const [safeZone, setSafeZone] = useState<SafeZone | undefined>(undefined);
  const [justConfirmed, setJustConfirmed] = useState(false);

  const loadData = useCallback(() => {
    initDB();
    const u = getCurrentUser();
    if (!u) {
      router.push("/app");
      return;
    }
    setCurrentUser(u);

    if (requestId) {
      const req = getAllRequests().find((r) => r.id === requestId);
      if (req) {
        setRequest(req);
        if (req.matchedWith) {
          setMatchedUser(getUserById(req.matchedWith) || undefined);
        }
        if (req.safeZone) {
          const zones = getSafeZones();
          setSafeZone(zones.find((z) => z.id === req.safeZone) || undefined);
        }
        // Load or create transaction
        const txn = getTransactionByRequestId(requestId);
        if (txn) setTransaction(txn);
      }
    }
  }, [router, requestId]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Refresh transaction data periodically
  useEffect(() => {
    if (!requestId) return;
    const interval = setInterval(() => {
      const txn = getTransactionByRequestId(requestId);
      if (txn) setTransaction(txn);
    }, 1000);
    return () => clearInterval(interval);
  }, [requestId]);

  if (!currentUser || !request || !transaction) return null;

  const isBuyer = transaction.buyerId === currentUser.id;
  const isSeller = transaction.sellerId === currentUser.id;
  const myConfirm = transaction.confirmedBy.includes(currentUser.id);
  const partnerConfirmed = transaction.confirmedBy.length >= 2;
  const status = transaction.status;

  const handleFinalConfirm = () => {
    confirmTransaction(transaction.id, currentUser.id);
    setJustConfirmed(true);
    const updated = getTransactionByRequestId(requestId!);
    if (updated) {
      setTransaction(updated);
      if (updated.confirmedBy.length >= 2) {
        completeRequest(requestId!);
      }
    }
  };

  const handleAdvanceStep = (targetStatus: Transaction["status"]) => {
    advanceTransactionStep(transaction.id, targetStatus);
    const updated = getTransactionByRequestId(requestId!);
    if (updated) setTransaction(updated);
  };

  // Determine current step based on transaction status
  const getStepIndex = () => {
    switch (status) {
      case "escrow_locked": return 0;
      case "meeting_scheduled": return 1;
      case "cash_exchanged": return 2;
      case "confirmed":
      case "released": return 3;
      default: return 0;
    }
  };

  const stepIndex = getStepIndex();
  const isReleased = status === "released";

  const steps = [
    { label: "Escrow", icon: <Lock className="w-4 h-4" /> },
    { label: "Meetup", icon: <MapPin className="w-4 h-4" /> },
    { label: "Exchange", icon: <Banknote className="w-4 h-4" /> },
    { label: "Confirm", icon: <Unlock className="w-4 h-4" /> },
  ];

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
            <span className="text-lg font-bold text-white">Transaction</span>
          </div>
          <div className="ml-auto">
            <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
              isReleased
                ? "bg-green-500/20 text-green-400"
                : "bg-amber-500/20 text-amber-400"
            }`}>
              {isReleased ? "✅ Released" : "🔒 Escrow Active"}
            </span>
          </div>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto px-4 py-6">
        {/* Progress Steps */}
        <div className="flex items-center justify-between mb-8 px-4">
          {steps.map((s, i) => {
            const isActive = i <= stepIndex;
            const isCurrent = i === stepIndex;
            return (
              <div key={s.label} className="flex items-center gap-2 flex-1 justify-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                    isReleased && i === 3
                      ? "bg-green-500 text-[#0A1628]"
                      : isActive
                        ? "bg-green-500/20 text-green-400"
                        : "bg-white/10 text-gray-500"
                  } ${isCurrent && !isReleased ? "ring-2 ring-green-500/50" : ""}`}
                >
                  {isReleased && i === 3 ? <CheckCircle2 className="w-4 h-4" /> : s.icon}
                </div>
                <span
                  className={`text-xs font-medium hidden sm:block ${
                    isActive ? "text-green-400" : "text-gray-500"
                  }`}
                >
                  {s.label}
                </span>
                {i < 3 && (
                  <div className={`hidden sm:block flex-1 h-0.5 mx-2 rounded ${
                    i < stepIndex ? "bg-green-500/30" : "bg-white/5"
                  }`} />
                )}
              </div>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          {/* COMPLETED STATE */}
          {isReleased && (
            <motion.div
              key="done"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                className="w-24 h-24 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6"
              >
                <CheckCircle2 className="w-12 h-12 text-green-400" />
              </motion.div>
              <h2 className="text-3xl font-black text-white mb-2">Exchange Complete! 🎉</h2>
              <p className="text-green-400 text-2xl font-bold mb-2">
                {formatCurrency(transaction.amount)}
              </p>
              <p className="text-gray-400 text-sm mb-6">
                Escrow released to {isBuyer ? "cash provider" : "you"}. Both parties confirmed.
              </p>

              {/* Transaction summary */}
              <div className="bg-[#111D33] border border-white/5 rounded-2xl p-6 max-w-sm mx-auto mb-8 text-left">
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Transaction ID</span>
                    <span className="text-white font-mono text-xs">{transaction.id}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Amount</span>
                    <span className="text-green-400 font-bold">{formatCurrency(transaction.amount)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Location</span>
                    <span className="text-white text-xs">{safeZone?.name || "N/A"}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">With</span>
                    <span className="text-white text-xs">{matchedUser?.name || "N/A"}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Status</span>
                    <span className="text-green-400 font-semibold text-xs">✓ Released</span>
                  </div>
                </div>
              </div>

              {/* Rate experience */}
              <div className="bg-[#111D33] border border-white/5 rounded-2xl p-6 max-w-sm mx-auto mb-8">
                <p className="text-white font-semibold text-sm mb-3">Rate your experience</p>
                <div className="flex justify-center gap-2 mb-3">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <button key={s} className="text-3xl text-amber-400 hover:scale-110 transition-transform">
                      ★
                    </button>
                  ))}
                </div>
                <p className="text-gray-500 text-xs">Your rating helps keep the community safe</p>
              </div>

              <Link
                href="/app/dashboard"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-green-400 to-emerald-500 text-[#0A1628] font-bold rounded-xl hover:shadow-lg hover:shadow-green-500/25 transition-all"
              >
                Back to Dashboard <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>
          )}

          {/* ESCROW LOCKED — Step 0 */}
          {!isReleased && stepIndex === 0 && (
            <motion.div key="escrow" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              <div className="bg-[#111D33] border border-white/5 rounded-2xl p-6 mb-6">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center mx-auto mb-4">
                    <Lock className="w-8 h-8 text-[#0A1628]" />
                  </div>
                  <h2 className="text-xl font-bold text-white mb-1">Escrow Locked</h2>
                  <p className="text-gray-400 text-sm">
                    {formatCurrency(transaction.amount)} is held securely in escrow
                  </p>
                </div>

                {/* Escrow visual */}
                <div className="flex items-center justify-between bg-[#0A1628] rounded-xl p-4 mb-4">
                  <div className="text-center flex-1">
                    <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center mx-auto mb-2">
                      <Smartphone className="w-5 h-5 text-blue-400" />
                    </div>
                    <p className="text-white text-xs font-semibold">Digital</p>
                    <p className="text-gray-500 text-[10px]">{formatCurrency(transaction.amount)}</p>
                    <p className="text-blue-400 text-[10px] mt-1">Paid by buyer</p>
                  </div>
                  <div className="flex flex-col items-center px-3">
                    <Lock className="w-6 h-6 text-amber-400" />
                    <div className="w-16 h-0.5 bg-amber-400/30 my-1" />
                    <p className="text-amber-400 text-[9px] font-medium">VAULT</p>
                  </div>
                  <div className="text-center flex-1">
                    <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-2">
                      <Banknote className="w-5 h-5 text-green-400" />
                    </div>
                    <p className="text-white text-xs font-semibold">Cash</p>
                    <p className="text-gray-500 text-[10px]">{formatCurrency(transaction.amount)}</p>
                    <p className="text-green-400 text-[10px] mt-1">Pending handover</p>
                  </div>
                </div>

                <div className="bg-amber-500/5 border border-amber-500/20 rounded-lg p-3 text-center">
                  <p className="text-amber-400 text-xs font-medium">
                    🔒 Neither party can access funds until BOTH confirm
                  </p>
                </div>
              </div>

              {/* Exchange partner card */}
              {matchedUser && (
                <div className="bg-[#111D33] border border-white/5 rounded-xl p-4 flex items-center gap-3 mb-6">
                  <img
                    src={matchedUser.avatar}
                    alt={matchedUser.name}
                    className="w-12 h-12 rounded-full bg-white/10"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-1.5">
                      <p className="text-white font-semibold text-sm">{matchedUser.name}</p>
                      {matchedUser.kycVerified && <Shield className="w-3.5 h-3.5 text-green-400" />}
                    </div>
                    <p className="text-gray-500 text-xs">Exchange partner • {formatCurrency(transaction.amount)}</p>
                  </div>
                  <Link
                    href="/app/chat"
                    className="p-2 bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-gray-400" />
                  </Link>
                </div>
              )}

              <button
                onClick={() => handleAdvanceStep("meeting_scheduled")}
                className="w-full bg-gradient-to-r from-green-400 to-emerald-500 text-[#0A1628] font-bold py-3 rounded-xl hover:shadow-lg hover:shadow-green-500/25 transition-all flex items-center justify-center gap-2"
              >
                Confirm Payment Sent — Proceed to Meetup
              </button>
            </motion.div>
          )}

          {/* MEETUP — Step 1 */}
          {!isReleased && stepIndex === 1 && (
            <motion.div key="meetup" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              <div className="bg-[#111D33] border border-white/5 rounded-2xl p-6 mb-6">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center mx-auto mb-4">
                    <MapPin className="w-8 h-8 text-[#0A1628]" />
                  </div>
                  <h2 className="text-xl font-bold text-white mb-1">Meet at Safe Zone</h2>
                  <p className="text-gray-400 text-sm">
                    Head to the designated CCTV-monitored location
                  </p>
                </div>

                {safeZone && (
                  <div className="bg-[#0A1628] rounded-xl p-4 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center">
                        <MapPin className="w-6 h-6 text-green-400" />
                      </div>
                      <div className="flex-1">
                        <p className="text-white font-semibold text-sm">{safeZone.name}</p>
                        <p className="text-gray-500 text-xs">{safeZone.address}</p>
                      </div>
                    </div>
                    <div className="flex gap-2 mt-3">
                      <span className="px-2.5 py-1 bg-blue-500/10 text-blue-400 text-[10px] rounded-full uppercase font-semibold">
                        {safeZone.type}
                      </span>
                      {safeZone.hasCCTV && (
                        <span className="px-2.5 py-1 bg-green-500/10 text-green-400 text-[10px] rounded-full uppercase font-semibold">
                          📹 CCTV
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {/* Live status of partner */}
                <div className="bg-[#0A1628] rounded-xl p-4 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <img
                        src={matchedUser?.avatar}
                        alt={matchedUser?.name}
                        className="w-10 h-10 rounded-full bg-white/10"
                      />
                      <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-green-400 rounded-full border-2 border-[#0A1628]" />
                    </div>
                    <div className="flex-1">
                      <p className="text-white text-sm font-medium">{matchedUser?.name}</p>
                      <p className="text-green-400 text-xs flex items-center gap-1">
                        <Loader2 className="w-3 h-3 animate-spin" /> Heading to meetup point
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-green-500/5 border border-green-500/20 rounded-lg p-3 text-center">
                  <p className="text-green-400 text-xs font-medium">
                    ✅ Daylight hours only (7AM–8PM) • CCTV monitored • SOS button available
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <Link
                  href="/app/chat"
                  className="flex-1 border border-white/20 text-white font-semibold py-3 rounded-xl hover:bg-white/5 transition-all flex items-center justify-center gap-2 text-sm"
                >
                  <MessageCircle className="w-4 h-4" /> Chat with {matchedUser?.name?.split(" ")[0]}
                </Link>
                <button
                  onClick={() => handleAdvanceStep("cash_exchanged")}
                  className="flex-1 bg-gradient-to-r from-green-400 to-emerald-500 text-[#0A1628] font-bold py-3 rounded-xl hover:shadow-lg hover:shadow-green-500/25 transition-all flex items-center justify-center gap-2 text-sm"
                >
                  <Banknote className="w-4 h-4" /> Cash Exchanged
                </button>
              </div>
            </motion.div>
          )}

          {/* EXCHANGE — Step 2 */}
          {!isReleased && stepIndex === 2 && (
            <motion.div key="exchange" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              <div className="bg-[#111D33] border border-white/5 rounded-2xl p-6 mb-6">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center mx-auto mb-4">
                    <Banknote className="w-8 h-8 text-white" />
                  </div>
                  <h2 className="text-xl font-bold text-white mb-1">
                    {isBuyer ? "Collect the Cash" : "Hand Over the Cash"}
                  </h2>
                  <p className="text-gray-400 text-sm">
                    {isBuyer
                      ? "Count and verify the cash from your partner"
                      : "Give the cash to your exchange partner"}
                  </p>
                </div>

                <div className="bg-[#0A1628] rounded-xl p-6 text-center mb-4">
                  <p className="text-5xl font-black text-white mb-2">
                    {formatCurrency(transaction.amount)}
                  </p>
                  <p className="text-gray-500 text-sm">
                    {isBuyer ? "Cash you're receiving" : "Cash you're giving"}
                  </p>
                </div>

                {/* Both-party status */}
                <div className="space-y-2 mb-4">
                  <div className="bg-[#0A1628] rounded-lg p-3 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
                      <CheckCircle2 className="w-4 h-4 text-green-400" />
                    </div>
                    <p className="text-white text-xs flex-1">You confirmed cash exchange</p>
                    <span className="text-green-400 text-[10px] font-medium">✓ Done</span>
                  </div>
                  <div className="bg-[#0A1628] rounded-lg p-3 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                      {partnerConfirmed ? (
                        <CheckCircle2 className="w-4 h-4 text-green-400" />
                      ) : (
                        <Loader2 className="w-4 h-4 text-gray-500 animate-spin" />
                      )}
                    </div>
                    <p className="text-white text-xs flex-1">{matchedUser?.name} confirming</p>
                    <span className={`text-[10px] font-medium ${partnerConfirmed ? "text-green-400" : "text-amber-400"}`}>
                      {partnerConfirmed ? "✓ Done" : "⏳ Waiting"}
                    </span>
                  </div>
                </div>

                <div className="bg-amber-500/5 border border-amber-500/20 rounded-lg p-3 text-center">
                  <p className="text-amber-400 text-xs font-medium">
                    ⚠️ Count the cash carefully before confirming
                  </p>
                </div>
              </div>

              <button
                onClick={() => handleAdvanceStep("confirmed")}
                className="w-full bg-gradient-to-r from-green-400 to-emerald-500 text-[#0A1628] font-bold py-3 rounded-xl hover:shadow-lg hover:shadow-green-500/25 transition-all flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-5 h-5" />
                I&apos;ve Verified & Received the Cash
              </button>
            </motion.div>
          )}

          {/* CONFIRM — Step 3 (final confirmation before release) */}
          {!isReleased && stepIndex === 3 && (
            <motion.div key="confirm" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              <div className="bg-[#111D33] border border-white/5 rounded-2xl p-6 mb-6">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center mx-auto mb-4">
                    <Unlock className="w-8 h-8 text-[#0A1628]" />
                  </div>
                  <h2 className="text-xl font-bold text-white mb-1">Final Confirmation</h2>
                  <p className="text-gray-400 text-sm">
                    Both parties must confirm to release escrow
                  </p>
                </div>

                {/* Dual confirmation cards */}
                <div className="space-y-3 mb-4">
                  {/* My confirmation */}
                  <div className={`rounded-xl p-4 border transition-all ${
                    myConfirm
                      ? "bg-green-500/10 border-green-500/30"
                      : "bg-[#0A1628] border-white/5"
                  }`}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          myConfirm ? "bg-green-500/20" : "bg-white/10"
                        }`}>
                          {myConfirm ? (
                            <CheckCircle2 className="w-5 h-5 text-green-400" />
                          ) : (
                            <UserIcon className="w-5 h-5 text-gray-400" />
                          )}
                        </div>
                        <div>
                          <p className="text-white text-sm font-semibold">You ({currentUser.name})</p>
                          <p className={`text-xs ${myConfirm ? "text-green-400" : "text-gray-500"}`}>
                            {myConfirm ? "✓ Confirmed — Exchange verified" : "Pending confirmation"}
                          </p>
                        </div>
                      </div>
                      {!myConfirm && (
                        <button
                          onClick={handleFinalConfirm}
                          className="px-4 py-2 bg-green-500/20 text-green-400 text-xs font-bold rounded-lg hover:bg-green-500/30 transition-colors"
                        >
                          Confirm
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Partner confirmation */}
                  <div className={`rounded-xl p-4 border transition-all ${
                    partnerConfirmed
                      ? "bg-green-500/10 border-green-500/30"
                      : "bg-[#0A1628] border-white/5"
                  }`}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          partnerConfirmed ? "bg-green-500/20" : "bg-white/10"
                        }`}>
                          {partnerConfirmed ? (
                            <CheckCircle2 className="w-5 h-5 text-green-400" />
                          ) : (
                            <img
                              src={matchedUser?.avatar}
                              alt={matchedUser?.name}
                              className="w-10 h-10 rounded-full"
                            />
                          )}
                        </div>
                        <div>
                          <p className="text-white text-sm font-semibold">{matchedUser?.name}</p>
                          <p className={`text-xs ${partnerConfirmed ? "text-green-400" : "text-amber-400"}`}>
                            {partnerConfirmed
                              ? "✓ Confirmed — Exchange verified"
                              : "⏳ Waiting for confirmation..."}
                          </p>
                        </div>
                      </div>
                      {partnerConfirmed && (
                        <CheckCircle2 className="w-5 h-5 text-green-400" />
                      )}
                    </div>
                  </div>
                </div>

                {/* Escrow status */}
                <div className={`rounded-lg p-3 text-center border ${
                  partnerConfirmed
                    ? "bg-green-500/10 border-green-500/30"
                    : "bg-amber-500/5 border-amber-500/20"
                }`}>
                  {partnerConfirmed ? (
                    <div>
                      <p className="text-green-400 text-sm font-bold mb-1">🎉 Both Confirmed!</p>
                      <p className="text-green-400/60 text-xs">
                        Escrow is releasing {formatCurrency(transaction.amount)} now...
                      </p>
                    </div>
                  ) : (
                    <p className="text-amber-400 text-xs font-medium">
                      🔒 Escrow releases automatically when both parties confirm
                    </p>
                  )}
                </div>
              </div>

              {!myConfirm && (
                <button
                  onClick={handleFinalConfirm}
                  className="w-full bg-gradient-to-r from-green-400 to-emerald-500 text-[#0A1628] font-bold py-3 rounded-xl hover:shadow-lg hover:shadow-green-500/25 transition-all flex items-center justify-center gap-2"
                >
                  <Unlock className="w-5 h-5" />
                  Confirm & Release Escrow
                </button>
              )}

              {myConfirm && !partnerConfirmed && (
                <div className="text-center py-4">
                  <Loader2 className="w-6 h-6 text-green-400 animate-spin mx-auto mb-2" />
                  <p className="text-gray-400 text-sm">Waiting for {matchedUser?.name} to confirm...</p>
                  <p className="text-gray-600 text-xs mt-1">This page auto-updates</p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function TransactionPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#0A1628] text-white flex items-center justify-center">Loading...</div>}>
      <TransactionPageContent />
    </Suspense>
  );
}
