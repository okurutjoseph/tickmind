"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { TopAlert } from "@/components/TopAlert";
import { PageHeader } from "@/components/PageHeader";
import { BottomNav } from "@/components/BottomNav";
import { SettingsList } from "@/components/SettingsList";
import { AccountModal } from "./AccountModal";
import { VerifyPhoneModal } from "./VerifyPhoneModal";
import { PasswordModal } from "./PasswordModal";
import { SupportChat } from "./SupportChat";
import { Toast, type ToastData } from "./Toast";

type Modal = "account" | "verify" | "password" | null;

export function SettingsScreen() {
  const [view, setView] = useState<"list" | "support">("list");
  const [modal, setModal] = useState<Modal>(null);
  const [toast, setToast] = useState<ToastData | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const showToast = useCallback((t: ToastData, ms: number | null = 3500) => {
    clearTimeout(timer.current);
    setToast(t);
    if (ms) timer.current = setTimeout(() => setToast(null), ms);
  }, []);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function enablePush() {
    showToast({ title: "Turning on notifications…", icon: "spinner" }, null);
    try {
      if (!("Notification" in window) || !("serviceWorker" in navigator)) {
        return showToast({ title: "Not supported", body: "This browser can't show notifications." });
      }
      if (Notification.permission === "denied") {
        // The browser remembers a past "Block" and won't show a prompt again.
        return showToast(
          {
            title: "Notifications are blocked for this site",
            body: "Click the lock icon in the address bar, set Notifications to Allow, then reload and try again.",
          },
          7000
        );
      }
      const permission = await Notification.requestPermission();
      if (permission === "default") {
        return showToast({ title: "No answer given", body: "The permission prompt was dismissed. Tap again and choose Allow." });
      }
      if (permission !== "granted") {
        return showToast(
          {
            title: "Notifications blocked",
            body: "Click the lock icon in the address bar, set Notifications to Allow, then reload.",
          },
          7000
        );
      }
      await navigator.serviceWorker.register("/sw.js");
      const reg = await navigator.serviceWorker.ready;
      await reg.showNotification("Tickmind AI", {
        body: "Test alert — this is how signals will arrive.",
        icon: "/favicon.ico",
      });
      showToast({
        title: "Notifications on!",
        body: "You just got a test alert — that's how signals will arrive.",
        icon: "check",
      });
    } catch {
      showToast({ title: "Couldn't turn on notifications", body: "Please try again." });
    }
  }

  return (
    <>
      <main className={`flex flex-1 flex-col ${view === "list" ? "pb-24" : ""}`}>
        <TopAlert />
        {view === "list" ? (
          <>
            <PageHeader title="Settings" />
            <SettingsList
              onAccount={() => setModal("account")}
              onVerify={() => setModal("verify")}
              onPassword={() => setModal("password")}
              onPush={enablePush}
              onSupport={() => setView("support")}
              onRisk={() =>
                showToast(
                  {
                    title: "Signals are educational",
                    body: "Tickmind AI does not provide personalised financial advice.",
                  },
                  5000
                )
              }
            />
          </>
        ) : (
          <SupportChat onBack={() => setView("list")} onToast={showToast} />
        )}
      </main>
      {view === "list" && <BottomNav />}

      {modal === "account" && <AccountModal onClose={() => setModal(null)} onToast={showToast} />}
      {modal === "verify" && <VerifyPhoneModal onClose={() => setModal(null)} onToast={showToast} />}
      {modal === "password" && <PasswordModal onClose={() => setModal(null)} onToast={showToast} />}
      <Toast toast={toast} />
    </>
  );
}
