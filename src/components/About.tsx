import { Camera } from 'lucide-react';
import { useClinic } from '../context/ClinicContext';
import { ClinicImage } from './ClinicImage';
import { Reveal } from './Reveal';

export function About() {
  const { data } = useClinic();

  return (
    <section
      id="sobre"
      aria-labelledby="sobre-titulo"
      className="border-b border-[#E4DED3] bg-[#F6F2EB] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Editorial text column */}
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-[#B08A42]">Sobre a clínica</p>
              <h2
                id="sobre-titulo"
                className="mt-3 font-display text-[clamp(2rem,3.4vw,3rem)] font-semibold leading-[1.12] tracking-[-0.015em] text-[#242B2A]"
              >
                Odontologia pensada para acolher cada pessoa
              </h2>

              <p className="mt-6 text-base leading-[1.75] text-[#55615F]">
                Na <strong className="font-medium text-[#242B2A]">{data.name}</strong>,
                localizada em {data.neighborhood}, cada consulta começa com uma
                conversa tranquila. Acreditamos que cuidar da saúde bucal fica
                mais leve quando você se sente ouvido e entende cada passo do
                seu tratamento.
              </p>

              <p className="mt-4 text-base leading-[1.75] text-[#55615F]">
                O trabalho é conduzido pela{' '}
                <strong className="font-medium text-[#242B2A]">{data.doctorName}</strong>,{' '}
                cirurgiã-dentista, junto a uma equipe dedicada a oferecer um
                ambiente organizado, respeitoso e confortável para adultos e
                crianças.
              </p>

              <div className="mt-8 border-t border-[#D9C59D]/70 pt-6">
                <p className="font-display text-2xl font-semibold text-[#242B2A]">
                  {data.doctorName}
                </p>
                <p className="mt-1 text-sm text-[#55615F]">
                  {data.doctorRole}
                  <span aria-hidden="true" className="mx-2 text-[#B08A42]">
                    ·
                  </span>
                  <span>{data.cro}</span>
                </p>
                <p className="mt-3 text-xs leading-relaxed text-[#55615F]">
                  {data.doctorBioNote}
                </p>
              </div>
            </div>

            {/* Reserved real photo slots */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
              {/* Dedicated portrait slot for Dra. Patrícia Souza */}
              <figure className="flex flex-col">
                {data.doctorPhotoUrl ? (
                  <div className="aspect-[3/4] overflow-hidden rounded-t-[120px] rounded-b-sm border border-[#D9C59D] bg-[#EDE7DC]">
                    <img
                      src={data.doctorPhotoUrl}
                      alt={`Retrato oficial da ${data.doctorName}, ${data.doctorRole}`}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                ) : (
                  <div className="flex aspect-[3/4] flex-col items-center justify-center rounded-t-[120px] rounded-b-sm border border-[#D9C59D] bg-gradient-to-b from-[#FDFCFA] to-[#EDE7DC] p-6 text-center">
                    <span
                      aria-hidden="true"
                      className="flex h-20 w-20 items-center justify-center rounded-full border border-[#D9C59D] bg-[#F6F2EB] font-display text-3xl font-medium text-[#2A6B66]"
                    >
                      PS
                    </span>
                    <Camera
                      className="mt-6 h-5 w-5 text-[#B08A42]"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <p className="mt-2.5 max-w-[200px] text-sm font-medium text-[#242B2A]">
                      Foto real da {data.doctorName}
                    </p>
                    <p className="mt-1 max-w-[200px] text-xs leading-relaxed text-[#55615F]">
                      Espaço reservado para inserir o retrato oficial da doutora.
                    </p>
                  </div>
                )}
                <figcaption className="mt-2.5 text-xs leading-relaxed text-[#55615F]">
                  {data.doctorName} · {data.cro}
                </figcaption>
              </figure>

              {/* Consultation room slot */}
              <ClinicImage
                src={data.consultationPhotoUrl}
                alt={
                  data.consultationIsCustom
                    ? `Consultório da ${data.name}`
                    : 'Consultório odontológico organizado e iluminado com tons de branco, bege e verde-água — imagem ilustrativa'
                }
                containerClassName="sm:pt-10"
                className="aspect-[3/4] rounded-sm border border-[#E4DED3]"
                caption={
                  data.consultationIsCustom
                    ? `Consultório da ${data.name}.`
                    : 'Imagem ilustrativa · Espaço reservado para foto real do consultório.'
                }
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
