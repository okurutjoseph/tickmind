"use client";

import { countries, flag } from "@/data/countries";
import { fieldClass, labelClass } from "./Modal";

export function PhoneField({
  label = "Phone number",
  country,
  onCountry,
  phone,
  onPhone,
}: {
  label?: string;
  country: string;
  onCountry: (c: string) => void;
  phone: string;
  onPhone: (p: string) => void;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor="settings-phone" className={labelClass}>
        {label}
      </label>
      <div className="flex gap-2">
        <select
          aria-label="Country code"
          value={country}
          onChange={(e) => onCountry(e.target.value)}
          className={`${fieldClass} h-9 w-[8.5rem] shrink-0 px-3 text-[12px] md:text-[12px]`}
        >
          {countries.map((c) => (
            <option key={c.code} value={c.code}>
              {flag(c.code)} {c.dial} · {c.name}
            </option>
          ))}
        </select>
        <input
          id="settings-phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          placeholder="700 123 456"
          value={phone}
          onChange={(e) => onPhone(e.target.value)}
          className={`${fieldClass} h-9 flex-1`}
        />
      </div>
    </div>
  );
}
