import { getSupabase } from "@/lib/supabase";

export type ReferralStats = {
  code: string;
  referred: number;
  subscribed: number;
  earned: number;
  available: number;
};

export type CashoutMethod = "mobile_money" | "usdt" | "free_months";

export const MIN_CASHOUT = 10;

export async function getReferralStats(): Promise<ReferralStats> {
  const { data, error } = await getSupabase().rpc("get_referral_stats");
  if (error) throw error;
  const row = Array.isArray(data) ? data[0] : data;
  if (!row) throw new Error("No referral data for this account.");
  return {
    code: row.code,
    referred: Number(row.referred),
    subscribed: Number(row.subscribed),
    earned: Number(row.earned),
    available: Number(row.available),
  };
}

export async function requestCashout(method: CashoutMethod): Promise<number> {
  const { data, error } = await getSupabase().rpc("request_cashout", { method });
  if (error) throw error;
  return Number(data);
}

export function referralLink(code: string) {
  const base = process.env.NEXT_PUBLIC_SITE_URL || window.location.origin;
  return `${base.replace(/\/$/, "")}/start?ref=${code}`;
}

export const money = (n: number) => `$${Number.isInteger(n) ? n : n.toFixed(2)}`;

const REF_KEY = "tickmind_ref";
export const saveRef = (code: string) => localStorage.setItem(REF_KEY, code.toLowerCase());
export const readRef = () => localStorage.getItem(REF_KEY);
export const clearRef = () => localStorage.removeItem(REF_KEY);
