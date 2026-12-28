import { CLINIC, DIFFERENTIALS } from '../data/clinic';
import { ClinicImage } from './ClinicImage';
import { Reveal } from './Reveal';

export function Differentials() {
  return (
    <section
      id="diferenciais"
      aria-labelledby="diferenciais-titulo"
      className="border-b border-[#E4DED3] bg-[#EAF2F0] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Editorial photo column */}
            <div className="flex flex-col lg:col-span-5">
              <p className="text-sm font-medium text-[#2A6B66]">
                Por que escolher a Essenciale
              </p>
              <h2
                id="diferenciais-titulo"
                className="mt-3 font-display text-[clamp(2rem,3.4vw,3rem)] font-semibold leading-[1.12] tracking-[-0.015em] text-[#242B2A]"
              >
                Um atendimento pensado para deixar você à vontade
              </h2>

              <ClinicImage
                src={CLINIC.images.detail}
                alt="Detalhe de ambiente tranquilo com vaso de cerâmica, ramo de eucalipto e toalha de linho bege — espaço ilustrativo"
                containerClassName="mt-8 flex-1"
                className="aspect-[4/3] rounded-sm border border-[#D4E1DD]"
                caption="Ambiente planejado para acolher com tranquilidade desde a chegada."
              />
            </div>

            {/* Clean numbered list with hairline dividers */}
            <div className="flex flex-col justify-center lg:col-span-7">
              <ol className="divide-y divide-[#C7DAD5] border-y border-[#C7DAD5]">
                {DIFFERENTIALS.map((item) => (
                  <li
                    key={item.number}
                    className="grid grid-cols-1 gap-2 py-7 sm:grid-cols-[56px_1fr] sm:gap-5"
                  >
                    <span className="font-display text-2xl font-medium text-[#B08A42] tabular-nums">
                      {item.number}.
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold leading-snug text-[#242B2A]">
                        {item.title}
                      </h3>
                      <p className="mt-2 max-w-xl text-[15px] leading-[1.7] text-[#475452]">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
