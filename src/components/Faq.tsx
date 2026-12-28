import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useClinic } from '../context/ClinicContext';
import { FAQ_ITEMS } from '../data/clinic';
import { Reveal } from './Reveal';
import { WhatsAppIcon } from './WhatsAppIcon';

export function Faq() {
  const { data, getWhatsAppUrl } = useClinic();
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? '' : id));
  };

  return (
    <section
      id="perguntas-frequentes"
      aria-labelledby="faq-titulo"
      className="border-b border-[#E4DED3] bg-[#FDFCFA] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-[#B08A42]">
                Perguntas frequentes
              </p>
              <h2
                id="faq-titulo"
                className="mt-3 font-display text-[clamp(2rem,3.4vw,3rem)] font-semibold leading-[1.12] tracking-[-0.015em] text-[#242B2A]"
              >
                Dúvidas comuns antes da primeira visita
              </h2>
              <p className="mt-4 max-w-md text-base leading-[1.7] text-[#55615F]">
                Se preferir conversar diretamente antes de agendar, nossa equipe
                está disponível pelo WhatsApp para orientar você com calma.
              </p>
              <a
                href={getWhatsAppUrl(
                  'Olá! Vim pelo site e tenho uma dúvida antes de agendar minha consulta.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#2A6B66] bg-transparent px-6 py-3 text-sm font-medium text-[#2A6B66] transition-colors duration-150 hover:bg-[#2A6B66] hover:text-white"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>Tirar uma dúvida</span>
              </a>
            </div>

            <div className="lg:col-span-7">
              <div className="divide-y divide-[#D9D1C3] border-y border-[#D9D1C3]">
                {FAQ_ITEMS.map((item) => {
                  const isOpen = openId === item.id;
                  const panelId = `faq-panel-${item.id}`;
                  const buttonId = `faq-button-${item.id}`;

                  const answerText =
                    item.id === 'localizacao'
                      ? `Estamos na ${data.street}, ${data.neighborhood}, ${data.cityState} (${data.cep}), com fácil acesso próximo ao shopping Natal. Horário de funcionamento: ${data.openingHours}.`
                      : item.answer;

                  return (
                    <div key={item.id}>
                      <h3>
                        <button
                          id={buttonId}
                          type="button"
                          onClick={() => toggleItem(item.id)}
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          className="flex min-h-[64px] w-full items-center justify-between gap-4 py-5 text-left text-base font-medium leading-snug text-[#242B2A] transition-colors hover:text-[#2A6B66]"
                        >
                          <span>{item.question}</span>
                          <ChevronDown
                            className={`h-5 w-5 shrink-0 text-[#B08A42] transition-transform duration-200 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      </h3>

                      {isOpen ? (
                        <div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          className="pb-6 pr-8 text-[15px] leading-[1.75] text-[#55615F]"
                        >
                          {answerText}
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
