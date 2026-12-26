import { DEVELOPER } from '../data/portfolio';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E5E7EB] bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <div>
          <a
            href="#top"
            className="font-display text-base font-semibold tracking-tight text-[#0F1115]"
          >
            {DEVELOPER.name}
          </a>
          <p className="mt-1 text-xs text-[#525866]">
            © {year} {DEVELOPER.name}. All rights reserved.
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-6 text-sm text-[#525866]"
        >
          <a
            href="#projects"
            className="hover:text-[#0F1115] transition-colors whitespace-nowrap"
          >
            Projects
          </a>
          <a
            href="#services"
            className="hover:text-[#0F1115] transition-colors whitespace-nowrap"
          >
            Services
          </a>
          <a
            href="#contact"
            className="hover:text-[#0F1115] transition-colors whitespace-nowrap"
          >
            Contact
          </a>
          <a
            href={`mailto:${DEVELOPER.email}`}
            className="hover:text-[#1D4ED8] transition-colors whitespace-nowrap"
          >
            Email
          </a>
        </nav>
      </div>
    </footer>
  );
}
