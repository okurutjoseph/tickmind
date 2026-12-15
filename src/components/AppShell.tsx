import type { ReactNode } from "react";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-sky/10 via-background to-gold/10">
      <div className="pointer-events-none absolute inset-0 bg-background/40" />
      <div className="relative mx-auto flex min-h-screen w-full max-w-[460px] flex-col bg-background">
        {children}
      </div>
    </div>
  );
}
