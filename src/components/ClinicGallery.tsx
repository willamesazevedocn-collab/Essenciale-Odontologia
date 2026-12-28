import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { useClinic } from '../context/ClinicContext';
import { Reveal } from './Reveal';

export function ClinicGallery() {
  const { data } = useClinic();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const photos = data.gallery;
  const activePhoto = activeIndex !== null ? photos[activeIndex] ?? null : null;

  useEffect(() => {
    if (activeIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % photos.length
        );
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + photos.length) % photos.length
        );
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, photos.length]);

  if (photos.length === 0) return null;

  return (
    <section
      id="galeria"
      aria-labelledby="galeria-titulo"
      className="border-b border-[#E4DED3] bg-[#FDFCFA] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#B08A42]">
                Nosso espaço
              </p>
              <h2
                id="galeria-titulo"
                className="mt-3 font-display text-[clamp(2rem,3.4vw,3rem)] font-semibold leading-[1.12] tracking-[-0.015em] text-[#242B2A]"
              >
                Um ambiente pensado para transmitir calma
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#55615F]">
              Toque ou clique em qualquer foto para ampliar e conhecer melhor os
              ambientes.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((photo, index) => (
            <Reveal key={photo.id} delayMs={index * 55}>
              <figure className="group flex flex-col">
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Ampliar foto: ${photo.title}`}
                  className="relative aspect-[4/3] w-full cursor-zoom-in overflow-hidden rounded-sm border border-[#E4DED3] bg-[#EDE7DC] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2A6B66]"
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-3 right-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#242B2A]/75 text-white opacity-90 transition-opacity duration-150 group-hover:opacity-100"
                  >
                    <Expand className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                </button>
                <figcaption className="mt-3">
                  <p className="text-sm font-semibold text-[#242B2A]">
                    {photo.title}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#55615F]">
                    {photo.caption}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {activePhoto && activeIndex !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Visualização ampliada: ${activePhoto.title}`}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#181E1D]/92 p-4 backdrop-blur-xs sm:p-6"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative flex w-full max-w-4xl flex-col gap-4"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 text-white">
              <div className="min-w-0">
                <p className="truncate font-display text-2xl font-semibold">
                  {activePhoto.title}
                </p>
                <p className="text-xs text-white/75 tabular-nums">
                  Foto {activeIndex + 1} de {photos.length}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Fechar foto ampliada"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative overflow-hidden rounded-sm bg-black/30">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                referrerPolicy="no-referrer"
                className="max-h-[70vh] w-full object-contain"
              />

              {photos.length > 1 ? (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((prev) =>
                        prev === null
                          ? null
                          : (prev - 1 + photos.length) % photos.length
                      )
                    }
                    aria-label="Foto anterior"
                    className="absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#181E1D]/75 text-white transition-colors hover:bg-[#181E1D]"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((prev) =>
                        prev === null ? null : (prev + 1) % photos.length
                      )
                    }
                    aria-label="Próxima foto"
                    className="absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#181E1D]/75 text-white transition-colors hover:bg-[#181E1D]"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              ) : null}
            </div>

            <p className="text-sm leading-relaxed text-white/80">
              {activePhoto.caption}
            </p>
          </div>
        </div>
      ) : null}
    </section>
  );
}
