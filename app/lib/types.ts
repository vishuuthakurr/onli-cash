export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  kycVerified: boolean;
  rating: number;
  totalExchanges: number;
  joinedDate: string;
  lat: number;
  lng: number;
}

export type ExchangeType = "need_cash" | "need_digital";

export interface ExchangeRequest {
  id: string;
  userId: string;
  type: ExchangeType;
  amount: number;
  status: "open" | "matched" | "in_progress" | "completed" | "cancelled";
  matchedWith?: string;
  createdAt: string;
  safeZone?: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
  read: boolean;
}

export interface Chat {
  id: string;
  participants: string[];
  messages: ChatMessage[];
  requestId: string;
  createdAt: string;
}

export interface Transaction {
  id: string;
  requestId: string;
  buyerId: string;
  sellerId: string;
  amount: number;
  status: "escrow_locked" | "meeting_scheduled" | "cash_exchanged" | "confirmed" | "released" | "disputed";
  escrowLockedAt?: string;
  meetingTime?: string;
  meetingLocation?: string;
  confirmedBy: string[];
  createdAt: string;
}

export interface SafeZone {
  id: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
  type: "bank" | "police" | "store" | "atm";
  hasCCTV: boolean;
}
