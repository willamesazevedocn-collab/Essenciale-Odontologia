import { Star } from 'lucide-react';
import { useClinic } from '../context/ClinicContext';
import { ClinicImage } from './ClinicImage';
import { WhatsAppIcon } from './WhatsAppIcon';

export function Hero() {
  const { data, googleRating, googleReviewCount, getWhatsAppUrl } = useClinic();

  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-[#E4DED3] bg-[#FDFCFA]"
    >
      <div className="mx-auto max-w-6xl px-4 pb-12 pt-10 sm:px-6 sm:pt-14 lg:px-8 lg:pb-16 lg:pt-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Primary editorial column */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-medium text-[#2A6B66]">
              <span>{data.name}</span>
              <span aria-hidden="true" className="mx-2 text-[#B08A42]">
                ·
              </span>
              <span className="text-[#55615F]">
                {data.neighborhood}, {data.cityState}
              </span>
            </p>

            <h1 className="mt-4 font-display text-[clamp(2.45rem,4.5vw,3.95rem)] font-semibold leading-[1.06] tracking-[-0.02em] text-[#242B2A]">
              Cuidado odontológico com calma, respeito e confiança
            </h1>

            <p className="mt-5 max-w-xl text-base leading-[1.7] text-[#55615F] sm:text-[17px]">
              Um espaço acolhedor em {data.neighborhood} para cuidar do sorriso
              de toda a família — com explicações claras em cada etapa e atenção
              especial a quem tem receio de dentista.
            </p>

            <div className="mt-8 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full bg-[#2A6B66] px-7 py-3.5 text-sm font-medium text-white transition-all duration-150 hover:bg-[#205450] whitespace-nowrap"
              >
                <WhatsAppIcon className="h-5 w-5 shrink-0" />
                <span>Agendar pelo WhatsApp</span>
              </a>

              <a
                href="#primeira-consulta"
                className="inline-flex min-h-[50px] items-center justify-center border-b border-[#D9C59D] px-2 text-sm font-medium text-[#242B2A] transition-colors duration-150 hover:border-[#B08A42] hover:text-[#2A6B66] whitespace-nowrap"
              >
                Ver como é a primeira consulta
              </a>
            </div>

            {/* Selo da avaliação no Google */}
            <div className="mt-9 border-t border-[#E4DED3] pt-6">
              <a
                href="#avaliacoes"
                className="group inline-flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#242B2A]"
                aria-label={`Avaliação ${googleRating} no Google com base em ${googleReviewCount} avaliações`}
              >
                <span className="flex items-center gap-0.5 text-[#B08A42]" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-current" strokeWidth={1.5} />
                  ))}
                </span>
                <span className="font-semibold tabular-nums">
                  {googleRating} no Google
                </span>
                <span aria-hidden="true" className="text-[#D9C59D]">
                  ·
                </span>
                <span className="text-[#55615F] underline-offset-4 group-hover:underline">
                  {googleReviewCount} avaliações reais
                </span>
              </a>
            </div>
          </div>

          {/* Balanced visual column */}
          <div className="flex flex-col lg:col-span-6">
            <ClinicImage
              src={data.receptionPhotoUrl}
              alt={
                data.receptionIsCustom
                  ? `Recepção da ${data.name}`
                  : 'Ambiente de recepção claro e acolhedor com tons de bege, branco e verde-água — imagem ilustrativa'
              }
              priority
              containerClassName="h-full"
              className="aspect-[4/3] rounded-sm border border-[#E4DED3] lg:aspect-auto lg:h-full"
              caption={
                data.receptionIsCustom
                  ? `Recepção da ${data.name}.`
                  : 'Imagem ilustrativa · Espaço reservado para foto real da recepção.'
              }
            />
          </div>
        </div>

        {/* Quiet 3-column summary row below the hero split */}
        <div className="mt-12 grid grid-cols-1 gap-6 border-t border-[#E4DED3] pt-8 sm:grid-cols-3 lg:mt-14">
          <div>
            <p className="text-xs font-medium text-[#B08A42]">Responsável técnica</p>
            <p className="mt-1 text-sm font-medium text-[#242B2A]">
              {data.doctorName}
            </p>
            <p className="text-xs text-[#55615F]">
              {data.doctorRole} · {data.cro}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#B08A42]">Endereço em Natal</p>
            <p className="mt-1 text-sm font-medium text-[#242B2A]">
              {data.street}
            </p>
            <p className="text-xs text-[#55615F]">
              {data.neighborhood}, {data.cityState}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#B08A42]">Atendimento pelo WhatsApp</p>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-block text-sm font-medium text-[#242B2A] tabular-nums transition-colors hover:text-[#2A6B66]"
            >
              {data.phoneDisplay}
            </a>
            <p className="text-xs text-[#55615F]">
              Horário: {data.openingHours}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
