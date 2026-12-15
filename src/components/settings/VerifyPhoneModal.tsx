"use client";

import { useEffect, useState, type FormEvent } from "react";
import { getSupabase } from "@/lib/supabase";
import { getMyProfile } from "@/lib/profile";
import { Modal, fieldClass, labelClass, primaryButtonClass } from "./Modal";
import type { ToastData } from "./Toast";

/**
 * Needs an SMS provider configured in Supabase (Authentication → Providers → Phone).
 * Without one, "Send code" shows the provider error instead of sending a text.
 */
export function VerifyPhoneModal({
  onClose,
  onToast,
}: {
  onClose: () => void;
  onToast: (t: ToastData) => void;
}) {
  const [phone, setPhone] = useState<string | null | undefined>(undefined); // undefined = loading
  const [verified, setVerified] = useState(false);
  const [step, setStep] = useState<"intro" | "code">("intro");
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const [profile, { data }] = await Promise.all([getMyProfile(), getSupabase().auth.getUser()]);
        const p = profile?.phone ?? null;
        setPhone(p);
        const u = data.user;
        setVerified(!!p && !!u?.phone_confirmed_at && u.phone === p.replace("+", ""));
      } catch {
        setPhone(null);
      }
    })();
  }, []);

  async function sendCode() {
    if (!phone) return;
    setBusy(true);
    setError(null);
    try {
      const { error } = await getSupabase().auth.updateUser({ phone });
      if (error) throw error;
      setStep("code");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send the code.");
    } finally {
      setBusy(false);
    }
  }

  async function verify(e: FormEvent) {
    e.preventDefault();
    if (!phone) return;
    setBusy(true);
    setError(null);
    try {
      const { error } = await getSupabase().auth.verifyOtp({ phone, token: code, type: "phone_change" });
      if (error) throw error;
      onToast({ title: "Number verified", body: "You'll now get signals by text.", icon: "check" });
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "That code didn't work.");
    } finally {
      setBusy(false);
    }
  }

  let description = "";
  if (phone === undefined) description = "Loading…";
  else if (!phone) description = "Add a phone number under Account information first.";
  else if (verified) description = `${phone} is already verified.`;
  else if (step === "intro") description = `We'll text a 6-digit code to ${phone}.`;
  else description = `Enter the 6-digit code we sent to ${phone}.`;

  return (
    <Modal title="Verify your number" description={description} onClose={onClose}>
      {phone && !verified && step === "intro" && (
        <>
          {error && (
            <p role="alert" className="mb-3 text-[12px] text-destructive">
              {error}
            </p>
          )}
          <button type="button" onClick={sendCode} disabled={busy} className={primaryButtonClass}>
            {busy ? "Sending…" : "Send code"}
          </button>
        </>
      )}
      {phone && !verified && step === "code" && (
        <form onSubmit={verify} className="flex flex-col gap-3">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="otp" className={labelClass}>
              Code
            </label>
            <input
              id="otp"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={6}
              placeholder="123456"
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
              className={`${fieldClass} tracking-[0.3em]`}
            />
          </div>
          {error && (
            <p role="alert" className="text-[12px] text-destructive">
              {error}
            </p>
          )}
          <button type="submit" disabled={busy || code.length !== 6} className={primaryButtonClass}>
            {busy ? "Verifying…" : "Verify"}
          </button>
          <button
            type="button"
            onClick={sendCode}
            disabled={busy}
            className="text-center text-[12px] text-gold underline-offset-2 hover:underline"
          >
            Resend code
          </button>
        </form>
      )}
    </Modal>
  );
}
