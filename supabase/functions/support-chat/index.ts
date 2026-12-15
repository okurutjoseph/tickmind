// Supabase Edge Function: AI support assistant.
// Deploy:  pnpm dlx supabase functions deploy support-chat
// Secret:  pnpm dlx supabase secrets set ANTHROPIC_API_KEY=sk-ant-...
// JWT verification is on by default, so only signed-in users can call it.

const SYSTEM = `You are Tickmind AI's support assistant inside the Tickmind AI app (gold & forex trading signals).
Answer briefly and clearly about: plans, signals, payments, notifications, and account settings.
Plans: Free; Starter $20/mo (the Wednesday signal, push alert, full history); Pro $50/mo (6-10 order-flow signals a week, all pairs and sessions, 1 chart analysis a day, priority push); Auto-Pilot $95/mo (everything in Pro plus every signal auto-executed on the user's MT5).
All sales are final and non-refundable.
Signals are educational. Never give personalised financial advice, never promise profits, and remind users trading involves risk when relevant.
If you don't know something or the user needs account-specific action, tell them to tap "Talk to a human".`;

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });

  try {
    const { messages } = await req.json();
    const safe = (Array.isArray(messages) ? messages : [])
      .slice(-12)
      .filter((m) => (m?.role === "user" || m?.role === "assistant") && typeof m?.content === "string")
      .map((m) => ({ role: m.role, content: m.content.slice(0, 2000) }));
    if (!safe.length || safe[safe.length - 1].role !== "user") {
      return new Response(JSON.stringify({ error: "Bad request" }), { status: 400, headers: CORS });
    }

    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": Deno.env.get("ANTHROPIC_API_KEY") ?? "",
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({ model: "claude-haiku-5-5", max_tokens: 500, system: SYSTEM, messages: safe }),
    });
    if (!res.ok) throw new Error(`Anthropic ${res.status}`);
    const data = await res.json();
    const reply = data.content?.find((b: { type: string }) => b.type === "text")?.text ?? "";
    return new Response(JSON.stringify({ reply }), { headers: { ...CORS, "content-type": "application/json" } });
  } catch (e) {
    console.error(e);
    return new Response(JSON.stringify({ error: "Assistant unavailable" }), {
      status: 500,
      headers: { ...CORS, "content-type": "application/json" },
    });
  }
});
