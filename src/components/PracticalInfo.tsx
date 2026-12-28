import { Car, CreditCard, ShieldCheck } from 'lucide-react';
import { useClinic } from '../context/ClinicContext';
import { isPlaceholderValue } from '../data/clinic';
import { Reveal } from './Reveal';

export function PracticalInfo() {
  const { data, getWhatsAppUrl } = useClinic();

  const items = [
    {
      id: 'convenios',
      icon: ShieldCheck,
      title: 'Convênios',
      value: data.insuranceInfo,
      fallback: 'Consulte pelo WhatsApp as opções de atendimento e convênios.',
      whatsappMessage:
        'Olá! Vim pelo site e gostaria de confirmar se a clínica atende algum convênio.',
    },
    {
      id: 'estacionamento',
      icon: Car,
      title: 'Estacionamento',
      value: data.parkingInfo,
      fallback: 'Confirme pelo WhatsApp as orientações de acesso e estacionamento.',
      whatsappMessage:
        'Olá! Vim pelo site e gostaria de saber como funciona o estacionamento na clínica.',
    },
    {
      id: 'pagamento',
      icon: CreditCard,
      title: 'Formas de pagamento',
      value: data.paymentInfo,
      fallback: 'Tire suas dúvidas sobre formas de pagamento diretamente com a equipe.',
      whatsappMessage:
        'Olá! Vim pelo site e gostaria de informações sobre as formas de pagamento.',
    },
  ];

  return (
    <section
      id="informacoes-praticas"
      aria-labelledby="praticas-titulo"
      className="border-b border-[#E4DED3] bg-[#EAF2F0] py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-medium text-[#2A6B66]">
                Antes de vir à clínica
              </p>
              <h2
                id="praticas-titulo"
                className="mt-2 font-display text-[clamp(1.85rem,3vw,2.5rem)] font-semibold leading-[1.15] tracking-[-0.015em] text-[#242B2A]"
              >
                Informações práticas para sua visita
              </h2>
            </div>
            <p className="text-xs text-[#475452]">
              Confirme os detalhes atualizados diretamente pelo WhatsApp.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {items.map((item, idx) => {
            const Icon = item.icon;
            const pending = isPlaceholderValue(item.value);

            return (
              <Reveal key={item.id} delayMs={idx * 50} className="h-full">
                <div className="flex h-full flex-col justify-between rounded-sm border border-[#D4E1DD] bg-white p-6">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EAF2F0] text-[#2A6B66]">
                        <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                      </span>
                      <h3 className="text-base font-semibold text-[#242B2A]">
                        {item.title}
                      </h3>
                    </div>

                    <p className="mt-4 text-sm leading-[1.7] text-[#55615F]">
                      {pending ? item.fallback : item.value}
                    </p>

                    {pending ? (
                      <p className="mt-2 text-xs text-[#8C6D32]">
                        Status: {item.value || '[PREENCHER]'}
                      </p>
                    ) : null}
                  </div>

                  <div className="mt-5 border-t border-[#E4DED3] pt-3.5">
                    <a
                      href={getWhatsAppUrl(item.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-[#2A6B66] transition-colors hover:text-[#205450]"
                    >
                      Confirmar pelo WhatsApp →
                    </a>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
