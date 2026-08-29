import { User, ExchangeRequest, Chat, ChatMessage, Transaction, SafeZone } from "./types";

// Simulated nearby location (Delhi)
const BASE_LAT = 28.6139;
const BASE_LNG = 77.209;

const AVATARS = [
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Rahul",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Priya",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Amit",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Neha",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Vikram",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Sonia",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Deepak",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Kavita",
];

const MOCK_USERS: User[] = [
  { id: "user1", name: "Rahul Sharma", email: "rahul@example.com", phone: "+919876543210", avatar: AVATARS[0], kycVerified: true, rating: 4.8, totalExchanges: 23, joinedDate: "2026-01-15", lat: BASE_LAT + 0.002, lng: BASE_LNG + 0.001 },
  { id: "user2", name: "Priya Patel", email: "priya@example.com", phone: "+919876543211", avatar: AVATARS[1], kycVerified: true, rating: 4.9, totalExchanges: 45, joinedDate: "2025-11-20", lat: BASE_LAT - 0.001, lng: BASE_LNG + 0.003 },
  { id: "user3", name: "Amit Kumar", email: "amit@example.com", phone: "+919876543212", avatar: AVATARS[2], kycVerified: true, rating: 4.6, totalExchanges: 12, joinedDate: "2026-03-10", lat: BASE_LAT + 0.003, lng: BASE_LNG - 0.002 },
  { id: "user4", name: "Neha Gupta", email: "neha@example.com", phone: "+919876543213", avatar: AVATARS[3], kycVerified: true, rating: 5.0, totalExchanges: 67, joinedDate: "2025-09-05", lat: BASE_LAT - 0.003, lng: BASE_LNG - 0.001 },
  { id: "user5", name: "Vikram Singh", email: "vikram@example.com", phone: "+919876543214", avatar: AVATARS[4], kycVerified: false, rating: 4.2, totalExchanges: 5, joinedDate: "2026-07-01", lat: BASE_LAT + 0.001, lng: BASE_LNG + 0.002 },
  { id: "user6", name: "Sonia Reddy", email: "sonia@example.com", phone: "+919876543215", avatar: AVATARS[5], kycVerified: true, rating: 4.7, totalExchanges: 31, joinedDate: "2026-02-14", lat: BASE_LAT - 0.002, lng: BASE_LNG + 0.001 },
];

const MOCK_REQUESTS: ExchangeRequest[] = [
  { id: "req1", userId: "user1", type: "need_cash", amount: 5000, status: "open", createdAt: new Date(Date.now() - 300000).toISOString() },
  { id: "req2", userId: "user2", type: "need_digital", amount: 3000, status: "open", createdAt: new Date(Date.now() - 600000).toISOString() },
  { id: "req3", userId: "user3", type: "need_cash", amount: 10000, status: "open", createdAt: new Date(Date.now() - 900000).toISOString() },
  { id: "req4", userId: "user4", type: "need_digital", amount: 2000, status: "open", createdAt: new Date(Date.now() - 1200000).toISOString() },
  { id: "req5", userId: "user5", type: "need_cash", amount: 8000, status: "open", createdAt: new Date(Date.now() - 1500000).toISOString() },
  { id: "req6", userId: "user6", type: "need_digital", amount: 7000, status: "open", createdAt: new Date(Date.now() - 1800000).toISOString() },
];

const MOCK_SAFE_ZONES: SafeZone[] = [
  { id: "sz1", name: "SBI Main Branch", address: "123 MG Road, Connaught Place", lat: BASE_LAT + 0.001, lng: BASE_LNG + 0.001, type: "bank", hasCCTV: true },
  { id: "sz2", name: "Kotak Mahindra ATM", address: "45 Janpath", lat: BASE_LAT - 0.001, lng: BASE_LNG + 0.002, type: "atm", hasCCTV: true },
  { id: "sz3", name: "Khan Market Police Chowki", address: "Khan Market", lat: BASE_LAT + 0.002, lng: BASE_LNG - 0.001, type: "police", hasCCTV: true },
  { id: "sz4", name: "Reliance Fresh", address: "78 Barakhamba Road", lat: BASE_LAT - 0.002, lng: BASE_LNG - 0.002, type: "store", hasCCTV: true },
  { id: "sz5", name: "HDFC Bank Branch", address: "34 Nehru Place", lat: BASE_LAT + 0.003, lng: BASE_LNG + 0.003, type: "bank", hasCCTV: true },
  { id: "sz6", name: "Fortis Hospital Security Desk", address: "Shalimar Bagh", lat: BASE_LAT - 0.003, lng: BASE_LNG + 0.001, type: "store", hasCCTV: true },
];

// ---- localStorage helpers ----
function getStore<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(`onlicash_${key}`);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function setStore<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  localStorage.setItem(`onlicash_${key}`, JSON.stringify(value));
}

// ---- Public API ----

export function initDB() {
  if (typeof window === "undefined") return;
  if (!localStorage.getItem("onlicash_initialized")) {
    setStore("users", MOCK_USERS);
    setStore("requests", MOCK_REQUESTS);
    setStore("chats", [] as Chat[]);
    setStore("transactions", [] as Transaction[]);
    setStore("safe_zones", MOCK_SAFE_ZONES);
    localStorage.setItem("onlicash_initialized", "true");
  }
}

export function resetDB() {
  if (typeof window === "undefined") return;
  localStorage.removeItem("onlicash_initialized");
  localStorage.removeItem("onlicash_users");
  localStorage.removeItem("onlicash_requests");
  localStorage.removeItem("onlicash_chats");
  localStorage.removeItem("onlicash_transactions");
  localStorage.removeItem("onlicash_safe_zones");
  localStorage.removeItem("onlicash_current_user");
  initDB();
}

// Auth
export function getCurrentUser(): User | null {
  return getStore<User | null>("current_user", null);
}

export function setCurrentUser(user: User | null) {
  setStore("current_user", user);
}

export function registerUser(name: string, email: string, phone: string): User {
  const users = getStore<User[]>("users", MOCK_USERS);
  const newUser: User = {
    id: `user_${Date.now()}`,
    name,
    email,
    phone,
    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name.split(" ")[0]}`,
    kycVerified: false,
    rating: 0,
    totalExchanges: 0,
    joinedDate: new Date().toISOString().split("T")[0],
    lat: BASE_LAT + (Math.random() - 0.5) * 0.006,
    lng: BASE_LNG + (Math.random() - 0.5) * 0.006,
  };
  users.push(newUser);
  setStore("users", users);
  setCurrentUser(newUser);
  return newUser;
}

export function loginUser(email: string): User | null {
  const users = getStore<User[]>("users", MOCK_USERS);
  const user = users.find((u) => u.email === email);
  if (user) {
    setCurrentUser(user);
    return user;
  }
  return null;
}

export function logoutUser() {
  setCurrentUser(null);
}

// Users
export function getAllUsers(): User[] {
  return getStore<User[]>("users", MOCK_USERS);
}

export function getUserById(id: string): User | undefined {
  return getStore<User[]>("users", MOCK_USERS).find((u) => u.id === id);
}

export function verifyKYC(userId: string) {
  const users = getStore<User[]>("users", MOCK_USERS);
  const user = users.find((u) => u.id === userId);
  if (user) {
    user.kycVerified = true;
    setStore("users", users);
    const current = getCurrentUser();
    if (current?.id === userId) {
      current.kycVerified = true;
      setCurrentUser(current);
    }
  }
}

// Requests
export function getAllRequests(): ExchangeRequest[] {
  return getStore<ExchangeRequest[]>("requests", MOCK_REQUESTS);
}

export function getOpenRequests(): ExchangeRequest[] {
  return getAllRequests().filter((r) => r.status === "open");
}

export function getUserRequests(userId: string): ExchangeRequest[] {
  return getAllRequests().filter((r) => r.userId === userId);
}

export function createRequest(type: "need_cash" | "need_digital", amount: number): ExchangeRequest {
  const user = getCurrentUser();
  if (!user) throw new Error("Not logged in");
  const requests = getAllRequests();
  const newReq: ExchangeRequest = {
    id: `req_${Date.now()}`,
    userId: user.id,
    type,
    amount,
    status: "open",
    createdAt: new Date().toISOString(),
  };
  requests.push(newReq);
  setStore("requests", requests);
  return newReq;
}

export function matchRequest(requestId: string, matchedUserId: string, safeZoneId: string) {
  const currentUser = getCurrentUser();
  const requests = getAllRequests();
  const req = requests.find((r) => r.id === requestId);
  if (req && currentUser) {
    req.status = "matched";
    req.matchedWith = matchedUserId;
    req.safeZone = safeZoneId;
    setStore("requests", requests);
    // Auto-create a chat between the two users
    getOrCreateChat(currentUser.id, matchedUserId, requestId);
    // Auto-create a transaction (escrow locked)
    const buyerId = req.type === "need_digital" ? matchedUserId : currentUser.id;
    const sellerId = req.type === "need_cash" ? matchedUserId : currentUser.id;
    createTransaction(requestId, buyerId, sellerId, req.amount);
  }
}

export function completeRequest(requestId: string) {
  const requests = getAllRequests();
  const req = requests.find((r) => r.id === requestId);
  if (req) {
    req.status = "completed";
    setStore("requests", requests);
  }
}

export function cancelRequest(requestId: string) {
  const requests = getAllRequests();
  const req = requests.find((r) => r.id === requestId);
  if (req) {
    req.status = "cancelled";
    setStore("requests", requests);
  }
}

// Matching
export function findMatches(requestId: string): { user: User; request: ExchangeRequest; distance: number }[] {
  const currentUser = getCurrentUser();
  if (!currentUser) return [];
  const req = getAllRequests().find((r) => r.id === requestId);
  if (!req) return [];

  const oppositeType = req.type === "need_cash" ? "need_digital" : "need_cash";
  const openRequests = getOpenRequests().filter(
    (r) => r.id !== requestId && r.type === oppositeType && r.userId !== currentUser.id
  );

  const results: { user: User; request: ExchangeRequest; distance: number }[] = [];
  const users = getStore<User[]>("users", MOCK_USERS);

  for (const r of openRequests) {
    const user = users.find((u) => u.id === r.userId);
    if (user) {
      const dist = haversine(currentUser.lat, currentUser.lng, user.lat, user.lng);
      if (dist <= 500) {
        results.push({ user, request: r, distance: Math.round(dist) });
      }
    }
  }

  return results.sort((a, b) => a.distance - b.distance);
}

// Haversine distance in meters
function haversine(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371000;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

// Chat
export function getOrCreateChat(userId1: string, userId2: string, requestId: string): Chat {
  const chats = getStore<Chat[]>("chats", []);
  let chat = chats.find(
    (c) => c.participants.includes(userId1) && c.participants.includes(userId2) && c.requestId === requestId
  );
  if (!chat) {
    chat = {
      id: `chat_${Date.now()}`,
      participants: [userId1, userId2],
      messages: [],
      requestId,
      createdAt: new Date().toISOString(),
    };
    chats.push(chat);
    setStore("chats", chats);
  }
  return chat;
}

export function getChatsForUser(userId: string): Chat[] {
  return getStore<Chat[]>("chats", []).filter((c) => c.participants.includes(userId));
}

export function getChatById(chatId: string): Chat | undefined {
  return getStore<Chat[]>("chats", []).find((c) => c.id === chatId);
}

export function sendMessage(chatId: string, senderId: string, text: string) {
  const chats = getStore<Chat[]>("chats", []);
  const chat = chats.find((c) => c.id === chatId);
  if (chat) {
    const msg: ChatMessage = {
      id: `msg_${Date.now()}`,
      senderId,
      text,
      timestamp: new Date().toISOString(),
      read: false,
    };
    chat.messages.push(msg);
    setStore("chats", chats);
  }
}

// Transactions
export function createTransaction(requestId: string, buyerId: string, sellerId: string, amount: number): Transaction {
  const txns = getStore<Transaction[]>("transactions", []);
  const txn: Transaction = {
    id: `txn_${Date.now()}`,
    requestId,
    buyerId,
    sellerId,
    amount,
    status: "escrow_locked",
    escrowLockedAt: new Date().toISOString(),
    confirmedBy: [],
    createdAt: new Date().toISOString(),
  };
  txns.push(txn);
  setStore("transactions", txns);
  return txn;
}

export function getTransactionByRequestId(requestId: string): Transaction | undefined {
  return getStore<Transaction[]>("transactions", []).find((t) => t.requestId === requestId);
}

export function getTransactionsForUser(userId: string): Transaction[] {
  return getStore<Transaction[]>("transactions", []).filter(
    (t) => t.buyerId === userId || t.sellerId === userId
  );
}

export function getTransactionById(txnId: string): Transaction | undefined {
  return getStore<Transaction[]>("transactions", []).find((t) => t.id === txnId);
}

export function scheduleMeeting(txnId: string, location: string, time: string) {
  const txns = getStore<Transaction[]>("transactions", []);
  const txn = txns.find((t) => t.id === txnId);
  if (txn) {
    txn.status = "meeting_scheduled";
    txn.meetingLocation = location;
    txn.meetingTime = time;
    setStore("transactions", txns);
  }
}

export function advanceTransactionStep(txnId: string, targetStatus: Transaction["status"]) {
  const txns = getStore<Transaction[]>("transactions", []);
  const txn = txns.find((t) => t.id === txnId);
  if (txn) {
    txn.status = targetStatus;
    setStore("transactions", txns);
  }
}

export function confirmTransaction(txnId: string, userId: string): boolean {
  const txns = getStore<Transaction[]>("transactions", []);
  const txn = txns.find((t) => t.id === txnId);
  if (txn && !txn.confirmedBy.includes(userId)) {
    txn.confirmedBy.push(userId);
    if (txn.confirmedBy.length >= 2) {
      txn.status = "released";
    } else {
      txn.status = "confirmed";
    }
    setStore("transactions", txns);
    return true;
  }
  return false;
}

// Safe Zones
export function getSafeZones(): SafeZone[] {
  return getStore<SafeZone[]>("safe_zones", MOCK_SAFE_ZONES);
}

// Utility
export function formatCurrency(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function timeAgo(dateStr: string): string {
  const now = Date.now();
  const then = new Date(dateStr).getTime();
  const diff = Math.floor((now - then) / 1000);
  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}
