import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useClinic } from '../context/ClinicContext';
import { NAV_LINKS } from '../data/clinic';
import { WhatsAppIcon } from './WhatsAppIcon';

export function Header() {
  const { data, getWhatsAppUrl } = useClinic();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'border-b border-[#E4DED3] bg-[#FDFCFA]/95 backdrop-blur-sm'
          : 'border-b border-[#E4DED3]/70 bg-[#FDFCFA]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single text wordmark */}
        <a
          href="#inicio"
          onClick={() => setMenuOpen(false)}
          className="font-display text-2xl font-semibold tracking-tight text-[#242B2A] whitespace-nowrap shrink-0 transition-colors hover:text-[#2A6B66]"
          aria-label={`${data.name} – voltar ao início`}
        >
          {data.shortName}
        </a>

        {/* Zone 2: 5 clean single-line navigation links */}
        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 text-sm font-medium text-[#55615F] transition-colors duration-150 hover:text-[#242B2A] whitespace-nowrap shrink-0"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[#B08A42] transition-transform duration-200 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary CTA action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full bg-[#2A6B66] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#205450] whitespace-nowrap shrink-0 md:inline-flex"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>Agendar consulta</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md text-[#242B2A] transition-colors hover:bg-[#F6F2EB] md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation panel */}
      {menuOpen ? (
        <nav
          id="mobile-nav"
          aria-label="Menu móvel"
          className="border-t border-[#E4DED3] bg-[#FDFCFA] px-4 pb-6 pt-3 md:hidden"
        >
          <ul className="divide-y divide-[#E4DED3]/70">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[48px] items-center justify-between text-base font-medium text-[#242B2A] transition-colors hover:text-[#2A6B66]"
                >
                  <span>{link.label}</span>
                  <span aria-hidden="true" className="text-[#B08A42]">
                    →
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="mt-4 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#2A6B66] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#205450]"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>Agendar pelo WhatsApp</span>
          </a>
        </nav>
      ) : null}
    </header>
  );
}
