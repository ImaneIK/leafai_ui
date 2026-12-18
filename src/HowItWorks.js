import React from "react";
import { useLang } from "./i18n";

const glass =
  "rounded-3xl border border-white/20 bg-white/10 shadow-xl shadow-black/20 backdrop-blur-xl";

const stepIcons = [
  // Camera
  <svg key="cam" className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 8a2 2 0 0 1 2-2h2l1.5-2h7L17 6h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8Z" />
    <circle cx="12" cy="13" r="3.5" />
  </svg>,
  // Magnifier
  <svg key="mag" className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>,
  // Check
  <svg key="chk" className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="9" />
    <path d="m8 12.5 2.8 2.8L16 9.5" />
  </svg>,
];

const dotColors = ["bg-amber-400", "bg-red-400", "bg-emerald-400"];

export const HowItWorks = () => {
  const { t, lang } = useLang();
  const h = t.how;
  const isAr = lang === "ar";

  return (
    <section
      id="how-it-works"
      className="mx-auto max-w-7xl scroll-mt-24 px-4 pb-16 pt-4 sm:px-6 lg:px-10"
    >
      {/* Heading */}
      <div className="mx-auto max-w-2xl text-center">
        <h2
          className={`text-3xl font-semibold sm:text-4xl md:text-5xl ${
            isAr ? "leading-[1.4]" : "leading-tight"
          }`}
          style={{
            fontFamily: isAr
              ? "'Cairo', system-ui, sans-serif"
              : "'Fraunces', Georgia, serif",
          }}
        >
          {h.title}
        </h2>
        <p className="mt-3 text-base text-white/80 sm:text-lg">{h.sub}</p>
      </div>

      {/* Three steps */}
      <ol className="mt-10 grid gap-4 md:grid-cols-3">
        {h.steps.map((step, i) => (
          <li key={i} className={`${glass} p-6`}>
            <div className="flex items-center justify-between">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-lime-300 text-emerald-950">
                {stepIcons[i]}
              </span>
              <span
                className="text-4xl font-semibold text-white/25"
                aria-hidden="true"
              >
                {i + 1}
              </span>
            </div>
            <h3 className="mt-5 text-lg font-semibold">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/80">
              {step.text}
            </p>
          </li>
        ))}
      </ol>

      {/* What it can spot + helpful notes */}
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <div className={`${glass} p-6`}>
          <h3 className="text-lg font-semibold">{h.detectTitle}</h3>
          <ul className="mt-4 flex flex-col gap-4">
            {h.conditions.map((c, i) => (
              <li key={i} className="flex gap-3">
                <span
                  className={`mt-1.5 h-3 w-3 shrink-0 rounded-full ${dotColors[i]}`}
                  aria-hidden="true"
                />
                <div>
                  <p className="font-semibold">{c.name}</p>
                  <p className="text-sm text-white/75">{c.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-4">
          <div className={`${glass} p-6`}>
            <h3 className="text-lg font-semibold">{h.confidenceTitle}</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/80">
              {h.confidenceText}
            </p>
          </div>

          <div className={`${glass} p-6`}>
            <h3 className="text-lg font-semibold">{h.tipsTitle}</h3>
            <ul className="mt-3 flex flex-col gap-2 text-sm text-white/80">
              {h.tips.map((tip, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-lime-300" aria-hidden="true">
                    ✓
                  </span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <p className="mx-auto mt-8 max-w-2xl text-center text-xs leading-relaxed text-white/60">
        {h.disclaimer}
      </p>
    </section>
  );
};