"use client";

import { useEffect, useState, type FormEvent } from "react";
import { countries, guessCountry } from "@/data/countries";
import { getSupabase } from "@/lib/supabase";
import { getMyProfile } from "@/lib/profile";
import { Modal, fieldClass, labelClass, primaryButtonClass } from "./Modal";
import { PhoneField } from "./PhoneField";
import type { ToastData } from "./Toast";

export function AccountModal({
  onClose,
  onToast,
}: {
  onClose: () => void;
  onToast: (t: ToastData) => void;
}) {
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [country, setCountry] = useState("US");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [origEmail, setOrigEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const [profile, { data }] = await Promise.all([getMyProfile(), getSupabase().auth.getUser()]);
        const c = profile?.phone_country ?? guessCountry();
        const dial = countries.find((x) => x.code === c)?.dial ?? "";
        setName(profile?.full_name ?? "");
        setCountry(c);
        setPhone(profile?.phone ? profile.phone.replace(dial, "") : "");
        setEmail(data.user?.email ?? "");
        setOrigEmail(data.user?.email ?? "");
      } catch (e) {
        setError(e instanceof Error ? e.message : "Could not load your details.");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const supabase = getSupabase();
      const { data: auth } = await supabase.auth.getUser();
      if (!auth.user) throw new Error("You're signed out. Log in again.");
      const dial = countries.find((x) => x.code === country)?.dial ?? "";
      const digits = phone.replace(/\D/g, "").replace(/^0+/, "");
      const { error: upErr } = await supabase
        .from("profiles")
        .update({
          full_name: name.trim() || null,
          phone: digits ? `${dial}${digits}` : null,
          phone_country: digits ? country : null,
        })
        .eq("id", auth.user.id);
      if (upErr) throw upErr;

      const emailChanged = email.trim() !== origEmail;
      if (emailChanged) {
        const { error: mailErr } = await supabase.auth.updateUser({ email: email.trim() });
        if (mailErr) throw mailErr;
      }
      onToast({
        title: "Saved",
        body: emailChanged ? "Check your new email to confirm the change." : "Your details were updated.",
        icon: "check",
      });
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save. Try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Modal title="Account information" description="Update your name, phone and email." onClose={onClose}>
      <form onSubmit={onSubmit} className="flex flex-col gap-3">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="acc-name" className={labelClass}>
            Full name
          </label>
          <input
            id="acc-name"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabled={loading}
            className={fieldClass}
          />
        </div>
        <PhoneField country={country} onCountry={setCountry} phone={phone} onPhone={setPhone} />
        <div className="flex flex-col gap-1.5">
          <label htmlFor="acc-email" className={labelClass}>
            Email
          </label>
          <input
            id="acc-email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={loading}
            className={fieldClass}
          />
        </div>
        {error && (
          <p role="alert" className="text-[12px] text-destructive">
            {error}
          </p>
        )}
        <button type="submit" disabled={busy || loading} className={`${primaryButtonClass} mt-1`}>
          {busy ? "Saving…" : "Save changes"}
        </button>
      </form>
    </Modal>
  );
}
