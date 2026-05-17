import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.05] bg-white/[0.01]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
        {/* Copyright — Doplň své jméno a aktuální rok */}
        <p className="text-sm text-white/30">
          &copy; {new Date().getFullYear()} [Tvoje Jméno]. Všechna práva
          vyhrazena.
        </p>

        {/* Sociální / profesní odkazy */}
        <nav aria-label="Patičkové odkazy" className="flex gap-6 text-sm text-white/40">
          {/* [LinkedIn URL] */}
          <Link
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-300 hover:text-primary-glow"
          >
            LinkedIn
          </Link>

          {/* [Behance / Dribbble URL] */}
          <Link
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-300 hover:text-primary-glow"
          >
            Behance
          </Link>

          {/* [CV PDF URL] */}
          <Link
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-300 hover:text-primary-glow"
          >
            CV ke stažení
          </Link>
        </nav>
      </div>
    </footer>
  );
}
