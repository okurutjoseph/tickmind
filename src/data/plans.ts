export const toolkit = [
  { name: "VWAP", desc: "the market's fair-value line" },
  { name: "DOM", desc: "live buy & sell order depth" },
  { name: "Footprint", desc: "buyers vs sellers at each price" },
  { name: "Volume Profile", desc: "the price levels that matter" },
  { name: "Heatmap", desc: "big resting liquidity, in real time" },
];

export type Plan = {
  id: string;
  name: string;
  tag: string;
  badge?: string;
  features: string[];
  price: number;
  cta: string;
  highlighted?: boolean;
};

export const plans: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    tag: "The Wednesday signal",
    features: [
      "Every Wednesday's live signal",
      "Push alert for your Wednesday signal",
      "Full performance history",
    ],
    price: 20,
    cta: "Get Starter · $20/mo",
  },
  {
    id: "pro",
    name: "Pro",
    tag: "6–10 signals a week",
    features: [
      "6–10 order-flow signals a week",
      "All pairs & trading sessions",
      "1 chart analysis per day (order-flow tools)",
      "Priority push notifications",
    ],
    price: 50,
    cta: "Get Pro · $50/mo",
    highlighted: true,
  },
  {
    id: "auto",
    name: "Auto-Pilot",
    tag: "We place every signal on your MT5",
    badge: "Done-for-you",
    features: [
      "Everything in Pro — all signals + AI analysis",
      "Every signal auto-executed on your MT5, instantly — no waiting",
      "Runs entirely from the cloud — no laptop, VPS or internet needed on your side",
      "Choose a fixed lot size or risk % per trade",
      "See exactly how much you're risking before each trade",
      "Pause or switch off anytime — you stay in control",
    ],
    price: 95,
    cta: "Get Auto-Pilot · $95/mo",
    highlighted: true,
  },
];
