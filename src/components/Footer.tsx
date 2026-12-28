import { useClinic } from '../context/ClinicContext';
import { NAV_LINKS } from '../data/clinic';

export function Footer() {
  const { data, instagramUrl, getWhatsAppUrl } = useClinic();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E4DED3] bg-[#242B2A] text-[#F6F2EB]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Clinic identity */}
          <div className="md:col-span-5">
            <a
              href="#inicio"
              className="font-display text-3xl font-semibold tracking-tight text-white"
            >
              {data.name}
            </a>
            <p className="mt-4 text-sm leading-relaxed text-[#D8DFDD]">
              Responsável técnica: {data.doctorName}
              <br />
              {data.doctorRole} · {data.cro}
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <p className="text-xs font-medium text-[#D9C59D]">Navegação</p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#D8DFDD]">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#perguntas-frequentes"
                  className="transition-colors hover:text-white"
                >
                  Perguntas frequentes
                </a>
              </li>
            </ul>
          </div>

          {/* Contacts */}
          <div className="md:col-span-4">
            <p className="text-xs font-medium text-[#D9C59D]">Contatos</p>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#D8DFDD]">
              <li>
                {data.street}, {data.neighborhood}
                <br />
                {data.cityState}, {data.cep}
              </li>
              <li>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tabular-nums transition-colors hover:text-white"
                >
                  WhatsApp: {data.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  Instagram: {data.instagramHandle}
                </a>
              </li>
              <li className="text-[#C1CCC9]">
                Horário: {data.openingHours}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/15 pt-6 text-xs text-[#C1CCC9] sm:flex-row sm:items-center">
          <p>
            © {currentYear} {data.name}. Todos os direitos reservados.
          </p>
          <p>
            {data.neighborhood}, {data.cityState}
          </p>
        </div>
      </div>
    </footer>
  );
}
