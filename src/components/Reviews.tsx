import { Star } from 'lucide-react';
import { CLINIC, GOOGLE_REVIEWS } from '../data/clinic';
import { Reveal } from './Reveal';

export function Reviews() {
  return (
    <section
      id="avaliacoes"
      aria-labelledby="avaliacoes-titulo"
      className="border-b border-[#E4DED3] bg-[#F6F2EB] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b border-[#E4DED3] pb-8 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-medium text-[#B08A42]">Avaliações</p>
              <h2
                id="avaliacoes-titulo"
                className="mt-3 font-display text-[clamp(2rem,3.4vw,3rem)] font-semibold leading-[1.12] tracking-[-0.015em] text-[#242B2A]"
              >
                O que os pacientes dizem no Google
              </h2>
            </div>

            <div className="flex flex-col sm:items-end">
              <div className="flex items-center gap-2">
                <span className="font-display text-4xl font-semibold leading-none text-[#242B2A] tabular-nums">
                  {CLINIC.googleRating}
                </span>
                <div className="flex items-center gap-0.5 text-[#B08A42]" aria-label="5 de 5 estrelas">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-current" strokeWidth={1.5} aria-hidden="true" />
                  ))}
                </div>
              </div>
              <p className="mt-1.5 text-sm text-[#55615F] tabular-nums">
                Baseado em {CLINIC.googleReviewCount} avaliações no Google
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
          {GOOGLE_REVIEWS.map((review, idx) => (
            <Reveal key={review.id} delayMs={idx * 60} className="h-full">
              <figure className="flex h-full flex-col justify-between rounded-sm border border-[#E4DED3] bg-white p-8">
                <div>
                  <span
                    aria-hidden="true"
                    className="block font-display text-4xl leading-none text-[#B08A42]"
                  >
                    “
                  </span>
                  <blockquote className="mt-2 font-display text-[23px] font-medium leading-[1.35] text-[#242B2A]">
                    {review.quote}
                  </blockquote>
                </div>

                <figcaption className="mt-8 flex items-center justify-between gap-3 border-t border-[#E4DED3] pt-4 text-xs text-[#55615F]">
                  <span>{review.source}</span>
                  <span
                    className="flex items-center gap-0.5 text-[#B08A42]"
                    aria-label="5 estrelas"
                  >
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className="h-3.5 w-3.5 fill-current"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    ))}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
