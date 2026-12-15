"use client";

import { useEffect, useState } from "react";
import { getSupabase } from "@/lib/supabase";
import { getMyProfile, type Profile } from "@/lib/profile";

/** Current user's profile (role + plan). `loading` is true until the first fetch settles. */
export function useProfile() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const load = () =>
      getMyProfile()
        .then((p) => !cancelled && setProfile(p))
        .catch(() => !cancelled && setProfile(null))
        .finally(() => !cancelled && setLoading(false));
    load();
    const {
      data: { subscription },
    } = getSupabase().auth.onAuthStateChange(() => void load());
    return () => {
      cancelled = true;
      subscription.unsubscribe();
    };
  }, []);

  return {
    profile,
    loading,
    isAdmin: profile?.role === "admin",
    plan: profile?.plan ?? "free",
  };
}
