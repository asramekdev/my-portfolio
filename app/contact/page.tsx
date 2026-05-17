import Link from "next/link";

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
      <div className="grid gap-16 lg:grid-cols-2">
        {/* ================================================================
            LEVÝ SLOUPEC — Výzva k akci a kontaktní informace
            ================================================================ */}
        <div className="flex flex-col gap-8">
          {/* [Nadpis kontaktní sekce]
              Přátelský, přímý titulek zve k dialogu.
              Příklady: "Pojďme si promluvit", "Mám zájem o spolupráci?",
              "Napište mi" */}
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            [Nadpis — výzva k akci / kontakt]
          </h1>

          {/* [Výzva k akci — text]
              2–3 věty vysvětlující:
              - Na co reagovat (projekt, spolupráce, nabídka práce…)
              - Jaká spolupráce tě zajímá
              - Jak rychle reaguješ nebo co návštěvník může čekat */}
          <p className="max-w-md text-lg leading-relaxed text-gray-600">
            [Výzva k akci: 2–3 věty o tom, kdy a jak tě kontaktovat a co od tebe mohou čekat]
          </p>

          {/* Kontaktní informace */}
          <div className="flex flex-col gap-5">
            {/* [E-mailová adresa]
                Nahraď href a viditelný text svou skutečnou adresou.
                Doporučuji profesionální e-mail (ne seznam.cz / centrum.cz). */}
            <div className="flex flex-col gap-1">
              <span className="text-xs font-semibold uppercase tracking-widest text-gray-400">
                E-mail
              </span>
              {/* TODO: nahraď "vas@email.cz" za svou skutečnou e-mailovou adresu */}
              <a
                href="mailto:vas@email.cz"
                className="text-lg font-medium underline-offset-4 hover:underline"
              >
                [tvuj@email.cz]
              </a>
            </div>

            {/* [LinkedIn profil]
                Nahraď href svou LinkedIn URL.
                Formát: https://linkedin.com/in/[tvoje-username] */}
            <div className="flex flex-col gap-1">
              <span className="text-xs font-semibold uppercase tracking-widest text-gray-400">
                LinkedIn
              </span>
              <Link
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg font-medium underline-offset-4 hover:underline"
              >
                linkedin.com/in/[tvoje-username]
              </Link>
            </div>

            {/* [Další kanál — volitelné]
                Např. Behance, Dribbble, osobní web, Twitter/X.
                Pokud nepotřebuješ, celý blok smaž. */}
            <div className="flex flex-col gap-1">
              <span className="text-xs font-semibold uppercase tracking-widest text-gray-400">
                [Další kanál — Behance / Dribbble / jiné]
              </span>
              <Link
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg font-medium underline-offset-4 hover:underline"
              >
                [URL nebo username]
              </Link>
            </div>
          </div>

          {/* [Dostupnost / preferovaný způsob komunikace — volitelné]
              Krátká informace o tom, kdy jsi dostupný/á nebo jak preferuješ kontakt.
              Příklad: "Momentálně otevřen/a novým příležitostem · reaguju do 48 h" */}
          <p className="text-sm text-gray-400">
            [Dostupnost nebo preferovaný způsob komunikace — volitelné]
          </p>
        </div>

        {/* ================================================================
            PRAVÝ SLOUPEC — Kontaktní formulář (volitelný)
            Pokud chceš jen e-mail a LinkedIn, celý pravý sloupec smaž.
            Pokud formulář chceš: připoj backend (Resend, Formspree, nebo
            vlastní API route v /app/api/contact/route.ts).
            ================================================================ */}
        <div className="rounded-xl border border-gray-200 p-8">
          {/* [Nadpis formuláře] */}
          <h2 className="mb-6 text-xl font-semibold">
            [Nadpis formuláře — např. „Napište mi přímo"]
          </h2>

          {/* Kontaktní formulář — kostra bez backend logiky */}
          <form className="flex flex-col gap-5" noValidate>
            {/* Pole: Jméno */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="name" className="text-sm font-medium text-gray-700">
                Jméno
              </label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="[Placeholder — např. Jana Nováková]"
                className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900"
              />
            </div>

            {/* Pole: E-mail */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="text-sm font-medium text-gray-700">
                E-mail
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="[Placeholder — např. jana@firma.cz]"
                className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900"
              />
            </div>

            {/* Pole: Zpráva */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="message" className="text-sm font-medium text-gray-700">
                Zpráva
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="[Placeholder — např. Hledáme UX designera pro projekt…]"
                className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900 resize-none"
              />
            </div>

            {/* [Submit tlačítko]
                Text přizpůsob — např. "Odeslat zprávu", "Napsat"
                TODO: napoj na API route nebo třetí stranu (Resend, Formspree…) */}
            <button
              type="submit"
              className="rounded-lg bg-gray-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-gray-700 disabled:opacity-50"
            >
              [Text tlačítka — např. „Odeslat zprávu"]
            </button>

            {/* [Úspěšný stav / chybový stav formuláře]
                Po odeslání zobraz potvrzení nebo chybu.
                Implementuj pomocí React state nebo Server Action. */}
          </form>
        </div>
      </div>
    </section>
  );
}
