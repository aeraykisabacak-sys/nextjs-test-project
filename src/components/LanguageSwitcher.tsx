"use client";

import Link from "next/link";

const options = [
  { code: "en", label: "EN", name: "English" },
  { code: "tr", label: "TR", name: "Türkçe" },
] as const;

export default function LanguageSwitcher({
  current,
  label,
}: {
  current: string;
  label: string;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="flex rounded-lg border border-white/10 bg-white/5 p-0.5 text-xs font-semibold backdrop-blur"
    >
      {options.map((o) => {
        const active = o.code === current;
        return (
          <Link
            key={o.code}
            href={`/${o.code}`}
            title={o.name}
            aria-current={active ? "true" : undefined}
            onClick={() => {
              document.cookie = `NEXT_LOCALE=${o.code}; path=/; max-age=31536000; samesite=lax`;
            }}
            className={`rounded-md px-2.5 py-1 transition ${
              active
                ? "bg-white text-slate-900"
                : "text-slate-400 hover:text-white"
            }`}
          >
            {o.label}
          </Link>
        );
      })}
    </div>
  );
}
