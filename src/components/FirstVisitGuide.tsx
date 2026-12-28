import { FIRST_VISIT_STEPS } from '../data/clinic';
import { Reveal } from './Reveal';

export function FirstVisitGuide() {
  return (
    <section
      id="primeira-consulta"
      aria-labelledby="primeira-consulta-titulo"
      className="border-b border-[#E4DED3] bg-[#F6F2EB] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#B08A42]">
                Sua primeira consulta
              </p>
              <h2
                id="primeira-consulta-titulo"
                className="mt-3 font-display text-[clamp(2rem,3.4vw,3rem)] font-semibold leading-[1.12] tracking-[-0.015em] text-[#242B2A]"
              >
                Como funciona o atendimento, passo a passo
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#55615F]">
              Saber o que esperar ajuda a reduzir o nervosismo. Por isso, cada
              visita segue um ritmo acolhedor e previsível.
            </p>
          </div>
        </Reveal>

        <ol className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:border-t lg:border-[#E4DED3]">
          {FIRST_VISIT_STEPS.map((step, idx) => (
            <Reveal
              key={step.number}
              delayMs={idx * 60}
              className={`relative flex flex-col border-t border-[#E4DED3] pt-6 lg:border-t-0 lg:pt-9 ${
                idx < FIRST_VISIT_STEPS.length - 1
                  ? 'lg:border-r lg:border-[#E4DED3] lg:pr-7'
                  : ''
              } ${idx > 0 ? 'lg:pl-7' : ''}`}
            >
              <li className="flex h-full flex-col">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-display text-4xl font-semibold leading-none text-[#2A6B66] tabular-nums">
                    {step.number}
                  </span>
                  <span className="text-xs font-medium text-[#B08A42]">
                    {step.note}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-semibold leading-snug text-[#242B2A]">
                  {step.title}
                </h3>

                <p className="mt-2.5 text-[15px] leading-[1.7] text-[#55615F]">
                  {step.description}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
