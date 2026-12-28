import {
  ArrowUpRight,
  Feather,
  Gem,
  Layers,
  ShieldCheck,
  Smile,
  Sun,
} from 'lucide-react';
import { useClinic } from '../context/ClinicContext';
import { TREATMENTS, type TreatmentItem } from '../data/clinic';
import { Reveal } from './Reveal';

function TreatmentIcon({ icon }: { icon: TreatmentItem['icon'] }) {
  const iconClass = 'h-5 w-5 text-[#2A6B66]';
  switch (icon) {
    case 'sun':
      return <Sun className={iconClass} strokeWidth={1.6} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={iconClass} strokeWidth={1.6} aria-hidden="true" />;
    case 'layers':
      return <Layers className={iconClass} strokeWidth={1.6} aria-hidden="true" />;
    case 'smile':
      return <Smile className={iconClass} strokeWidth={1.6} aria-hidden="true" />;
    case 'gem':
      return <Gem className={iconClass} strokeWidth={1.6} aria-hidden="true" />;
    case 'feather':
      return <Feather className={iconClass} strokeWidth={1.6} aria-hidden="true" />;
  }
}

export function Treatments() {
  const { getWhatsAppUrl } = useClinic();

  return (
    <section
      id="tratamentos"
      aria-labelledby="tratamentos-titulo"
      className="border-b border-[#E4DED3] bg-[#FDFCFA] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#B08A42]">Tratamentos</p>
              <h2
                id="tratamentos-titulo"
                className="mt-3 font-display text-[clamp(2rem,3.4vw,3rem)] font-semibold leading-[1.12] tracking-[-0.015em] text-[#242B2A]"
              >
                Cuidados para a saúde e a harmonia do seu sorriso
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#55615F]">
              Todo tratamento começa com avaliação presencial e explicação clara
              sobre o que é indicado para o seu caso.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TREATMENTS.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 45} className="h-full">
              <article className="group flex h-full flex-col rounded-sm border border-[#E4DED3] bg-white p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B9D3CE]">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#EAF2F0] transition-colors duration-200 group-hover:bg-[#DCE9E6]">
                  <TreatmentIcon icon={item.icon} />
                </div>

                <h3 className="mt-6 font-display text-[26px] font-semibold leading-tight text-[#242B2A]">
                  {item.title}
                </h3>

                <p className="mt-3 flex-1 text-[15px] leading-[1.7] text-[#55615F]">
                  {item.description}
                </p>

                <div className="mt-6 border-t border-[#E4DED3]/80 pt-4">
                  <a
                    href={getWhatsAppUrl(item.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#2A6B66] transition-colors hover:text-[#205450]"
                    aria-label={`Conversar no WhatsApp sobre ${item.title}`}
                  >
                    <span>Saber mais pelo WhatsApp</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
