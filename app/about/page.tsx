export default function AboutPage() {
  return (
    <>
      {/* ================================================================
          SEKCE O MNĚ — Profesní filozofie a mindset
          ================================================================ */}
      <section className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-3">
          {/* Levý sloupec: nadpis + foto */}
          <div className="flex flex-col gap-6">
            {/* [Profilová fotografie]
                Nahraď za Next.js <Image> komponentu.
                Doporučené: čtvercový formát, minimálně 400×400 px.
                Styl: profesionální, ale autentická — ne nutně "corporate" */}
            <div className="aspect-square w-full max-w-xs rounded-xl bg-gray-100 flex items-center justify-center text-sm text-gray-400">
              [Profilová fotografie — čtverec, min. 400×400px]
            </div>

            {/* [Jméno a titul] */}
            <div>
              <h1 className="text-2xl font-bold">[Tvoje Jméno]</h1>
              <p className="text-gray-500">[Tvůj titul / role — např. „Senior UX Designer"]</p>
            </div>
          </div>

          {/* Pravý sloupec: profesní filozofie */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {/* [Profesní filozofie a mindset]
                3–5 odstavců (nebo jeden delší) popisující:
                - Jak přemýšlíš o designu — jaké hodnoty tě vedou
                - Co považuješ za nejdůležitější v UX práci
                - Jak pracuješ s nejistotou, s uživateli, s daty
                - Co tě na designu baví a co tě pohání vpřed
                Tón: osobní, autentický — ne životopis, ale pohled do hlavy */}
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              [Krátký osobní headline — např. „Designuji pro lidi, ne pro obrazovky"]
            </h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                [Odstavec 1: Tvoje designová filozofie — co věříš o dobrém UX]
              </p>
              <p>
                [Odstavec 2: Jak pracuješ — proces, přístup k výzkumu, spolupráce s týmem]
              </p>
              <p>
                [Odstavec 3 (volitelný): Co tě motivuje, jaké problémy tě zajímají, nebo osobní kontext]
              </p>
            </div>
          </div>
        </div>
      </section>

      <hr className="border-gray-100" />

      {/* ================================================================
          KARIÉRNÍ OSA — Pracovní zkušenosti
          Seřaď od nejnovějšího po nejstarší.
          ================================================================ */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="mb-10 text-2xl font-bold tracking-tight sm:text-3xl">
          Zkušenosti
        </h2>

        <ol className="relative border-l border-gray-200 space-y-10">

          {/* ==============================================================
              POLOŽKA KARIÉRNÍ OSY — šablona (duplikuj pro každou pozici)
              ============================================================== */}
          <li className="ml-6">
            {/* Tečka na ose */}
            <span className="absolute -left-1.5 mt-1.5 h-3 w-3 rounded-full border border-white bg-gray-300" />

            {/* [Časové období]
                Formát: "Měsíc RRRR – Měsíc RRRR" nebo "RRRR – současnost" */}
            <time className="mb-1 block text-sm text-gray-400">
              [Měsíc RRRR] – [Měsíc RRRR nebo „současnost"]
            </time>

            {/* [Pozice a firma] */}
            <h3 className="text-lg font-semibold text-gray-900">
              [Název pozice] —{" "}
              <span className="font-normal text-gray-600">[Název firmy]</span>
            </h3>

            {/* [Typ úvazku a lokace — volitelné]
                Např. "Fulltime · Praha" nebo "Freelance · Remote" */}
            <p className="mt-0.5 text-sm text-gray-400">
              [Typ úvazku] · [Lokace nebo Remote]
            </p>

            {/* [Hlavní odpovědnosti a dopad]
                Odrážky ve formátu: Sloveso + co + výsledek/dopad.
                Příklad: "Navrhl/a nový onboarding flow, který zvýšil aktivaci o 18 %"
                Zaměř se na dopad, ne jen na činnosti. 3–5 odrážek. */}
            <ul className="mt-3 space-y-1.5 list-disc list-inside text-sm text-gray-600 leading-relaxed">
              <li>[Odpovědnost 1: co jsi dělal/a + výsledek / dopad]</li>
              <li>[Odpovědnost 2: co jsi dělal/a + výsledek / dopad]</li>
              <li>[Odpovědnost 3: co jsi dělal/a + výsledek / dopad]</li>
              {/* Přidej další odrážky dle potřeby */}
            </ul>
          </li>

          {/* ==============================================================
              Duplikuj výše uvedenou <li> pro každou další pracovní zkušenost.
              ============================================================== */}

          {/* Placeholder: další pozice */}
          <li className="ml-6">
            <span className="absolute -left-1.5 mt-1.5 h-3 w-3 rounded-full border border-white bg-gray-200" />
            <time className="mb-1 block text-sm text-gray-300">[Časové období]</time>
            <h3 className="text-lg font-semibold text-gray-300">[Název pozice] — [Firma]</h3>
            <p className="mt-3 text-sm text-gray-300 italic">
              Duplikuj šablonu &lt;li&gt; pro každou pracovní zkušenost.
            </p>
          </li>

        </ol>
      </section>

      <hr className="border-gray-100" />

      {/* ================================================================
          VZDĚLÁNÍ A CERTIFIKACE
          ================================================================ */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="mb-10 text-2xl font-bold tracking-tight sm:text-3xl">
          Vzdělání &amp; Certifikace
        </h2>

        <div className="grid gap-8 sm:grid-cols-2">
          {/* Formální vzdělání */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-gray-400">
              Vzdělání
            </h3>
            <ul className="space-y-4">
              {/* ===========================================================
                  POLOŽKA VZDĚLÁNÍ — šablona
                  [Název školy / instituce]
                  [Obor / studijní program]
                  [Rok zahájení – rok ukončení nebo „probíhá"]
                  =========================================================== */}
              <li className="flex flex-col gap-0.5">
                <span className="font-semibold text-gray-900">[Název školy]</span>
                <span className="text-sm text-gray-600">[Obor / studijní program]</span>
                <span className="text-xs text-gray-400">[RRRR – RRRR]</span>
              </li>
              {/* Duplikuj pro další školy */}
            </ul>
          </div>

          {/* Certifikace a kurzy */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-gray-400">
              Certifikace &amp; Kurzy
            </h3>
            <ul className="space-y-4">
              {/* ===========================================================
                  POLOŽKA CERTIFIKACE — šablona
                  [Název certifikace / kurzu]
                  [Vydávající instituce — např. NN/g, Google, IDEO]
                  [Rok získání]
                  =========================================================== */}
              <li className="flex flex-col gap-0.5">
                <span className="font-semibold text-gray-900">[Název certifikace]</span>
                <span className="text-sm text-gray-600">[Vydávající instituce]</span>
                <span className="text-xs text-gray-400">[Rok]</span>
              </li>
              {/* Duplikuj pro další certifikace */}
              <li className="flex flex-col gap-0.5">
                <span className="font-semibold text-gray-300">[Název certifikace 2]</span>
                <span className="text-sm text-gray-300">[Instituce]</span>
                <span className="text-xs text-gray-300">[Rok]</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <hr className="border-gray-100" />

      {/* ================================================================
          SKILLS & STACK
          ================================================================ */}
      <section className="mx-auto max-w-6xl px-6 py-16 pb-24">
        <h2 className="mb-10 text-2xl font-bold tracking-tight sm:text-3xl">
          Skills &amp; Stack
        </h2>

        <div className="grid gap-8 sm:grid-cols-3">
          {/* --- UX / Design skills --- */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-gray-400">
              UX &amp; Design
            </h3>
            {/* [Hard skills — UX metody a disciplíny]
                Příklady: User Research, Usability Testing, Information Architecture,
                Interaction Design, Service Design, Design Systems, Wireframing, Prototyping */}
            <ul className="flex flex-wrap gap-2">
              {/* Duplikuj <li> pro každou dovednost */}
              <li className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700">[Skill 1]</li>
              <li className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700">[Skill 2]</li>
              <li className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700">[Skill 3]</li>
              <li className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-300 italic">[Přidej další]</li>
            </ul>
          </div>

          {/* --- Nástroje --- */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-gray-400">
              Nástroje
            </h3>
            {/* [Design a prototypovací nástroje]
                Příklady: Figma, FigJam, Maze, Hotjar, Miro, Notion, Jira, Zeplin */}
            <ul className="flex flex-wrap gap-2">
              <li className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700">[Nástroj 1]</li>
              <li className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700">[Nástroj 2]</li>
              <li className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700">[Nástroj 3]</li>
              <li className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-300 italic">[Přidej další]</li>
            </ul>
          </div>

          {/* --- Ostatní / technické znalosti --- */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-gray-400">
              Ostatní
            </h3>
            {/* [Doplňkové znalosti — dle tvého profilu]
                Příklady: HTML/CSS, SQL, Python, Google Analytics, A/B testing,
                Accessibility (WCAG), Agile / Scrum, Design Sprint */}
            <ul className="flex flex-wrap gap-2">
              <li className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700">[Znalost 1]</li>
              <li className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700">[Znalost 2]</li>
              <li className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-300 italic">[Přidej další]</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
