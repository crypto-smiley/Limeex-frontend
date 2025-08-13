import axios from "axios";
export const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:8000";
export const api = axios.create({ baseURL: API_BASE });

export async function getOrderbook(symbol: string) {
  const { data } = await api.get("/orderbook", { params: { symbol } });
  return data;
}

export async function getTrades(symbol: string) {
  const { data } = await api.get("/trades", { params: { symbol } });
  return data;
}

export async function getBalances(address: string) {
  const { data } = await api.get(`/balances/${address}`);
  return data;
}

export async function deposit(user_address: string, asset: string, amount: number, message: string, signature: string) {
  const { data } = await api.post("/balances/deposit", { user_address, asset, amount, message, signature });
  return data;
}

export async function placeOrder(payload: {
  symbol: string; side: "buy"|"sell"; type: "limit"|"market"; quantity: number; price?: number; user_address: string;
}) {
  const { data } = await api.post("/orders", payload);
  return data;
}