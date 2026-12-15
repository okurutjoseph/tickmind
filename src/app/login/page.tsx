"use client";

import { useEffect, useState, type FormEvent } from "react";
import { AppShell } from "@/components/AppShell";
import { getSupabase } from "@/lib/supabase";
import { countries, flag, guessCountry } from "@/data/countries";
import { clearRef, readRef } from "@/lib/referral";

type Mode = "login" | "signup";

const inputClass =
  "h-8 min-w-0 rounded-[13.6px] border border-input bg-transparent px-2.5 py-1 text-base outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:opacity-50 md:text-sm";

export default function LoginPage() {
  const [mode, setMode] = useState<Mode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [country, setCountry] = useState("US");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    setCountry(guessCountry());
  }, []);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const switchMode = (next: Mode) => {
    setMode(next);
    setError(null);
    setNotice(null);
  };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    setNotice(null);
    try {
      const auth = getSupabase().auth;
      if (mode === "login") {
        const { error } = await auth.signInWithPassword({ email, password });
        if (error) throw error;
        // AuthGate redirects to "/" once the session is set.
      } else {
        const dial = countries.find((c) => c.code === country)?.dial ?? "";
        const digits = phone.replace(/\D/g, "").replace(/^0+/, "");
        const { data, error } = await auth.signUp({
          email,
          password,
          options: {
            data: {
              ...(digits ? { phone: `${dial}${digits}`, phone_country: country } : {}),
              ...(readRef() ? { ref: readRef() } : {}),
            },
          },
        });
        if (error) throw error;
        clearRef();
        if (!data.session) setNotice("Check your email to confirm your account, then log in.");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Try again.");
    } finally {
      setBusy(false);
    }
  }

  async function onForgot() {
    setError(null);
    setNotice(null);
    if (!email) {
      setError("Enter your email above first.");
      return;
    }
    try {
      const { error } = await getSupabase().auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/login`,
      });
      if (error) throw error;
      setNotice("Password reset link sent — check your email.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send reset email.");
    }
  }

  const isLogin = mode === "login";

  return (
    <AppShell>
      <main className="flex-1">
        <div className="flex min-h-dvh flex-col items-center justify-center gap-6 px-6">
          <div className="flex animate-[fade-up_0.4s_ease-out_both] flex-col items-center gap-3 text-center">
            <svg viewBox="0 0 48 48" className="size-10 shrink-0" fill="none" aria-hidden="true">
              <g className="stroke-sky" strokeWidth="2.6" strokeLinecap="round">
                <line x1="11" y1="35" x2="23" y2="25" />
                <line x1="23" y1="25" x2="34" y2="30" />
                <line x1="23" y1="25" x2="39" y2="12" />
                <line x1="34" y1="30" x2="39" y2="12" />
              </g>
              <g className="fill-gold">
                <circle cx="11" cy="35" r="4" />
                <circle cx="23" cy="25" r="4.5" />
                <circle cx="34" cy="30" r="4" />
                <circle cx="39" cy="12" r="5" />
              </g>
            </svg>
            <span className="text-3xl font-semibold tracking-tight">
              Tickmind{" "}
              <span className="bg-gradient-to-r from-gold to-sky bg-clip-text italic text-transparent">
                AI
              </span>
            </span>
            <p className="max-w-xs text-[13px] text-muted-foreground">
              Order-flow gold &amp; forex signals, plus order-flow tools that read your charts.
            </p>
          </div>

          <div className="flex w-full max-w-sm rounded-[19.04px] border border-border bg-card p-1">
            {(["login", "signup"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => switchMode(m)}
                className={`flex-1 rounded-[13.6px] py-2 text-[13px] font-medium transition-colors ${
                  mode === m ? "bg-secondary text-foreground" : "text-muted-foreground"
                }`}
              >
                {m === "login" ? "Log in" : "Create account"}
              </button>
            ))}
          </div>

          <form onSubmit={onSubmit} className="flex w-full max-w-sm flex-col gap-3">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="text-[12px] font-medium text-muted-foreground">
                Email
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="you@email.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`${inputClass} w-full`}
              />
            </div>
            {!isLogin && (
              <div className="flex flex-col gap-1.5">
                <label htmlFor="phone" className="text-[12px] font-medium text-muted-foreground">
                  Mobile number
                </label>
                <div className="flex gap-2">
                  <select
                    aria-label="Country code"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className={`${inputClass} h-9 w-[8.5rem] shrink-0 rounded-full bg-card px-3 text-[12px] md:text-[12px]`}
                  >
                    {countries.map((c) => (
                      <option key={c.code} value={c.code}>
                        {flag(c.code)} {c.dial} · {c.name}
                      </option>
                    ))}
                  </select>
                  <input
                    id="phone"
                    type="tel"
                    autoComplete="tel-national"
                    inputMode="tel"
                    placeholder="700 123 456"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className={`${inputClass} h-9 flex-1 rounded-full px-3.5`}
                  />
                </div>
                <p className="text-[11px] text-muted-foreground">Get your signals &amp; offers by text too.</p>
              </div>
            )}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="password" className="text-[12px] font-medium text-muted-foreground">
                Password
              </label>
              <input
                id="password"
                type="password"
                autoComplete={isLogin ? "current-password" : "new-password"}
                placeholder={isLogin ? "Your password" : "Create a password"}
                required
                minLength={isLogin ? undefined : 6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`${inputClass} w-full`}
              />
            </div>

            {isLogin && (
              <button
                type="button"
                onClick={onForgot}
                className="-mt-1 self-end text-[12px] text-gold underline-offset-2 hover:underline"
              >
                Forgot password?
              </button>
            )}

            {error && (
              <p role="alert" className="text-[12px] text-destructive">
                {error}
              </p>
            )}
            {notice && <p className="text-[12px] text-buy">{notice}</p>}

            <button
              type="submit"
              disabled={busy}
              className="mt-1 inline-flex h-9 w-full items-center justify-center rounded-[13.6px] border border-transparent bg-[linear-gradient(to_bottom,color-mix(in_oklch,var(--primary),white_15%),var(--primary))] text-sm font-semibold text-primary-foreground shadow-[0_8px_18px_-8px_rgba(124,58,237,0.5),inset_0_1px_0_rgba(255,255,255,0.3)] transition-[transform,box-shadow,filter] duration-150 hover:brightness-[1.05] hover:shadow-[0_13px_28px_-8px_rgba(124,58,237,0.7),inset_0_1px_0_rgba(255,255,255,0.38)] active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50"
            >
              {busy ? "Please wait…" : isLogin ? "Log in" : "Create account"}
            </button>
          </form>

          <p className="text-center text-[11px] text-muted-foreground">
            {isLogin ? "New here? " : "Already have an account? "}
            <button
              type="button"
              onClick={() => switchMode(isLogin ? "signup" : "login")}
              className="font-medium text-gold underline-offset-2 hover:underline"
            >
              {isLogin ? "Create an account" : "Log in"}
            </button>
          </p>
        </div>
      </main>
    </AppShell>
  );
}
