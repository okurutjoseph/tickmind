import { getSupabase } from "@/lib/supabase";

export type UserRole = "member" | "admin";
export type UserPlan = "free" | "starter" | "pro" | "auto";

export type Profile = {
  id: string;
  email: string | null;
  full_name: string | null;
  phone: string | null;
  phone_country: string | null;
  role: UserRole;
  plan: UserPlan;
};

export const planLabels: Record<UserPlan, string> = {
  free: "Free",
  starter: "Starter",
  pro: "Pro",
  auto: "Auto-Pilot",
};

const planRank: Record<UserPlan, number> = { free: 0, starter: 1, pro: 2, auto: 3 };

/** True if `plan` is at least `min` (e.g. hasPlan("pro", "starter") === true). */
export function hasPlan(plan: UserPlan, min: UserPlan) {
  return planRank[plan] >= planRank[min];
}

export async function getMyProfile(): Promise<Profile | null> {
  const supabase = getSupabase();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) return null;
  const { data, error } = await supabase
    .from("profiles")
    .select("id, email, full_name, phone, phone_country, role, plan")
    .eq("id", auth.user.id)
    .single();
  if (error) throw error;
  return data as Profile;
}
