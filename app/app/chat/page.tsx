"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Zap,
  ArrowLeft,
  Send,
  Phone,
  MoreVertical,
  Shield,
  Star,
  MapPin,
} from "lucide-react";
import {
  getCurrentUser,
  initDB,
  getChatsForUser,
  getChatById,
  sendMessage,
  getUserById,
  formatCurrency,
  timeAgo,
} from "../../lib/store";
import type { Chat } from "../../lib/types";

export default function ChatPage() {
  const router = useRouter();
  const [user, setUser] = useState<ReturnType<typeof getCurrentUser>>(null);
  const [chats, setChats] = useState<Chat[]>([]);
  const [selectedChat, setSelectedChat] = useState<Chat | null>(null);
  const [newMessage, setNewMessage] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    initDB();
    const u = getCurrentUser();
    if (!u) {
      router.push("/app");
      return;
    }
    setUser(u);
    const userChats = getChatsForUser(u.id);
    setChats(userChats);

    if (userChats.length > 0 && !selectedChat) {
      setSelectedChat(userChats[0]);
    }
  }, [router]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [selectedChat?.messages.length]);

  if (!user) return null;

  const handleSend = () => {
    if (!newMessage.trim() || !selectedChat) return;
    sendMessage(selectedChat.id, user.id, newMessage.trim());
    setNewMessage("");
    // Refresh
    const updated = getChatById(selectedChat.id);
    if (updated) {
      setSelectedChat(updated);
      setChats(getChatsForUser(user.id));
    }
  };

  const getOtherUser = (chat: Chat) => {
    const otherId = chat.participants.find((p) => p !== user.id);
    return otherId ? getUserById(otherId) : null;
  };

  return (
    <div className="min-h-screen bg-[#0A1628] flex flex-col">
      {!selectedChat ? (
        /* Chat List */
        <>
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
                <span className="text-lg font-bold text-white">Messages</span>
              </div>
            </div>
          </nav>

          <div className="max-w-3xl mx-auto w-full flex-1">
            {chats.length === 0 ? (
              <div className="flex items-center justify-center h-96">
                <div className="text-center">
                  <div className="text-gray-500 text-4xl mb-3">💬</div>
                  <p className="text-gray-400 text-sm">
                    No chats yet. Match with someone to start chatting!
                  </p>
                  <Link
                    href="/app/exchange"
                    className="inline-flex items-center gap-2 mt-4 px-5 py-2 bg-green-500/10 text-green-400 rounded-full text-sm font-semibold hover:bg-green-500/20 transition-colors"
                  >
                    Find a Match
                  </Link>
                </div>
              </div>
            ) : (
              <div className="divide-y divide-white/5">
                {chats.map((chat) => {
                  const other = getOtherUser(chat);
                  if (!other) return null;
                  const lastMsg = chat.messages[chat.messages.length - 1];
                  return (
                    <button
                      key={chat.id}
                      onClick={() => setSelectedChat(chat)}
                      className="w-full px-4 py-4 flex items-center gap-3 hover:bg-white/[0.02] transition-colors text-left"
                    >
                      <img
                        src={other.avatar}
                        alt={other.name}
                        className="w-12 h-12 rounded-full bg-white/10"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1.5">
                            <p className="text-white font-semibold text-sm truncate">
                              {other.name}
                            </p>
                            {other.kycVerified && (
                              <Shield className="w-3.5 h-3.5 text-green-400 flex-shrink-0" />
                            )}
                          </div>
                          <span className="text-gray-500 text-xs">
                            {lastMsg ? timeAgo(lastMsg.timestamp) : ""}
                          </span>
                        </div>
                        <p className="text-gray-500 text-xs truncate mt-0.5">
                          {lastMsg
                            ? lastMsg.senderId === user.id
                              ? `You: ${lastMsg.text}`
                              : lastMsg.text
                            : "Start a conversation..."}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </>
      ) : (
        /* Chat Window */
        <>
          <nav className="sticky top-0 z-50 bg-[#0A1628]/90 backdrop-blur-xl border-b border-white/5">
            <div className="max-w-3xl mx-auto px-4 py-3 flex items-center gap-3">
              <button
                onClick={() => setSelectedChat(null)}
                className="p-2 rounded-lg hover:bg-white/5 transition-colors text-gray-400"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              {(() => {
                const other = getOtherUser(selectedChat);
                if (!other) return null;
                return (
                  <div className="flex items-center gap-3 flex-1">
                    <img
                      src={other.avatar}
                      alt={other.name}
                      className="w-9 h-9 rounded-full bg-white/10"
                    />
                    <div>
                      <div className="flex items-center gap-1.5">
                        <p className="text-white font-semibold text-sm">{other.name}</p>
                        {other.kycVerified && <Shield className="w-3.5 h-3.5 text-green-400" />}
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <span className="flex items-center gap-0.5 text-amber-400">
                          <Star className="w-2.5 h-2.5 fill-current" />
                          {other.rating > 0 ? other.rating.toFixed(1) : "New"}
                        </span>
                        <span className="text-gray-500">
                          {other.totalExchanges} exchanges
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })()}
              <div className="flex items-center gap-1">
                <button className="p-2 rounded-lg hover:bg-white/5 transition-colors text-gray-400">
                  <Phone className="w-5 h-5" />
                </button>
                <button className="p-2 rounded-lg hover:bg-white/5 transition-colors text-gray-400">
                  <MoreVertical className="w-5 h-5" />
                </button>
              </div>
            </div>
          </nav>

          {/* Safety Banner */}
          <div className="bg-green-500/5 border-b border-green-500/10">
            <div className="max-w-3xl mx-auto px-4 py-2 flex items-center gap-2 text-green-400 text-xs">
              <Shield className="w-3.5 h-3.5" />
              <span>
                Messages are encrypted. Meet only at Safe Exchange Zones. Never share personal info.
              </span>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-4 max-w-3xl mx-auto w-full">
            {selectedChat.messages.length === 0 && (
              <div className="text-center py-8">
                <div className="bg-[#111D33] border border-white/5 rounded-xl p-4 inline-block">
                  <p className="text-gray-400 text-xs">
                    🔒 End-to-end encrypted. Messages auto-delete after 24 hours.
                  </p>
                </div>
                <p className="text-gray-500 text-xs mt-4">
                  Say hello and coordinate your exchange meeting!
                </p>
              </div>
            )}

            <div className="space-y-3">
              {selectedChat.messages.map((msg) => {
                const isMe = msg.senderId === user.id;
                return (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${isMe ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[75%] rounded-2xl px-4 py-2.5 ${
                        isMe
                          ? "bg-green-500/20 text-white rounded-br-sm"
                          : "bg-[#111D33] text-gray-200 rounded-bl-sm"
                      }`}
                    >
                      <p className="text-sm">{msg.text}</p>
                      <p className="text-[10px] mt-1 opacity-50">
                        {new Date(msg.timestamp).toLocaleTimeString("en-US", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* Input */}
          <div className="border-t border-white/5 bg-[#0A1628] px-4 py-3">
            <div className="max-w-3xl mx-auto flex items-center gap-3">
              <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder="Type a message..."
                className="flex-1 bg-[#111D33] border border-white/10 rounded-xl px-4 py-2.5 text-white placeholder-gray-600 focus:border-green-500/50 focus:outline-none transition-colors text-sm"
              />
              <button
                onClick={handleSend}
                disabled={!newMessage.trim()}
                className="w-10 h-10 rounded-xl bg-gradient-to-r from-green-400 to-emerald-500 flex items-center justify-center text-[#0A1628] disabled:opacity-30 transition-opacity"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
