"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Zap,
  Banknote,
  Smartphone,
  ArrowLeft,
  MapPin,
  Shield,
  Star,
  ArrowRight,
  CheckCircle2,
  Search,
} from "lucide-react";
import {
  getCurrentUser,
  initDB,
  createRequest,
  findMatches,
  matchRequest,
  getSafeZones,
  formatCurrency,
} from "../../lib/store";
import type { User, ExchangeRequest, SafeZone } from "../../lib/types";

function ExchangePageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const matchId = searchParams.get("match");

  const [step, setStep] = useState<"choose" | "amount" | "matches" | "safeszone" | "done">(
    matchId ? "matches" : "choose"
  );
  const [exchangeType, setExchangeType] = useState<"need_cash" | "need_digital">("need_cash");
  const [amount, setAmount] = useState("");
  const [matches, setMatches] = useState<{ user: User; request: ExchangeRequest; distance: number }[]>([]);
  const [safeZones, setSafeZones] = useState<SafeZone[]>([]);
  const [selectedMatch, setSelectedMatch] = useState<{ user: User; request: ExchangeRequest; distance: number } | null>(null);
  const [selectedZone, setSelectedZone] = useState<SafeZone | null>(null);
  const [createdRequestId, setCreatedRequestId] = useState<string | null>(null);

  useEffect(() => {
    initDB();
    if (!getCurrentUser()) {
      router.push("/app");
      return;
    }
    setSafeZones(getSafeZones());

    if (matchId) {
      // Find matches for the given request
      const results = findMatches(matchId);
      setMatches(results);
      setSelectedMatch(results[0] || null);
    }
  }, [router, matchId]);

  const handleCreateRequest = () => {
    const amt = parseInt(amount);
    if (isNaN(amt) || amt < 100 || amt > 10000) return;

    const req = createRequest(exchangeType, amt);
    setCreatedRequestId(req.id);

    // Find matches
    const results = findMatches(req.id);
    setMatches(results);
    setStep("matches");
  };

  const handleAcceptMatch = (match: { user: User; request: ExchangeRequest; distance: number }) => {
    setSelectedMatch(match);
    setStep("safeszone");
  };

  const handleConfirmExchange = () => {
    if (!selectedMatch || !selectedZone || !createdRequestId) return;
    matchRequest(createdRequestId, selectedMatch.user.id, selectedZone.id);
    setStep("done");
  };

  const autoFindMatch = () => {
    if (matchId) {
      const results = findMatches(matchId);
      setMatches(results);
      setStep("matches");
    }
  };

  return (
    <div className="min-h-screen bg-[#0A1628]">
      {/* Top Bar */}
      <nav className="sticky top-0 z-50 bg-[#0A1628]/90 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center gap-3">
          <button
            onClick={() => (step === "choose" ? router.push("/app/dashboard") : setStep("choose"))}
            className="p-2 rounded-lg hover:bg-white/5 transition-colors text-gray-400"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center">
              <Zap className="w-4 h-4 text-[#0A1628]" strokeWidth={3} />
            </div>
            <span className="text-lg font-bold text-white">
              New Exchange
            </span>
          </div>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto px-4 py-6">
        <AnimatePresence mode="wait">
          {/* Step 1: Choose Type */}
          {step === "choose" && (
            <motion.div
              key="choose"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <h2 className="text-2xl font-bold text-white mb-2">What do you need?</h2>
              <p className="text-gray-400 text-sm mb-8">
                Choose whether you want physical cash or digital money
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                <button
                  onClick={() => setExchangeType("need_cash")}
                  className={`p-6 rounded-2xl border-2 text-left transition-all ${
                    exchangeType === "need_cash"
                      ? "border-green-500 bg-green-500/10"
                      : "border-white/10 bg-[#111D33] hover:border-white/20"
                  }`}
                >
                  <div className="w-14 h-14 rounded-xl bg-green-500/20 flex items-center justify-center mb-4">
                    <Banknote className="w-7 h-7 text-green-400" />
                  </div>
                  <h3 className="text-white font-bold text-lg mb-1">Need Cash</h3>
                  <p className="text-gray-400 text-sm">
                    You have digital money (UPI) but need physical cash
                  </p>
                </button>

                <button
                  onClick={() => setExchangeType("need_digital")}
                  className={`p-6 rounded-2xl border-2 text-left transition-all ${
                    exchangeType === "need_digital"
                      ? "border-green-500 bg-green-500/10"
                      : "border-white/10 bg-[#111D33] hover:border-white/20"
                  }`}
                >
                  <div className="w-14 h-14 rounded-xl bg-blue-500/20 flex items-center justify-center mb-4">
                    <Smartphone className="w-7 h-7 text-blue-400" />
                  </div>
                  <h3 className="text-white font-bold text-lg mb-1">Need Digital</h3>
                  <p className="text-gray-400 text-sm">
                    You have physical cash but need UPI/digital money
                  </p>
                </button>
              </div>

              <button
                onClick={() => setStep("amount")}
                className="w-full bg-gradient-to-r from-green-400 to-emerald-500 text-[#0A1628] font-bold py-3 rounded-xl hover:shadow-lg hover:shadow-green-500/25 transition-all flex items-center justify-center gap-2"
              >
                Continue
                <ArrowRight className="w-5 h-5" />
              </button>
            </motion.div>
          )}

          {/* Step 2: Enter Amount */}
          {step === "amount" && (
            <motion.div
              key="amount"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <h2 className="text-2xl font-bold text-white mb-2">
                How much {exchangeType === "need_cash" ? "cash" : "digital money"} do you need?
              </h2>
              <p className="text-gray-400 text-sm mb-8">
                Enter amount (min ₹100, max ₹10,000 per transaction)
              </p>

              <div className="bg-[#111D33] border border-white/5 rounded-2xl p-6 mb-6">
                <div className="text-center">
                  <span className="text-gray-500 text-4xl font-light">₹</span>
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="5000"
                    min="100"
                    max="10000"
                    className="bg-transparent text-5xl font-bold text-white text-center w-full outline-none mt-2 placeholder-gray-700 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                  />
                </div>

                {/* Quick amounts */}
                <div className="flex gap-2 justify-center mt-6">
                  {[1000, 2000, 5000, 10000].map((amt) => (
                    <button
                      key={amt}
                      onClick={() => setAmount(amt.toString())}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                        amount === amt.toString()
                          ? "bg-green-500/20 text-green-400 border border-green-500/30"
                          : "bg-white/5 text-gray-400 hover:bg-white/10"
                      }`}
                    >
                      ₹{amt.toLocaleString("en-IN")}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={handleCreateRequest}
                disabled={!amount || parseInt(amount) < 100 || parseInt(amount) > 10000}
                className="w-full bg-gradient-to-r from-green-400 to-emerald-500 text-[#0A1628] font-bold py-3 rounded-xl hover:shadow-lg hover:shadow-green-500/25 transition-all disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <Search className="w-5 h-5" />
                Find Matches
              </button>
            </motion.div>
          )}

          {/* Step 3: Matches Found */}
          {step === "matches" && (
            <motion.div
              key="matches"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <h2 className="text-2xl font-bold text-white mb-2">
                {matches.length > 0 ? `${matches.length} Match${matches.length > 1 ? "es" : ""} Found!` : "No Matches Found"}
              </h2>
              <p className="text-gray-400 text-sm mb-6">
                {matches.length > 0
                  ? "These people nearby want the opposite of what you need"
                  : "Try a different amount or check back later"}
              </p>

              {matches.length === 0 ? (
                <div className="bg-[#111D33] border border-white/5 rounded-xl p-8 text-center">
                  <div className="text-gray-500 text-4xl mb-3">🔍</div>
                  <p className="text-gray-400 text-sm mb-4">
                    No one nearby is looking for the opposite exchange right now.
                  </p>
                  <Link
                    href="/app/dashboard"
                    className="inline-flex items-center gap-2 px-5 py-2 bg-green-500/10 text-green-400 rounded-full text-sm font-semibold hover:bg-green-500/20 transition-colors"
                  >
                    Back to Dashboard
                  </Link>
                </div>
              ) : (
                <div className="space-y-3 mb-6">
                  {matches.map((m, i) => (
                    <motion.div
                      key={m.request.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      onClick={() => handleAcceptMatch(m)}
                      className={`bg-[#111D33] border rounded-xl p-4 cursor-pointer transition-all ${
                        selectedMatch?.request.id === m.request.id
                          ? "border-green-500/50 bg-green-500/5"
                          : "border-white/5 hover:border-green-500/30"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <img
                            src={m.user.avatar}
                            alt={m.user.name}
                            className="w-12 h-12 rounded-full bg-white/10"
                          />
                          <div>
                            <div className="flex items-center gap-2">
                              <p className="text-white font-semibold">{m.user.name}</p>
                              {m.user.kycVerified && (
                                <Shield className="w-4 h-4 text-green-400" />
                              )}
                            </div>
                            <div className="flex items-center gap-3 mt-0.5 text-xs">
                              <span className="flex items-center gap-1 text-amber-400">
                                <Star className="w-3 h-3 fill-current" />
                                {m.user.rating > 0 ? m.user.rating.toFixed(1) : "New"}
                              </span>
                              <span className="flex items-center gap-1 text-gray-400">
                                <MapPin className="w-3 h-3" />
                                {m.distance}m away
                              </span>
                              <span className="text-gray-500">
                                {m.user.totalExchanges} exchanges
                              </span>
                            </div>
                            <p className="text-gray-400 text-xs mt-1">
                              Wants {formatCurrency(m.request.amount)} •{" "}
                              {m.request.type === "need_cash" ? "needs cash" : "has cash"}
                            </p>
                          </div>
                        </div>
                        <CheckCircle2
                          className={`w-6 h-6 ${
                            selectedMatch?.request.id === m.request.id
                              ? "text-green-400"
                              : "text-gray-600"
                          }`}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}

              {matches.length > 0 && (
                <button
                  onClick={() => {
                    if (!selectedMatch && matches.length > 0) {
                      setSelectedMatch(matches[0]);
                    }
                    setStep("safeszone");
                  }}
                  className="w-full bg-gradient-to-r from-green-400 to-emerald-500 text-[#0A1628] font-bold py-3 rounded-xl hover:shadow-lg hover:shadow-green-500/25 transition-all flex items-center justify-center gap-2"
                >
                  Choose Meeting Point
                  <ArrowRight className="w-5 h-5" />
                </button>
              )}
            </motion.div>
          )}

          {/* Step 4: Choose Safe Zone */}
          {step === "safeszone" && (
            <motion.div
              key="safezone"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <h2 className="text-2xl font-bold text-white mb-2">Choose Safe Zone</h2>
              <p className="text-gray-400 text-sm mb-6">
                All zones are CCTV-monitored for your safety
              </p>

              <div className="space-y-3 mb-6">
                {safeZones.map((zone) => (
                  <button
                    key={zone.id}
                    onClick={() => setSelectedZone(zone)}
                    className={`w-full bg-[#111D33] border rounded-xl p-4 text-left transition-all ${
                      selectedZone?.id === zone.id
                        ? "border-green-500/50 bg-green-500/5"
                        : "border-white/5 hover:border-green-500/30"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center">
                          <MapPin className="w-5 h-5 text-green-400" />
                        </div>
                        <div>
                          <p className="text-white font-semibold text-sm">{zone.name}</p>
                          <p className="text-gray-500 text-xs">{zone.address}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="px-2 py-0.5 bg-green-500/10 text-green-400 text-[10px] rounded-full uppercase font-semibold">
                              {zone.type}
                            </span>
                            {zone.hasCCTV && (
                              <span className="px-2 py-0.5 bg-blue-500/10 text-blue-400 text-[10px] rounded-full uppercase font-semibold">
                                📹 CCTV
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                      <div
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                          selectedZone?.id === zone.id
                            ? "border-green-400 bg-green-400"
                            : "border-gray-600"
                        }`}
                      >
                        {selectedZone?.id === zone.id && (
                          <CheckCircle2 className="w-4 h-4 text-[#0A1628]" />
                        )}
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              <button
                onClick={handleConfirmExchange}
                disabled={!selectedZone}
                className="w-full bg-gradient-to-r from-green-400 to-emerald-500 text-[#0A1628] font-bold py-3 rounded-xl hover:shadow-lg hover:shadow-green-500/25 transition-all disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-5 h-5" />
                Confirm Exchange
              </button>
            </motion.div>
          )}

          {/* Step 5: Done */}
          {step === "done" && (
            <motion.div
              key="done"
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
              <h2 className="text-2xl font-bold text-white mb-2">Exchange Requested!</h2>
              <p className="text-gray-400 text-sm mb-2">
                You&apos;ve been matched with{" "}
                <span className="text-white font-medium">{selectedMatch?.user.name}</span>
              </p>
              <p className="text-gray-500 text-sm mb-8">
                Meeting at {selectedZone?.name}. Start a chat to coordinate.
              </p>

              <div className="flex flex-col gap-3">
                <Link
                  href="/app/chat"
                  className="w-full bg-gradient-to-r from-green-400 to-emerald-500 text-[#0A1628] font-bold py-3 rounded-xl hover:shadow-lg hover:shadow-green-500/25 transition-all flex items-center justify-center gap-2"
                >
                  💬 Start Chat
                </Link>
                <Link
                  href="/app/dashboard"
                  className="w-full border border-white/20 text-white font-semibold py-3 rounded-xl hover:bg-white/5 transition-all"
                >
                  Back to Dashboard
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function ExchangePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-black text-white flex items-center justify-center">Loading...</div>}>
      <ExchangePageContent />
    </Suspense>
  );
}
