import { TrendingUp } from "lucide-react";

export function HomeHeader() {
  return (
    <header className="sticky top-0 z-40 flex items-center justify-between border-b border-border bg-background/80 px-5 py-3.5 backdrop-blur-xl">
      <div className="flex items-center gap-2">
        <TrendingUp className="h-6 w-6 text-primary" />
        <span className="text-[19px] font-bold tracking-tight text-[#0b1020]">
          Tickmind <span className="text-sky">AI</span>
        </span>
      </div>
      <span className="inline-flex items-center gap-1.5 rounded-[19.04px] bg-sky-soft px-2.5 py-1 text-[10px] font-semibold tracking-widest text-sky">
        <span className="h-1.5 w-1.5 rounded-full bg-sky" />
        LIVE
      </span>
    </header>
  );
}
