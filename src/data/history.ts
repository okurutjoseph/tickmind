export type HistoryEntry = {
  id: string;
  kind: "tp" | "sl";
  pair: string;
  direction: "BUY" | "SELL";
  summary: string;
  ago: string;
  entry: string;
  date: string;
};

export const monthlyStats = {
  winRate: "84.6%",
  netPips: "+2,670",
  signals: "13",
  label: "DEC 2026",
};

export const decemberHistory: HistoryEntry[] = [
  { id: "1", kind: "tp", pair: "XAUUSD", direction: "SELL", summary: "Closed +100 pips · 1:2 RR", ago: "1d ago", entry: "3717.00", date: "11/12/2026" },
  { id: "2", kind: "tp", pair: "XAUUSD", direction: "SELL", summary: "Closed +300 pips · 1:6 RR", ago: "2d ago", entry: "3784.00", date: "10/12/2026" },
  { id: "3", kind: "sl", pair: "XAUUSD", direction: "SELL", summary: "Position stopped out · −1R", ago: "2d ago", entry: "3779.00", date: "10/12/2026" },
  { id: "4", kind: "tp", pair: "XAUUSD", direction: "BUY", summary: "Closed +500 pips · 1:10 RR", ago: "3d ago", entry: "3763.00", date: "09/12/2026" },
  { id: "5", kind: "tp", pair: "XAUUSD", direction: "BUY", summary: "Closed +200 pips · 1:4 RR", ago: "4d ago", entry: "3774.00", date: "08/12/2026" },
  { id: "6", kind: "tp", pair: "XAUUSD", direction: "BUY", summary: "Closed +270 pips · 1:5.4 RR", ago: "5d ago", entry: "3771.00", date: "07/12/2026" },
  { id: "7", kind: "tp", pair: "XAUUSD", direction: "BUY", summary: "Closed +800 pips · 1:16 RR", ago: "9d ago", entry: "3659.00", date: "03/12/2026" },
  { id: "8", kind: "tp", pair: "XAUUSD", direction: "SELL", summary: "Closed +100 pips · 1:2 RR", ago: "10d ago", entry: "3581.00", date: "02/12/2026" },
  { id: "9", kind: "sl", pair: "XAUUSD", direction: "BUY", summary: "Position stopped out · −1R", ago: "11d ago", entry: "3636.00", date: "01/12/2026" },
  { id: "10", kind: "tp", pair: "XAUUSD", direction: "BUY", summary: "Closed +300 pips · 1:6 RR", ago: "11d ago", entry: "3645.00", date: "01/12/2026" },
];

export const profitCurve = [
  60, 140, 230, 300, 420, 560, 640, 700, 1050, 1180, 1300, 1650, 2000, 2150, 2080, 2250, 2300, 2670,
];

export const months = ["Dec", "Nov", "Oct", "Sep"];
