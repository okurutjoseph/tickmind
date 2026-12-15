"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { saveRef } from "@/lib/referral";

/** Landing for referral links: /start?ref=CODE. Remembers the code, then sends the visitor to sign up. */
export default function StartPage() {
  const router = useRouter();
  useEffect(() => {
    const ref = new URLSearchParams(window.location.search).get("ref");
    if (ref && /^[a-z0-9]{4,16}$/i.test(ref)) saveRef(ref);
    router.replace("/login");
  }, [router]);
  return null;
}
