import { Clock, Instagram, MapPin, Navigation, Phone } from 'lucide-react';
import { useClinic } from '../context/ClinicContext';
import { QuickBookingForm } from './QuickBookingForm';
import { Reveal } from './Reveal';

export function ContactLocation() {
  const {
    data,
    fullAddress,
    instagramUrl,
    mapsDirectionsUrl,
    mapsEmbedUrl,
    getWhatsAppUrl,
  } = useClinic();

  return (
    <section
      id="contato"
      aria-labelledby="contato-titulo"
      className="bg-[#FDFCFA] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
            {/* Quick WhatsApp booking form */}
            <div className="lg:col-span-6">
              <p className="text-sm font-medium text-[#B08A42]">
                Localização e contato
              </p>
              <h2
                id="contato-titulo"
                className="mt-3 font-display text-[clamp(2rem,3.4vw,3rem)] font-semibold leading-[1.12] tracking-[-0.015em] text-[#242B2A]"
              >
                Agende sua visita em {data.neighborhood}
              </h2>
              <p className="mt-3 mb-7 text-base leading-[1.7] text-[#55615F]">
                Fácil acesso próximo ao shopping Natal. Monte sua mensagem
                abaixo para iniciar o atendimento pelo WhatsApp.
              </p>

              <QuickBookingForm />
            </div>

            {/* Contact info & embedded Google Map */}
            <div className="flex flex-col gap-6 lg:col-span-6 lg:pt-4">
              <div className="overflow-hidden rounded-sm border border-[#E4DED3] bg-[#F6F2EB]">
                <iframe
                  title={`Mapa de localização da ${data.name} em ${data.neighborhood}, ${data.cityState}`}
                  src={mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-[300px] w-full border-0 sm:h-[340px]"
                  allowFullScreen
                />
              </div>

              <div className="rounded-sm border border-[#E4DED3] bg-white p-6">
                <dl className="grid grid-cols-1 gap-5 text-sm sm:grid-cols-2">
                  <div className="flex items-start gap-3 sm:col-span-2">
                    <MapPin
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#2A6B66]"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-medium text-[#242B2A]">Endereço</dt>
                      <dd className="mt-0.5 leading-relaxed text-[#55615F]">
                        {fullAddress}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#2A6B66]"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-medium text-[#242B2A]">
                        Telefone e WhatsApp
                      </dt>
                      <dd className="mt-0.5">
                        <a
                          href={getWhatsAppUrl()}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#55615F] tabular-nums transition-colors hover:text-[#2A6B66]"
                        >
                          {data.phoneDisplay}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Instagram
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#2A6B66]"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-medium text-[#242B2A]">Instagram</dt>
                      <dd className="mt-0.5">
                        <a
                          href={instagramUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#55615F] transition-colors hover:text-[#2A6B66]"
                        >
                          {data.instagramHandle}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 sm:col-span-2">
                    <Clock
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#2A6B66]"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-medium text-[#242B2A]">
                        Horário de funcionamento
                      </dt>
                      <dd className="mt-0.5 text-[#55615F]">
                        {data.openingHours}
                      </dd>
                    </div>
                  </div>
                </dl>

                <div className="mt-6 border-t border-[#E4DED3] pt-5">
                  <a
                    href={mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-[#D9C59D] bg-white px-6 py-2.5 text-sm font-medium text-[#242B2A] transition-colors duration-150 hover:border-[#B08A42] hover:bg-[#F6F2EB]"
                  >
                    <Navigation
                      className="h-4 w-4 shrink-0 text-[#B08A42]"
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                    <span>Como chegar no Google Maps</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
