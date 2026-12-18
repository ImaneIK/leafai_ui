import React from "react";
import footage from "./footage1.mp4";
import Logo from "./logo.png";
import { ImageUpload } from "./home";
import { HowItWorks } from "./HowItWorks";
import { LanguageProvider, useLang, LANGS } from "./i18n";

const FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSeDkWgzdCjGFnv3B6ZAGGGZmlcoA0kupI0O1okMKd3mBzXCdA/viewform?usp=pp_url";

const LangToggle = () => {
  const { lang, setLang, t } = useLang();

  return (
    <div
      role="group"
      aria-label={t.languageLabel}
      className="flex rounded-full border border-white/20 bg-black/20 p-0.5 text-xs"
    >
      {LANGS.map(({ code, label }) => (
        <button
          key={code}
          type="button"
          lang={code}
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          className={`rounded-full px-2.5 py-1 font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-lime-300 ${
            lang === code
              ? "bg-lime-300 text-emerald-950"
              : "text-white/80 hover:bg-white/10"
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
};

function AppContent() {
  const { lang, isRtl, t } = useLang();
  const isAr = lang === "ar";

  const scrollToHow = () =>
    document
      .getElementById("how-it-works")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <div
      className="relative min-h-[100dvh] w-full overflow-x-hidden text-white font-sans"
      style={isAr ? { fontFamily: "'Cairo', system-ui, sans-serif" } : undefined}
    >
      {/* Background video + tinted overlay for legibility */}
      <video
        src={footage}
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
        className="fixed inset-0 -z-20 h-full w-full object-cover"
      />
      <div className="fixed inset-0 -z-10 bg-gradient-to-br from-emerald-950/80 via-black/50 to-emerald-900/60" />

      {/* Navbar: floating glass bar */}
      <header className="sticky top-0 z-20 px-3 pt-3 sm:px-4 sm:pt-4 lg:px-10">
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-2 rounded-2xl border border-white/15 bg-white/10 px-3 py-2 shadow-lg shadow-black/20 backdrop-blur-xl sm:px-4 sm:py-3">
          <a href="/" className="flex items-center gap-2">
            <img className="h-8 w-8" src={Logo} alt="" />
            <span className="text-base font-semibold tracking-wide sm:text-lg">
              LEAF.AI
            </span>
          </a>

          <div className="flex items-center gap-2">
            <LangToggle />
            <a
              href={FORM_URL}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/25 px-3 py-1.5 text-xs font-medium text-white/90 transition hover:bg-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-lime-300 sm:px-4 sm:text-sm"
            >
              <span className="sm:hidden">{t.feedbackShort}</span>
              <span className="hidden sm:inline">{t.feedbackLong}</span>
            </a>
            {/* Star Project on github */}
          <a
            href="https://github.com/ImaneIK/leafai"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 text-xs text-white transition hover:text-white border border-white/20 rounded-full px-3 py-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-lime-300 sm:px-4 sm:text-base hover:bg-white/10"
          >
<svg className="w-6 h-auto" xmlns="http://www.w3.org/2000/svg" width="12" height="12" focusable="false" viewBox="0 0 12 12">
  <path fill="currentColor" d="M6 0C2.687 0 0 2.754 0 6.152c0 2.718 1.719 5.024 4.103 5.837.3.057.41-.133.41-.296 0-.146-.005-.533-.008-1.046-1.669.371-2.021-.825-2.021-.825-.273-.711-.666-.9-.666-.9-.545-.382.04-.374.04-.374.603.044.92.634.92.634.535.94 1.404.668 1.746.511.055-.397.21-.669.381-.822-1.332-.155-2.733-.683-2.733-3.04 0-.672.234-1.221.618-1.651-.062-.156-.268-.781.058-1.629 0 0 .504-.165 1.65.631A5.614 5.614 0 016 2.975a5.58 5.58 0 011.502.207c1.146-.796 1.649-.63 1.649-.63.327.847.121 1.472.06 1.628.384.43.616.979.616 1.65 0 2.364-1.403 2.884-2.74 3.036.216.19.408.565.408 1.14 0 .821-.007 1.485-.007 1.687 0 .164.108.356.412.296 2.382-.816 4.1-3.12 4.1-5.837C12 2.754 9.313 0 6 0"/>
</svg>
            <span className="text-xs">Star on GitHub</span>
          </a>
          </div>

          

        </nav>
      </header>

      {/* Main content */}
      <main className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 pb-10 pt-8 sm:px-6 sm:pb-14 sm:pt-12 lg:min-h-[calc(100dvh-96px)] lg:grid-cols-2 lg:gap-16 lg:px-10">
        {/* Hero text */}
        <section
          className={`text-center ${isRtl ? "lg:text-right" : "lg:text-left"}`}
        >
          <h1
            className={`text-4xl font-semibold sm:text-5xl md:text-6xl xl:text-7xl ${
              isAr ? "leading-[1.3]" : "leading-[1.08]"
            }`}
            style={{
              fontFamily: isAr
                ? "'Cairo', system-ui, sans-serif"
                : "'Fraunces', Georgia, serif",
            }}
          >
            {t.heroTitle}
          </h1>

          <p className="mx-auto mt-4 max-w-md text-base text-white/80 sm:mt-6 sm:text-lg lg:mx-0">
            {t.heroSub}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 lg:justify-start">
            <button
              type="button"
              onClick={scrollToHow}
              className="rounded-full border border-white/30 bg-white/10 px-5 py-2 text-sm font-semibold backdrop-blur transition hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-lime-300"
            >
              {t.how.link}
            </button>
            <a
              href={FORM_URL}
              target="_blank"
              rel="noreferrer"
              className="text-sm text-lime-200 underline decoration-lime-200/40 underline-offset-4 transition hover:decoration-lime-200"
            >
              {t.feedbackLink}
            </a>
          </div>
        </section>

        {/* Scanner card */}
        <section className="mx-auto w-full max-w-xl lg:mx-0 lg:justify-self-end">
          <div className="rounded-3xl border border-white/20 bg-white/10 p-4 shadow-2xl shadow-black/30 backdrop-blur-2xl sm:p-6 md:p-8">
            <ImageUpload />
          </div>
        </section>
      </main>

      <HowItWorks />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}
