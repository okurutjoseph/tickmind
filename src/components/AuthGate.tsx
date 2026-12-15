"use client";

import { useEffect, useState, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { getSupabase } from "@/lib/supabase";

type Status = "loading" | "in" | "out";

/**
 * Client-side route guard (the app is a static export, so there is no server/proxy to redirect).
 * Signed-out visitors are sent to /login; signed-in visitors are kept off /login.
 * Real data protection must still come from Row Level Security in Supabase.
 */
export function AuthGate({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [status, setStatus] = useState<Status>("loading");
  const onLogin = pathname?.startsWith("/login") ?? false;
  // Pages a signed-out visitor may see ("/start" saves a referral code, then forwards to /login).
  const isPublic = onLogin || (pathname?.startsWith("/start") ?? false);

  useEffect(() => {
    let supabase;
    try {
      supabase = getSupabase();
    } catch {
      setStatus("out");
      return;
    }
    supabase.auth.getSession().then(({ data }) => setStatus(data.session ? "in" : "out"));
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => setStatus(session ? "in" : "out"));
    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (status === "out" && !isPublic) router.replace("/login");
    if (status === "in" && onLogin) router.replace("/");
  }, [status, onLogin, isPublic, router]);

  if (status === "loading") return null;
  if (status === "out" && !isPublic) return null;
  if (status === "in" && onLogin) return null;
  return <>{children}</>;
}
