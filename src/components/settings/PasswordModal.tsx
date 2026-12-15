"use client";

import { useState, type FormEvent } from "react";
import { getSupabase } from "@/lib/supabase";
import { Modal, fieldClass, labelClass, primaryButtonClass } from "./Modal";
import type { ToastData } from "./Toast";

export function PasswordModal({
  onClose,
  onToast,
}: {
  onClose: () => void;
  onToast: (t: ToastData) => void;
}) {
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    if (next.length < 6) return setError("New password must be at least 6 characters.");
    if (next !== confirm) return setError("New passwords don't match.");
    setBusy(true);
    try {
      const supabase = getSupabase();
      const { data } = await supabase.auth.getUser();
      if (!data.user?.email) throw new Error("You're signed out. Log in again.");
      // Re-check the current password before changing it.
      const { error: authErr } = await supabase.auth.signInWithPassword({
        email: data.user.email,
        password: current,
      });
      if (authErr) throw new Error("Current password is incorrect.");
      const { error: upErr } = await supabase.auth.updateUser({ password: next });
      if (upErr) throw upErr;
      onToast({ title: "Password updated", body: "Use your new password next time you log in.", icon: "check" });
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not update password.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Modal title="Change password" description="Keep your account secure." onClose={onClose}>
      <form onSubmit={onSubmit} className="flex flex-col gap-3">
        {[
          { id: "pw-current", label: "Current password", value: current, set: setCurrent, ph: "", ac: "current-password" },
          { id: "pw-new", label: "New password", value: next, set: setNext, ph: "At least 6 characters", ac: "new-password" },
          { id: "pw-confirm", label: "Confirm new password", value: confirm, set: setConfirm, ph: "", ac: "new-password" },
        ].map((f) => (
          <div key={f.id} className="flex flex-col gap-1.5">
            <label htmlFor={f.id} className={labelClass}>
              {f.label}
            </label>
            <input
              id={f.id}
              type="password"
              required
              autoComplete={f.ac}
              placeholder={f.ph}
              value={f.value}
              onChange={(e) => f.set(e.target.value)}
              className={fieldClass}
            />
          </div>
        ))}
        {error && (
          <p role="alert" className="text-[12px] text-destructive">
            {error}
          </p>
        )}
        <button type="submit" disabled={busy} className={`${primaryButtonClass} mt-1`}>
          {busy ? "Updating…" : "Update password"}
        </button>
      </form>
    </Modal>
  );
}
