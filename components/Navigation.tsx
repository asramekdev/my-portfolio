import Link from "next/link";

export default function Navigation() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/[0.05] bg-canvas/80 backdrop-blur-md">
      <nav
        className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4"
        aria-label="Hlavní navigace"
      >
        {/* [Logo / Jméno] — Doplň své jméno nebo iniciály */}
        <Link
          href="/"
          className="text-lg font-black tracking-tighter text-white transition-colors duration-300 hover:text-primary-glow"
        >
          [Tvoje Jméno]
        </Link>

        {/* Horizontální menu — 4 položky */}
        <ul className="flex items-center gap-8 text-sm font-medium">
          <li>
            <Link
              href="/"
              className="text-white/70 transition-colors duration-300 hover:text-primary-glow"
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              href="/about"
              className="text-white/70 transition-colors duration-300 hover:text-primary-glow"
            >
              About &amp; Experiences
            </Link>
          </li>
          <li>
            <Link
              href="/projects"
              className="text-white/70 transition-colors duration-300 hover:text-primary-glow"
            >
              Projects
            </Link>
          </li>
          <li>
            <Link
              href="/contact"
              className="rounded-full border border-primary-glow/40 px-4 py-1.5 text-primary-glow transition-all duration-300 hover:border-primary-glow hover:bg-primary-glow/10 hover:shadow-[0_0_20px_rgba(56,189,248,0.25)]"
            >
              Contact
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
