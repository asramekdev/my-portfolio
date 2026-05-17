import Link from "next/link";

export default function ProjectsPage() {
  return (
    <>
      {/* ================================================================
          ÚVODNÍ SEKCE — PORTFOLIO / PROJEKTY
          ================================================================ */}
      <section className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
        {/* [Nadpis sekce] — např. "Projekty" nebo "Moje práce" */}
        <h1 className="text-4xl font-black tracking-tighter text-white sm:text-5xl">
          [Nadpis stránky — např. „Projekty"]
        </h1>

        {/* [Úvod o tvém designovém přístupu] */}
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/60">
          [Úvod: 2–4 věty o tvém designovém přístupu, procesu a filozofii]
        </p>
      </section>

      {/* ================================================================
          PROJEKTOVÝ GRID
          ================================================================ */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="grid gap-10 sm:grid-cols-2">

          {/* ==============================================================
              KARTA PROJEKTU — šablona (duplikuj pro každý projekt)
              ============================================================== */}
          <article className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.05] bg-white/[0.02] backdrop-blur-md transition-all duration-300 hover:border-white/10 hover:bg-white/[0.06] hover:shadow-[0_0_40px_rgba(56,189,248,0.18)]">
            {/* [Cover Image projektu] */}
            <div className="aspect-video w-full border-b border-white/[0.05] bg-white/[0.03] flex items-center justify-center text-xs text-white/30">
              [Cover image projektu — doporučeno 16:9]
            </div>

            <div className="flex flex-1 flex-col gap-3 p-6">
              {/* [Název projektu] */}
              <h2 className="text-xl font-black tracking-tight text-white transition-colors duration-300 group-hover:text-primary-glow">
                [Název projektu]
              </h2>

              {/* [Tvoje role + časové období] */}
              <p className="text-sm text-white/40">
                [Tvoje role] · [Časové období nebo rok]
              </p>

              {/* [Tagy / kategorie projektu — volitelné] */}
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full border border-primary-glow/20 px-3 py-0.5 text-xs text-primary-glow/60">
                  [Tag 1]
                </span>
                <span className="rounded-full border border-primary-glow/20 px-3 py-0.5 text-xs text-primary-glow/60">
                  [Tag 2]
                </span>
                {/* Přidej další tagy dle potřeby */}
              </div>

              {/* [Stručný popis problému] */}
              <p className="text-sm leading-relaxed text-white/60">
                [Stručný popis problému: co bylo výzvou, kdo byli uživatelé, co bylo na hře]
              </p>

              {/* Odkaz na detail projektu */}
              <Link
                href="#"
                className="mt-auto self-start text-sm font-medium text-primary-glow/70 underline-offset-4 transition-colors duration-300 hover:text-primary-glow hover:underline"
              >
                Číst case study →
              </Link>
            </div>
          </article>

          {/* ==============================================================
              Duplikuj výše uvedenou <article> kartu pro každý další projekt.
              ============================================================== */}

          {/* Placeholder karta 2 */}
          <article className="group flex flex-col overflow-hidden rounded-2xl border border-dashed border-white/[0.08]">
            <div className="aspect-video w-full bg-white/[0.02] flex items-center justify-center text-xs text-white/20">
              [Další projekt — duplikuj kartu výše]
            </div>
            <div className="p-6 text-sm text-white/20 italic">
              Duplikuj šablonu karty pro každý projekt, který chceš zobrazit.
            </div>
          </article>

        </div>
      </section>
    </>
  );
}
