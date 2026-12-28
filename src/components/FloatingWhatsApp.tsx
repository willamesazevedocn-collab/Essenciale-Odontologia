import { useClinic } from '../context/ClinicContext';
import { WhatsAppIcon } from './WhatsAppIcon';

export function FloatingWhatsApp() {
  const { getWhatsAppUrl } = useClinic();

  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Agendar consulta pelo WhatsApp"
      className="group fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#1F7A5C] text-white shadow-[0_8px_24px_rgba(31,122,92,0.32)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#19634A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1F7A5C] sm:w-auto sm:gap-2.5 sm:px-5"
    >
      <WhatsAppIcon className="h-6 w-6 shrink-0" />
      <span className="hidden text-sm font-medium whitespace-nowrap sm:inline">
        Agendar
      </span>
    </a>
  );
}
