"use client";

import { useState } from "react";

type Labels = {
  label: string;
  decrement: string;
  reset: string;
  increment: string;
};

export default function Counter({ t }: { t: Labels }) {
  const [count, setCount] = useState(0);

  return (
    <div className="w-full max-w-md rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.08] to-white/[0.02] p-8 text-center shadow-2xl backdrop-blur">
      <p className="text-sm font-medium uppercase tracking-widest text-slate-400">
        {t.label}
      </p>
      <div className="my-6 text-7xl font-bold tabular-nums">
        <span className="bg-gradient-to-r from-indigo-300 to-fuchsia-300 bg-clip-text text-transparent">
          {count}
        </span>
      </div>
      <div className="flex justify-center gap-3">
        <button
          onClick={() => setCount((c) => c - 1)}
          className="h-12 w-12 rounded-xl border border-white/15 bg-white/5 text-xl transition hover:bg-white/15 active:scale-95"
          aria-label={t.decrement}
        >
          −
        </button>
        <button
          onClick={() => setCount(0)}
          className="h-12 rounded-xl border border-white/15 bg-white/5 px-5 text-sm font-medium transition hover:bg-white/15 active:scale-95"
        >
          {t.reset}
        </button>
        <button
          onClick={() => setCount((c) => c + 1)}
          className="h-12 w-12 rounded-xl bg-gradient-to-r from-indigo-500 to-fuchsia-500 text-xl font-semibold shadow-lg shadow-fuchsia-500/30 transition hover:brightness-110 active:scale-95"
          aria-label={t.increment}
        >
          +
        </button>
      </div>
    </div>
  );
}
