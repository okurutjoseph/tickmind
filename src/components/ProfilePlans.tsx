"use client";

import { useState } from "react";
import { Check, Crown, Layers, Sparkles, Zap } from "lucide-react";
import { plans, toolkit } from "@/data/plans";

export function ProfilePlans() {
  const [yearly, setYearly] = useState(false);

  return (
    <section className="mt-5">
      <h2 className="text-[11px] font-semibold tracking-widest text-muted-foreground">
        CHOOSE YOUR PLAN
      </h2>
      <p className="mt-1.5 text-[13px] leading-relaxed text-foreground">
        Every signal is <span className="font-semibold">order-flow based</span> — read from
        live institutional data, not just lines on a chart.
      </p>

      <div className="mt-3 rounded-[19.04px] border border-border bg-card p-4">
        <div className="flex items-center justify-between">
          <p className="flex items-center gap-2 text-[13.5px] font-semibold text-foreground">
            <Layers className="h-4 w-4 text-gold" />
            The order-flow toolkit
          </p>
          <span className="text-[11px] text-muted-foreground">behind every signal</span>
        </div>
        <div className="mt-2 flex flex-col divide-y divide-border">
          {toolkit.map((item) => (
            <div key={item.name} className="flex items-center justify-between gap-3 py-2 text-[13px]">
              <span className="font-medium text-gold-bright">{item.name}</span>
              <span className="text-right text-muted-foreground">{item.desc}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-3 flex items-center gap-1.5 rounded-[13.6px] bg-secondary p-[3px]">
        <button
          type="button"
          onClick={() => setYearly(false)}
          className={`flex-1 rounded-[10.88px] py-2 text-[13px] font-medium transition-colors ${
            !yearly
              ? "bg-white text-gold-bright shadow-sm"
              : "text-muted-foreground"
          }`}
        >
          Monthly
        </button>
        <button
          type="button"
          onClick={() => setYearly(true)}
          className={`flex-1 rounded-[10.88px] py-2 text-[13px] font-medium transition-colors ${
            yearly
              ? "bg-white text-gold-bright shadow-sm"
              : "text-muted-foreground"
          }`}
        >
          Yearly<span className="ml-1 text-buy">2 months free</span>
        </button>
      </div>

      <div className="mt-3 flex flex-col gap-3 pb-2">
        {plans.map((plan) => {
          const price = yearly ? plan.price * 10 : plan.price;
          const cadence = yearly ? "year" : "month";
          return (
            <div
              key={plan.id}
              className={`shadow-card rounded-[24.48px] border p-4 ${
                plan.highlighted
                  ? "border-transparent bg-gradient-to-br from-secondary to-sky-soft"
                  : "border-border bg-card"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <p className="flex items-center gap-1.5 text-[18px] font-bold text-foreground">
                  {plan.id === "auto" ? (
                    <Zap className="h-4 w-4 text-gold" />
                  ) : plan.id === "pro" ? (
                    <Crown className="h-4 w-4 text-gold" />
                  ) : null}
                  {plan.name}
                </p>
                {plan.badge && (
                  <span className="rounded-[19.04px] bg-gold/15 px-2.5 py-1 text-[10.5px] font-semibold text-gold-bright">
                    {plan.badge}
                  </span>
                )}
              </div>
              <p className="mt-1 text-[12.5px] text-muted-foreground">{plan.tag}</p>

              <ul className="mt-3 flex flex-col gap-2">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-[13px] text-foreground">
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold-bright">
                      <Check className="h-2.5 w-2.5" strokeWidth={3} />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>

              <p className="mt-3 flex items-baseline gap-1">
                <span
                  className={`text-[30px] font-extrabold ${
                    plan.highlighted ? "text-gold-bright" : "text-foreground"
                  }`}
                >
                  ${price}
                </span>
                <span className="text-[12px] text-muted-foreground">/ {cadence}</span>
              </p>

              <button
                type="button"
                className={`mt-3 flex w-full items-center justify-center gap-2 rounded-[13.6px] px-4 py-2 text-[13.5px] font-semibold transition-opacity ${
                  plan.highlighted
                    ? "shadow-glow bg-gradient-to-b from-gold to-gold-bright text-primary-foreground hover:opacity-90"
                    : "border border-border bg-white text-foreground hover:bg-muted"
                }`}
              >
                {plan.id === "pro" && <Sparkles className="h-4 w-4" />}
                {plan.id === "auto" && <Zap className="h-4 w-4" />}
                {plan.cta}
              </button>
            </div>
          );
        })}
      </div>

      <p className="px-1 pt-1 text-center text-[11px] text-muted-foreground">Tickmind AI</p>
    </section>
  );
}
