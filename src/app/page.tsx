import Counter from "@/components/Counter";

const features = [
  {
    icon: "⚡",
    title: "Hızlı",
    text: "Turbopack ile anında geliştirme, standalone çıktı ile hafif production imajı.",
  },
  {
    icon: "🎨",
    title: "Tailwind CSS",
    text: "Utility-first stil yaklaşımı ile hızlıca güzel arayüzler.",
  },
  {
    icon: "🐳",
    title: "Docker Hazır",
    text: "Çok aşamalı Dockerfile ile tek komutla container olarak çalıştır.",
  },
  {
    icon: "📦",
    title: "pnpm",
    text: "Hızlı ve disk dostu paket yönetimi.",
  },
];

export default function Home() {
  return (
    <div className="relative flex flex-1 flex-col overflow-hidden bg-slate-950 text-slate-100">
      {/* Arka plan efektleri */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-600/40 via-fuchsia-500/30 to-cyan-400/30 blur-3xl" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.06)_1px,transparent_0)] [background-size:24px_24px]" />

      <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
        <span className="text-lg font-semibold tracking-tight">
          next<span className="text-fuchsia-400">.test</span>
        </span>
        <nav className="flex gap-6 text-sm text-slate-400">
          <a href="#ozellikler" className="transition hover:text-white">
            Özellikler
          </a>
          <a href="#demo" className="transition hover:text-white">
            Demo
          </a>
        </nav>
      </header>

      <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col px-6">
        <section className="flex flex-col items-center py-24 text-center">
          <span className="mb-6 rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs font-medium text-slate-300 backdrop-blur">
            🚀 Next.js 16 · React 19 · Tailwind 4
          </span>
          <h1 className="max-w-3xl text-5xl font-bold tracking-tight sm:text-6xl">
            Basit ama{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-fuchsia-400 to-cyan-300 bg-clip-text text-transparent">
              şık
            </span>{" "}
            bir test projesi
          </h1>
          <p className="mt-6 max-w-xl text-lg text-slate-400">
            Deploy, CI ve Docker akışlarını denemek için hazırlanmış minimal bir
            Next.js uygulaması.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href="#demo"
              className="rounded-xl bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-lg shadow-fuchsia-500/20 transition hover:scale-105"
            >
              Demoyu dene
            </a>
            <a
              href="https://nextjs.org/docs"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold backdrop-blur transition hover:bg-white/10"
            >
              Dokümantasyon →
            </a>
          </div>
        </section>

        <section
          id="ozellikler"
          className="grid gap-5 pb-24 sm:grid-cols-2 lg:grid-cols-4"
        >
          {features.map((f) => (
            <div
              key={f.title}
              className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur transition hover:-translate-y-1 hover:border-fuchsia-400/40 hover:bg-white/[0.06]"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/30 to-fuchsia-500/30 text-xl">
                {f.icon}
              </div>
              <h3 className="font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {f.text}
              </p>
            </div>
          ))}
        </section>

        <section id="demo" className="flex justify-center pb-24">
          <Counter />
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/10 py-6 text-center text-xs text-slate-500">
        Test amaçlı oluşturuldu · Next.js
      </footer>
    </div>
  );
}
