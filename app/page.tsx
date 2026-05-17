import Link from "next/link";

export default function HomePage() {
  return (
    <>
      {/* ================================================================
          HERO SEKCE
          ================================================================ */}
      <section className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <div className="max-w-3xl">
          {/* [Headline / Value Proposition]
              Silné tvrzení nebo role v 1–2 větách.
              Příklad struktury: "[Jméno] — UX Designer, který [tvůj klíčový přínos]."
              Mělo by okamžitě říct: kdo jsi a co děláš jinak než ostatní. */}
          <h1 className="text-4xl font-black leading-tight tracking-tighter text-white sm:text-5xl lg:text-6xl">
            [Headline / Value Proposition]
          </h1>

          {/* [Podnadpis — kontext]
              2–3 věty doplňující detail k headline.
              Kde působíš, s jakými produkty/týmy/odvětvími pracuješ,
              co tě na UX táhne nebo v čem jsi nejsilnější. */}
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/60">
            [Podnadpis — krátký kontext o tvém přístupu, specializaci nebo typických projektech]
          </p>

          {/* [Primary CTA tlačítko]
              Obvyklé volby: "Prohlédnout projekty", "Stáhnout CV", "Kontaktuj mě"
              Zvol jednu jasnou akci, která odpovídá tomu, co chceš, aby návštěvník udělal. */}
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/projects"
              className="inline-flex items-center rounded-xl bg-primary-glow px-6 py-3 text-sm font-black text-canvas transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(56,189,248,0.4)]"
            >
              [CTA — např. „Prohlédnout projekty"]
            </Link>

            {/* [Sekundární CTA — volitelné]
                Např. odkaz na CV nebo sekci About */}
            <Link
              href="/about"
              className="inline-flex items-center rounded-xl border border-white/[0.08] bg-white/[0.03] px-6 py-3 text-sm font-semibold text-white/80 backdrop-blur-sm transition-all duration-300 hover:border-white/20 hover:bg-white/[0.07] hover:text-white"
            >
              [Sekundární CTA — např. „O mně"]
            </Link>
          </div>
        </div>
      </section>

      {/* ================================================================
          SEKCE S METRIKAMI / KLÍČOVÝMI FAKTY
          Účel: budovat důvěryhodnost konkrétními čísly nebo údaji.
          ================================================================ */}
      <section className="border-y border-white/[0.05] bg-white/[0.02]">
        <div className="mx-auto max-w-6xl px-6 py-16">
          {/* [Sekce nadpis — volitelné]
              Pokud sekci pojmenováváš, doplň krátký titulek,
              např. "Čísla, která mluví za mě" */}

          <dl className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {/* --- Metrika 1 ---
                [Číslo/hodnota] — např. počet dokončených projektů
                [Popisek]       — co číslo znamená */}
            <div className="flex flex-col gap-1">
              <dt className="text-sm text-white/50">[Popisek metriky 1]</dt>
              <dd className="text-3xl font-black tracking-tighter text-white">[Hodnota 1]</dd>
            </div>

            {/* --- Metrika 2 ---
                [Číslo/hodnota] — např. roky zkušeností
                [Popisek]       — co číslo znamená */}
            <div className="flex flex-col gap-1">
              <dt className="text-sm text-white/50">[Popisek metriky 2]</dt>
              <dd className="text-3xl font-black tracking-tighter text-white">[Hodnota 2]</dd>
            </div>

            {/* --- Metrika 3 ---
                [Číslo/hodnota] — např. počet firem/klientů
                [Popisek]       — co číslo znamená */}
            <div className="flex flex-col gap-1">
              <dt className="text-sm text-white/50">[Popisek metriky 3]</dt>
              <dd className="text-3xl font-black tracking-tighter text-white">[Hodnota 3]</dd>
            </div>

            {/* --- Metrika 4 (volitelná) ---
                [Číslo/hodnota] — např. NPS, uplift konverze, velikost týmu
                [Popisek]       — co číslo znamená */}
            <div className="flex flex-col gap-1">
              <dt className="text-sm text-white/50">[Popisek metriky 4]</dt>
              <dd className="text-3xl font-black tracking-tighter text-white">[Hodnota 4]</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* ================================================================
          TEASER SEKCE — VYBRANÉ PROJEKTY
          Účel: ukázat 2–3 nejlepší práce s odkazem na plné portfolio.
          ================================================================ */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="flex items-end justify-between">
          {/* [Nadpis sekce] — např. "Vybrané projekty" nebo "Moje práce" */}
          <h2 className="text-2xl font-black tracking-tighter text-white sm:text-3xl">
            [Nadpis sekce projektů]
          </h2>
          <Link
            href="/projects"
            className="text-sm font-medium text-primary-glow/70 underline-offset-4 transition-colors duration-300 hover:text-primary-glow"
          >
            Zobrazit vše →
          </Link>
        </div>

        {/* Grid karet projektů — doporučuji 2–3 karty */}
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {/* ---- Karta projektu 1 ---- */}
          <article className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.05] bg-white/[0.02] backdrop-blur-md transition-all duration-300 hover:border-white/10 hover:bg-white/[0.06] hover:shadow-[0_0_30px_rgba(56,189,248,0.15)]">
            {/* [Thumbnail / Cover Image projektu 1]
                Doporučené rozměry: 16:9 nebo 4:3.
                Nahraď za <Image> komponentu s cestou k souboru. */}
            <div className="aspect-video w-full border-b border-white/[0.05] bg-white/[0.03] flex items-center justify-center text-xs text-white/30">
              [Cover image projektu 1 — 16:9]
            </div>
            <div className="flex flex-col gap-2 p-5">
              {/* [Název projektu 1] */}
              <h3 className="font-black tracking-tight text-white transition-colors duration-300 group-hover:text-primary-glow">
                [Název projektu 1]
              </h3>
              {/* [Tvoje role] — např. "Lead UX Designer", "Product Designer" */}
              <p className="text-xs text-white/40">[Tvoje role] · [Rok nebo časové období]</p>
              {/* [Stručný popis problému] — 1–2 věty o výzvě nebo výsledku */}
              <p className="text-sm leading-relaxed text-white/60">
                [Stručný popis: jaký problém jsi řešil/a a co bylo výsledkem]
              </p>
              <Link
                href="/projects/projekt-1"
                className="mt-2 self-start text-sm font-medium text-primary-glow/70 underline-offset-4 transition-colors duration-300 hover:text-primary-glow hover:underline"
              >
                Číst case study →
              </Link>
            </div>
          </article>

          {/* ---- Karta projektu 2 ---- */}
          <article className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.05] bg-white/[0.02] backdrop-blur-md transition-all duration-300 hover:border-white/10 hover:bg-white/[0.06] hover:shadow-[0_0_30px_rgba(56,189,248,0.15)]">
            <div className="aspect-video w-full border-b border-white/[0.05] bg-white/[0.03] flex items-center justify-center text-xs text-white/30">
              [Cover image projektu 2 — 16:9]
            </div>
            <div className="flex flex-col gap-2 p-5">
              <h3 className="font-black tracking-tight text-white transition-colors duration-300 group-hover:text-primary-glow">
                [Název projektu 2]
              </h3>
              <p className="text-xs text-white/40">[Tvoje role] · [Rok nebo časové období]</p>
              <p className="text-sm leading-relaxed text-white/60">
                [Stručný popis: jaký problém jsi řešil/a a co bylo výsledkem]
              </p>
              <Link
                href="/projects/projekt-2"
                className="mt-2 self-start text-sm font-medium text-primary-glow/70 underline-offset-4 transition-colors duration-300 hover:text-primary-glow hover:underline"
              >
                Číst case study →
              </Link>
            </div>
          </article>

          {/* ---- Karta projektu 3 (volitelná) ---- */}
          <article className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.05] bg-white/[0.02] backdrop-blur-md transition-all duration-300 hover:border-white/10 hover:bg-white/[0.06] hover:shadow-[0_0_30px_rgba(56,189,248,0.15)]">
            <div className="aspect-video w-full border-b border-white/[0.05] bg-white/[0.03] flex items-center justify-center text-xs text-white/30">
              [Cover image projektu 3 — 16:9]
            </div>
            <div className="flex flex-col gap-2 p-5">
              <h3 className="font-black tracking-tight text-white transition-colors duration-300 group-hover:text-primary-glow">
                [Název projektu 3]
              </h3>
              <p className="text-xs text-white/40">[Tvoje role] · [Rok nebo časové období]</p>
              <p className="text-sm leading-relaxed text-white/60">
                [Stručný popis: jaký problém jsi řešil/a a co bylo výsledkem]
              </p>
              <Link
                href="/projects/projekt-3"
                className="mt-2 self-start text-sm font-medium text-primary-glow/70 underline-offset-4 transition-colors duration-300 hover:text-primary-glow hover:underline"
              >
                Číst case study →
              </Link>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
