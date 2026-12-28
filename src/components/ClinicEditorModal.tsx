import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import {
  Check,
  Copy,
  Download,
  ImagePlus,
  RotateCcw,
  Trash2,
  X,
} from 'lucide-react';
import { useClinic } from '../context/ClinicContext';
import { STATIC_CLINIC } from '../data/clinic';
import { compressImageFile } from '../utils/imageResize';

type EditorTab = 'geral' | 'pratica' | 'fotos';

export function ClinicEditorModal() {
  const {
    data,
    isEditorOpen,
    closeEditor,
    updateField,
    updateGalleryPhoto,
    addGalleryPhoto,
    removeGalleryPhoto,
    resetDefaults,
    exportJson,
  } = useClinic();

  const [tab, setTab] = useState<EditorTab>('geral');
  const [statusMessage, setStatusMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);
  const [copied, setCopied] = useState(false);
  const [newPhotoTitle, setNewPhotoTitle] = useState('');
  const [newPhotoCaption, setNewPhotoCaption] = useState('');
  const newPhotoInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isEditorOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeEditor();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isEditorOpen, closeEditor]);

  if (!isEditorOpen) return null;

  const flashStatus = (msg: string) => {
    setErrorMessage('');
    setStatusMessage(msg);
    window.setTimeout(() => setStatusMessage(''), 3200);
  };

  const handleSinglePhotoUpload = async (
    event: ChangeEvent<HTMLInputElement>,
    target: 'doctor' | 'reception' | 'consultation'
  ) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    try {
      const compressed = await compressImageFile(file);
      if (target === 'doctor') {
        updateField('doctorPhotoUrl', compressed);
        flashStatus('Foto da doutora atualizada neste navegador.');
      } else if (target === 'reception') {
        updateField('receptionPhotoUrl', compressed);
        updateField('receptionIsCustom', true);
        flashStatus('Foto da recepção atualizada neste navegador.');
      } else {
        updateField('consultationPhotoUrl', compressed);
        updateField('consultationIsCustom', true);
        flashStatus('Foto do consultório atualizada neste navegador.');
      }
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Erro ao processar a foto.'
      );
    }
  };

  const handleAddGalleryFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    try {
      const compressed = await compressImageFile(file);
      const title = newPhotoTitle.trim() || 'Ambiente da clínica';
      const caption = newPhotoCaption.trim() || 'Foto real da Essenciale Odontologia.';
      addGalleryPhoto({
        src: compressed,
        title,
        alt: `${title} — Essenciale Odontologia`,
        caption,
        isIllustrative: false,
      });
      setNewPhotoTitle('');
      setNewPhotoCaption('');
      flashStatus('Nova foto adicionada à galeria.');
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Erro ao adicionar foto à galeria.'
      );
    }
  };

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(exportJson());
      setCopied(true);
      flashStatus('Configuração copiada em formato JSON.');
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setErrorMessage('Não foi possível copiar automaticamente. Use o botão Baixar JSON.');
    }
  };

  const handleDownloadJson = () => {
    const blob = new Blob([exportJson()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'essenciale-odontologia-dados.json';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    flashStatus('Arquivo JSON baixado com os dados atuais.');
  };

  const handleResetConfirm = () => {
    resetDefaults();
    setConfirmReset(false);
    flashStatus('Dados restaurados para o padrão inicial.');
  };

  const inputClass =
    'mt-1.5 min-h-[44px] w-full rounded-sm border border-[#D7CFC1] bg-white px-3 text-sm text-[#242B2A] placeholder:text-[#86918F] focus:border-[#2A6B66] focus:outline-none';
  const labelClass = 'block text-xs font-medium text-[#242B2A]';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="editor-titulo"
      className="fixed inset-0 z-[80] flex justify-end bg-[#181E1D]/60 backdrop-blur-[2px]"
      onClick={closeEditor}
    >
      <div
        className="flex h-full w-full max-w-xl flex-col bg-[#FDFCFA] shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E4DED3] px-5 py-4 sm:px-6">
          <div>
            <p className="text-xs font-medium text-[#B08A42]">
              Painel da clínica
            </p>
            <h2
              id="editor-titulo"
              className="mt-0.5 font-display text-2xl font-semibold text-[#242B2A]"
            >
              Editar dados e fotos
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[#55615F]">
              As alterações aparecem na hora e ficam salvas neste navegador. Use
              &ldquo;Baixar JSON&rdquo; para guardar uma cópia.
            </p>
          </div>
          <button
            type="button"
            onClick={closeEditor}
            aria-label="Fechar painel de edição"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[#242B2A] transition-colors hover:bg-[#F6F2EB]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="border-b border-[#E4DED3] bg-[#F6F2EB]/60 px-5 sm:px-6">
          <div className="flex gap-1 py-2" role="tablist" aria-label="Categorias de edição">
            {(
              [
                { id: 'geral', label: 'Dados gerais' },
                { id: 'pratica', label: 'Atendimento e prática' },
                { id: 'fotos', label: 'Fotos e galeria' },
              ] as const
            ).map((item) => {
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(item.id)}
                  className={`min-h-[40px] flex-1 rounded-sm px-2.5 text-xs font-medium transition-colors whitespace-nowrap sm:text-sm ${
                    active
                      ? 'bg-white text-[#242B2A] shadow-xs'
                      : 'text-[#55615F] hover:text-[#242B2A]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Status feedback */}
        {statusMessage || errorMessage ? (
          <div className="border-b border-[#E4DED3] px-5 py-2.5 sm:px-6">
            {statusMessage ? (
              <p
                role="status"
                className="flex items-center gap-1.5 text-xs font-medium text-[#2A6B66]"
              >
                <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{statusMessage}</span>
              </p>
            ) : null}
            {errorMessage ? (
              <p role="alert" className="text-xs font-medium text-[#9B3B2E]">
                {errorMessage}
              </p>
            ) : null}
          </div>
        ) : null}

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
          {tab === 'geral' ? (
            <div className="space-y-4">
              <div>
                <label htmlFor="ed-cro" className={labelClass}>
                  CRO da responsável
                </label>
                <input
                  id="ed-cro"
                  type="text"
                  value={data.cro}
                  onChange={(event) => updateField('cro', event.target.value)}
                  placeholder="Ex.: CRO-RN: 1234"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="ed-hours" className={labelClass}>
                  Horário de funcionamento
                </label>
                <input
                  id="ed-hours"
                  type="text"
                  value={data.openingHours}
                  onChange={(event) =>
                    updateField('openingHours', event.target.value)
                  }
                  placeholder="Ex.: Segunda a sexta, das 8h às 18h"
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="ed-phone" className={labelClass}>
                    Telefone exibido
                  </label>
                  <input
                    id="ed-phone"
                    type="text"
                    value={data.phoneDisplay}
                    onChange={(event) =>
                      updateField('phoneDisplay', event.target.value)
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="ed-wa" className={labelClass}>
                    Número WhatsApp (só dígitos)
                  </label>
                  <input
                    id="ed-wa"
                    type="text"
                    value={data.whatsappNumber}
                    onChange={(event) =>
                      updateField('whatsappNumber', event.target.value)
                    }
                    placeholder="5584994411375"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="ed-ig" className={labelClass}>
                  Instagram
                </label>
                <input
                  id="ed-ig"
                  type="text"
                  value={data.instagramHandle}
                  onChange={(event) =>
                    updateField('instagramHandle', event.target.value)
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="ed-street" className={labelClass}>
                  Rua e número
                </label>
                <input
                  id="ed-street"
                  type="text"
                  value={data.street}
                  onChange={(event) => updateField('street', event.target.value)}
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label htmlFor="ed-nb" className={labelClass}>
                    Bairro
                  </label>
                  <input
                    id="ed-nb"
                    type="text"
                    value={data.neighborhood}
                    onChange={(event) =>
                      updateField('neighborhood', event.target.value)
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="ed-city" className={labelClass}>
                    Cidade - UF
                  </label>
                  <input
                    id="ed-city"
                    type="text"
                    value={data.cityState}
                    onChange={(event) =>
                      updateField('cityState', event.target.value)
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="ed-cep" className={labelClass}>
                    CEP
                  </label>
                  <input
                    id="ed-cep"
                    type="text"
                    value={data.cep}
                    onChange={(event) => updateField('cep', event.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="ed-bio" className={labelClass}>
                  Nota sobre a {data.doctorName}
                </label>
                <textarea
                  id="ed-bio"
                  rows={3}
                  value={data.doctorBioNote}
                  onChange={(event) =>
                    updateField('doctorBioNote', event.target.value)
                  }
                  className="mt-1.5 w-full rounded-sm border border-[#D7CFC1] bg-white px-3 py-2 text-sm text-[#242B2A] focus:border-[#2A6B66] focus:outline-none"
                />
              </div>
            </div>
          ) : null}

          {tab === 'pratica' ? (
            <div className="space-y-5">
              <p className="text-xs leading-relaxed text-[#55615F]">
                Essas informações aparecem na seção &ldquo;Informações práticas
                para sua visita&rdquo;. Deixe com{' '}
                <code className="text-[#242B2A]">[PREENCHER]</code> enquanto não
                estiverem confirmadas.
              </p>

              <div>
                <label htmlFor="ed-insurance" className={labelClass}>
                  Convênios
                </label>
                <textarea
                  id="ed-insurance"
                  rows={3}
                  value={data.insuranceInfo}
                  onChange={(event) =>
                    updateField('insuranceInfo', event.target.value)
                  }
                  placeholder="Ex.: Atendimento particular e reembolso assistido..."
                  className="mt-1.5 w-full rounded-sm border border-[#D7CFC1] bg-white px-3 py-2 text-sm text-[#242B2A] placeholder:text-[#86918F] focus:border-[#2A6B66] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="ed-parking" className={labelClass}>
                  Estacionamento e acesso
                </label>
                <textarea
                  id="ed-parking"
                  rows={3}
                  value={data.parkingInfo}
                  onChange={(event) =>
                    updateField('parkingInfo', event.target.value)
                  }
                  placeholder="Ex.: Estacionamento em frente ou vagas próximas..."
                  className="mt-1.5 w-full rounded-sm border border-[#D7CFC1] bg-white px-3 py-2 text-sm text-[#242B2A] placeholder:text-[#86918F] focus:border-[#2A6B66] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="ed-payment" className={labelClass}>
                  Formas de pagamento
                </label>
                <textarea
                  id="ed-payment"
                  rows={3}
                  value={data.paymentInfo}
                  onChange={(event) =>
                    updateField('paymentInfo', event.target.value)
                  }
                  placeholder="Ex.: Pix, cartão de débito e crédito..."
                  className="mt-1.5 w-full rounded-sm border border-[#D7CFC1] bg-white px-3 py-2 text-sm text-[#242B2A] placeholder:text-[#86918F] focus:border-[#2A6B66] focus:outline-none"
                />
              </div>
            </div>
          ) : null}

          {tab === 'fotos' ? (
            <div className="space-y-6">
              {/* Primary fixed slots */}
              <div className="space-y-4">
                <p className="text-xs font-medium text-[#B08A42]">
                  Fotos principais da página
                </p>

                {/* Doctor portrait */}
                <div className="flex items-center justify-between gap-4 rounded-sm border border-[#E4DED3] bg-white p-3.5">
                  <div className="flex min-w-0 items-center gap-3">
                    {data.doctorPhotoUrl ? (
                      <img
                        src={data.doctorPhotoUrl}
                        alt={data.doctorName}
                        className="h-14 w-14 shrink-0 rounded-sm object-cover"
                      />
                    ) : (
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-sm bg-[#F6F2EB] font-display text-xl font-medium text-[#2A6B66]">
                        PS
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-[#242B2A]">
                        Foto da {data.doctorName}
                      </p>
                      <p className="text-xs text-[#55615F]">
                        {data.doctorPhotoUrl
                          ? 'Foto personalizada ativa'
                          : 'Espaço reservado'}
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <label className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-sm border border-[#2A6B66] px-3 text-xs font-medium text-[#2A6B66] transition-colors hover:bg-[#EAF2F0]">
                      <ImagePlus className="h-4 w-4" aria-hidden="true" />
                      <span>Trocar</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="sr-only"
                        onChange={(e) => handleSinglePhotoUpload(e, 'doctor')}
                      />
                    </label>
                    {data.doctorPhotoUrl ? (
                      <button
                        type="button"
                        onClick={() => updateField('doctorPhotoUrl', '')}
                        aria-label="Remover foto da doutora"
                        className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-sm border border-[#E4DED3] text-[#55615F] hover:text-[#9B3B2E]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    ) : null}
                  </div>
                </div>

                {/* Reception */}
                <div className="flex items-center justify-between gap-4 rounded-sm border border-[#E4DED3] bg-white p-3.5">
                  <div className="flex min-w-0 items-center gap-3">
                    <img
                      src={data.receptionPhotoUrl}
                      alt="Recepção"
                      className="h-14 w-14 shrink-0 rounded-sm object-cover"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-[#242B2A]">
                        Foto da recepção (Início)
                      </p>
                      <p className="text-xs text-[#55615F]">
                        {data.receptionIsCustom
                          ? 'Foto real enviada'
                          : 'Imagem ilustrativa'}
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <label className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-sm border border-[#2A6B66] px-3 text-xs font-medium text-[#2A6B66] transition-colors hover:bg-[#EAF2F0]">
                      <ImagePlus className="h-4 w-4" aria-hidden="true" />
                      <span>Trocar</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="sr-only"
                        onChange={(e) => handleSinglePhotoUpload(e, 'reception')}
                      />
                    </label>
                    {data.receptionIsCustom ? (
                      <button
                        type="button"
                        onClick={() => {
                          updateField(
                            'receptionPhotoUrl',
                            STATIC_CLINIC.images.reception
                          );
                          updateField('receptionIsCustom', false);
                        }}
                        aria-label="Restaurar imagem padrão da recepção"
                        className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-sm border border-[#E4DED3] text-[#55615F] hover:text-[#242B2A]"
                      >
                        <RotateCcw className="h-4 w-4" />
                      </button>
                    ) : null}
                  </div>
                </div>

                {/* Consultation room */}
                <div className="flex items-center justify-between gap-4 rounded-sm border border-[#E4DED3] bg-white p-3.5">
                  <div className="flex min-w-0 items-center gap-3">
                    <img
                      src={data.consultationPhotoUrl}
                      alt="Consultório"
                      className="h-14 w-14 shrink-0 rounded-sm object-cover"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-[#242B2A]">
                        Foto do consultório (Sobre)
                      </p>
                      <p className="text-xs text-[#55615F]">
                        {data.consultationIsCustom
                          ? 'Foto real enviada'
                          : 'Imagem ilustrativa'}
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <label className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-sm border border-[#2A6B66] px-3 text-xs font-medium text-[#2A6B66] transition-colors hover:bg-[#EAF2F0]">
                      <ImagePlus className="h-4 w-4" aria-hidden="true" />
                      <span>Trocar</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="sr-only"
                        onChange={(e) =>
                          handleSinglePhotoUpload(e, 'consultation')
                        }
                      />
                    </label>
                    {data.consultationIsCustom ? (
                      <button
                        type="button"
                        onClick={() => {
                          updateField(
                            'consultationPhotoUrl',
                            STATIC_CLINIC.images.consultation
                          );
                          updateField('consultationIsCustom', false);
                        }}
                        aria-label="Restaurar imagem padrão do consultório"
                        className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-sm border border-[#E4DED3] text-[#55615F] hover:text-[#242B2A]"
                      >
                        <RotateCcw className="h-4 w-4" />
                      </button>
                    ) : null}
                  </div>
                </div>
              </div>

              {/* Gallery management */}
              <div className="space-y-4 border-t border-[#E4DED3] pt-5">
                <p className="text-xs font-medium text-[#B08A42]">
                  Galeria da clínica ({data.gallery.length} fotos)
                </p>

                <div className="space-y-3">
                  {data.gallery.map((photo) => (
                    <div
                      key={photo.id}
                      className="flex flex-col gap-3 rounded-sm border border-[#E4DED3] bg-white p-3.5 sm:flex-row sm:items-center"
                    >
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        className="h-20 w-full shrink-0 rounded-sm object-cover sm:h-16 sm:w-20"
                      />
                      <div className="flex-1 space-y-2">
                        <input
                          type="text"
                          value={photo.title}
                          aria-label="Título da foto"
                          onChange={(e) =>
                            updateGalleryPhoto(photo.id, {
                              title: e.target.value,
                            })
                          }
                          className="min-h-[36px] w-full rounded-sm border border-[#E4DED3] px-2.5 text-xs font-medium text-[#242B2A] focus:border-[#2A6B66] focus:outline-none"
                        />
                        <input
                          type="text"
                          value={photo.caption}
                          aria-label="Legenda da foto"
                          onChange={(e) =>
                            updateGalleryPhoto(photo.id, {
                              caption: e.target.value,
                            })
                          }
                          className="min-h-[34px] w-full rounded-sm border border-[#E4DED3] px-2.5 text-xs text-[#55615F] focus:border-[#2A6B66] focus:outline-none"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => removeGalleryPhoto(photo.id)}
                        aria-label={`Remover foto ${photo.title}`}
                        className="inline-flex h-10 w-10 shrink-0 items-center justify-center self-end rounded-sm border border-[#E4DED3] text-[#55615F] transition-colors hover:border-[#9B3B2E] hover:text-[#9B3B2E] sm:self-center"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>

                {/* Add new gallery photo */}
                <div className="rounded-sm border border-dashed border-[#C7B99D] bg-[#F6F2EB]/60 p-4">
                  <p className="text-xs font-medium text-[#242B2A]">
                    Adicionar nova foto à galeria
                  </p>
                  <div className="mt-2.5 space-y-2.5">
                    <input
                      type="text"
                      value={newPhotoTitle}
                      onChange={(e) => setNewPhotoTitle(e.target.value)}
                      placeholder="Título (ex.: Sala de espera)"
                      className="min-h-[40px] w-full rounded-sm border border-[#D7CFC1] bg-white px-3 text-xs text-[#242B2A] focus:border-[#2A6B66] focus:outline-none"
                    />
                    <input
                      type="text"
                      value={newPhotoCaption}
                      onChange={(e) => setNewPhotoCaption(e.target.value)}
                      placeholder="Legenda opcional"
                      className="min-h-[40px] w-full rounded-sm border border-[#D7CFC1] bg-white px-3 text-xs text-[#242B2A] focus:border-[#2A6B66] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => newPhotoInputRef.current?.click()}
                      className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-sm bg-[#2A6B66] px-4 text-xs font-medium text-white transition-colors hover:bg-[#205450]"
                    >
                      <ImagePlus className="h-4 w-4" aria-hidden="true" />
                      <span>Selecionar imagem do dispositivo</span>
                    </button>
                    <input
                      ref={newPhotoInputRef}
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={handleAddGalleryFile}
                    />
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </div>

        {/* Footer actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E4DED3] bg-[#F6F2EB]/70 px-5 py-4 sm:px-6">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyJson}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-sm border border-[#D7CFC1] bg-white px-3 text-xs font-medium text-[#242B2A] transition-colors hover:border-[#2A6B66]"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5 text-[#2A6B66]" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{copied ? 'Copiado' : 'Copiar JSON'}</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadJson}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-sm border border-[#D7CFC1] bg-white px-3 text-xs font-medium text-[#242B2A] transition-colors hover:border-[#2A6B66]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Baixar JSON</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            {confirmReset ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleResetConfirm}
                  className="inline-flex min-h-[40px] items-center rounded-sm bg-[#9B3B2E] px-3 text-xs font-medium text-white hover:bg-[#823025]"
                >
                  Confirmar
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="inline-flex min-h-[40px] items-center rounded-sm border border-[#D7CFC1] bg-white px-3 text-xs font-medium text-[#242B2A]"
                >
                  Cancelar
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-sm px-2.5 text-xs font-medium text-[#55615F] transition-colors hover:text-[#9B3B2E]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Restaurar padrão</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
