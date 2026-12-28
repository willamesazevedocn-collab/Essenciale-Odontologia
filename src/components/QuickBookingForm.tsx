import { useMemo, useState, type FormEvent } from 'react';
import { Check } from 'lucide-react';
import { useClinic } from '../context/ClinicContext';
import { TREATMENTS } from '../data/clinic';
import { WhatsAppIcon } from './WhatsAppIcon';

const PERIODS = [
  'Manhã',
  'Tarde',
  'Sem preferência',
] as const;

type PreferredPeriod = (typeof PERIODS)[number];

export function QuickBookingForm() {
  const { getWhatsAppUrl } = useClinic();
  const [name, setName] = useState('');
  const [treatment, setTreatment] = useState('Avaliação geral');
  const [period, setPeriod] = useState<PreferredPeriod>('Sem preferência');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const composedMessage = useMemo(() => {
    const cleanName = name.trim();
    const lines = [
      cleanName
        ? `Olá! Meu nome é ${cleanName}. Vim pelo site e gostaria de agendar uma consulta.`
        : 'Olá! Vim pelo site e gostaria de agendar uma consulta.',
      `Assunto: ${treatment}.`,
      `Período de preferência: ${period}.`,
    ];
    if (notes.trim()) {
      lines.push(`Observação: ${notes.trim()}`);
    }
    return lines.join(' ');
  }, [name, treatment, period, notes]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim()) {
      setError('Informe seu nome para preparar a mensagem.');
      return;
    }
    setError('');
    setSubmitted(true);

    const url = getWhatsAppUrl(composedMessage);
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-sm border border-[#E4DED3] bg-[#F6F2EB]/70 p-6 sm:p-8"
      aria-labelledby="form-agendamento-titulo"
    >
      <p className="text-xs font-medium text-[#B08A42]">Pré-agendamento rápido</p>
      <h3
        id="form-agendamento-titulo"
        className="mt-1.5 font-display text-2xl font-semibold text-[#242B2A]"
      >
        Monte sua mensagem para o WhatsApp
      </h3>
      <p className="mt-1.5 text-sm leading-relaxed text-[#55615F]">
        Preencha em poucos segundos e abriremos o WhatsApp com os dados prontos
        para envio.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label
            htmlFor="booking-name"
            className="block text-sm font-medium text-[#242B2A]"
          >
            Seu nome <span className="text-[#B08A42]">*</span>
          </label>
          <input
            id="booking-name"
            type="text"
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              if (error) setError('');
              if (submitted) setSubmitted(false);
            }}
            placeholder="Ex.: Maria Silva"
            autoComplete="name"
            className="mt-1.5 min-h-[46px] w-full rounded-sm border border-[#D7CFC1] bg-white px-3.5 text-sm text-[#242B2A] placeholder:text-[#86918F] transition-colors focus:border-[#2A6B66] focus:outline-none"
          />
          {error ? (
            <p role="alert" className="mt-1.5 text-xs font-medium text-[#9B3B2E]">
              {error}
            </p>
          ) : null}
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="booking-treatment"
            className="block text-sm font-medium text-[#242B2A]"
          >
            Qual atendimento você procura?
          </label>
          <select
            id="booking-treatment"
            value={treatment}
            onChange={(event) => {
              setTreatment(event.target.value);
              if (submitted) setSubmitted(false);
            }}
            className="mt-1.5 min-h-[46px] w-full rounded-sm border border-[#D7CFC1] bg-white px-3.5 text-sm text-[#242B2A] transition-colors focus:border-[#2A6B66] focus:outline-none"
          >
            <option value="Avaliação geral">Avaliação geral</option>
            <option value="Consulta infantil">Consulta infantil</option>
            {TREATMENTS.map((item) => (
              <option key={item.id} value={item.title}>
                {item.title}
              </option>
            ))}
            <option value="Outro assunto">Outro assunto</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <span className="block text-sm font-medium text-[#242B2A]">
            Período preferido
          </span>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {PERIODS.map((option) => {
              const isSelected = period === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => {
                    setPeriod(option);
                    if (submitted) setSubmitted(false);
                  }}
                  aria-pressed={isSelected}
                  className={`min-h-[44px] rounded-sm border px-2 text-xs font-medium transition-colors sm:text-sm ${
                    isSelected
                      ? 'border-[#2A6B66] bg-[#2A6B66] text-white'
                      : 'border-[#D7CFC1] bg-white text-[#242B2A] hover:border-[#2A6B66]'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="booking-notes"
            className="block text-sm font-medium text-[#242B2A]"
          >
            Observação opcional
          </label>
          <textarea
            id="booking-notes"
            rows={2}
            value={notes}
            onChange={(event) => {
              setNotes(event.target.value);
              if (submitted) setSubmitted(false);
            }}
            placeholder="Ex.: tenho receio de dentista, gostaria de ir com meu filho..."
            className="mt-1.5 w-full rounded-sm border border-[#D7CFC1] bg-white px-3.5 py-2.5 text-sm text-[#242B2A] placeholder:text-[#86918F] transition-colors focus:border-[#2A6B66] focus:outline-none"
          />
        </div>
      </div>

      {/* Live preview of message */}
      <div className="mt-5 rounded-sm border border-[#DCE5E2] bg-white p-3.5">
        <p className="text-[11px] font-medium text-[#2A6B66]">
          Prévia da mensagem
        </p>
        <p className="mt-1 text-xs leading-relaxed text-[#55615F]">
          {composedMessage}
        </p>
      </div>

      <button
        type="submit"
        className="mt-5 flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-[#2A6B66] px-6 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#205450]"
      >
        <WhatsAppIcon className="h-5 w-5 shrink-0" />
        <span>Continuar no WhatsApp</span>
      </button>

      {submitted ? (
        <p
          role="status"
          className="mt-3 flex items-center justify-center gap-1.5 text-xs font-medium text-[#2A6B66]"
        >
          <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>
            Mensagem pronta! Caso não tenha aberto,{' '}
            <a
              href={getWhatsAppUrl(composedMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              clique aqui para abrir o WhatsApp
            </a>
            .
          </span>
        </p>
      ) : null}
    </form>
  );
}
