export interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  alt: string;
  caption: string;
  isIllustrative: boolean;
}

export interface EditableClinicData {
  name: string;
  shortName: string;
  doctorName: string;
  doctorRole: string;
  cro: string;
  doctorBioNote: string;
  street: string;
  neighborhood: string;
  cityState: string;
  cep: string;
  phoneDisplay: string;
  whatsappNumber: string;
  instagramHandle: string;
  openingHours: string;
  insuranceInfo: string;
  parkingInfo: string;
  paymentInfo: string;
  doctorPhotoUrl: string;
  receptionPhotoUrl: string;
  receptionIsCustom: boolean;
  consultationPhotoUrl: string;
  consultationIsCustom: boolean;
  gallery: GalleryPhoto[];
}

export const STATIC_CLINIC = {
  whatsappDefaultMessage:
    'Olá! Vim pelo site e gostaria de agendar uma consulta.',
  googleRating: '5,0',
  googleReviewCount: 37,
  images: {
    reception: '/src/assets/images/clinic_hero_reception_1798475658782.jpg',
    consultation: '/src/assets/images/clinic_consultation_room_1798475658902.jpg',
    detail: '/src/assets/images/clinic_calm_detail_1798475659935.jpg',
  },
} as const;

export const DEFAULT_CLINIC_DATA: EditableClinicData = {
  name: 'Essenciale Odontologia',
  shortName: 'Essenciale',
  doctorName: 'Dra. Patrícia Souza',
  doctorRole: 'Cirurgiã-dentista',
  cro: 'CRO-RN: [PREENCHER]',
  doctorBioNote:
    'Espaço reservado para adicionar formação, áreas de atuação ou outras informações confirmadas pela profissional.',
  street: 'Alameda dos Bouganvilles, 641 A',
  neighborhood: 'Neópolis',
  cityState: 'Natal - RN',
  cep: 'CEP 59080-150',
  phoneDisplay: '(84) 99441-1375',
  whatsappNumber: '5584994411375',
  instagramHandle: '@odonto.essenciale',
  openingHours: '[PREENCHER]',
  insuranceInfo: '[PREENCHER]',
  parkingInfo: '[PREENCHER]',
  paymentInfo: '[PREENCHER]',
  doctorPhotoUrl: '',
  receptionPhotoUrl: STATIC_CLINIC.images.reception,
  receptionIsCustom: false,
  consultationPhotoUrl: STATIC_CLINIC.images.consultation,
  consultationIsCustom: false,
  gallery: [
    {
      id: 'gal-recepcao',
      src: STATIC_CLINIC.images.reception,
      title: 'Recepção acolhedora',
      alt: 'Recepção clara com poltrona verde-água, madeira natural e paredes bege',
      caption: 'Imagem ilustrativa · Espaço reservado para foto real da recepção.',
      isIllustrative: true,
    },
    {
      id: 'gal-consultorio',
      src: STATIC_CLINIC.images.consultation,
      title: 'Consultório iluminado',
      alt: 'Consultório odontológico organizado com janela ampla e tons claros',
      caption: 'Imagem ilustrativa · Espaço reservado para foto real do consultório.',
      isIllustrative: true,
    },
    {
      id: 'gal-detalhe',
      src: STATIC_CLINIC.images.detail,
      title: 'Detalhes de bem-estar',
      alt: 'Detalhe sereno com vaso de cerâmica, ramo de eucalipto e toalha em linho bege',
      caption: 'Imagem ilustrativa · Ambiente pensado para transmitir calma desde a chegada.',
      isIllustrative: true,
    },
  ],
};

// Backwards-compatible alias for static helpers that only need defaults
export const CLINIC = {
  ...DEFAULT_CLINIC_DATA,
  ...STATIC_CLINIC,
  fullAddress: `${DEFAULT_CLINIC_DATA.street}, ${DEFAULT_CLINIC_DATA.neighborhood}, ${DEFAULT_CLINIC_DATA.cityState}, ${DEFAULT_CLINIC_DATA.cep}`,
  instagramUrl: 'https://www.instagram.com/odonto.essenciale',
  mapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Alameda+dos+Bouganvilles,+641+A,+Ne%C3%B3polis,+Natal+-+RN,+59080-150',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Alameda+dos+Bouganvilles,+641+A,+Ne%C3%B3polis,+Natal+-+RN,+59080-150&t=&z=16&ie=UTF8&iwloc=&output=embed',
};

export function sanitizeWhatsAppDigits(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (!digits) return DEFAULT_CLINIC_DATA.whatsappNumber;
  return digits.startsWith('55') ? digits : `55${digits}`;
}

export function buildInstagramUrl(handle: string): string {
  const cleaned = handle.trim().replace(/^@/, '');
  if (!cleaned) return 'https://www.instagram.com/odonto.essenciale';
  if (cleaned.startsWith('http://') || cleaned.startsWith('https://')) {
    return cleaned;
  }
  return `https://www.instagram.com/${encodeURIComponent(cleaned)}`;
}

export function buildFullAddress(data: Pick<EditableClinicData, 'street' | 'neighborhood' | 'cityState' | 'cep'>): string {
  return `${data.street}, ${data.neighborhood}, ${data.cityState}, ${data.cep}`;
}

export function buildMapsDirectionsUrl(data: Pick<EditableClinicData, 'street' | 'neighborhood' | 'cityState' | 'cep'>): string {
  const destination = encodeURIComponent(buildFullAddress(data));
  return `https://www.google.com/maps/dir/?api=1&destination=${destination}`;
}

export function buildMapsEmbedUrl(data: Pick<EditableClinicData, 'street' | 'neighborhood' | 'cityState' | 'cep'>): string {
  const query = encodeURIComponent(buildFullAddress(data));
  return `https://maps.google.com/maps?q=${query}&t=&z=16&ie=UTF8&iwloc=&output=embed`;
}

export function buildWhatsAppUrl(
  customMessage?: string,
  whatsappNumber: string = DEFAULT_CLINIC_DATA.whatsappNumber
): string {
  const message = customMessage ?? STATIC_CLINIC.whatsappDefaultMessage;
  const digits = sanitizeWhatsAppDigits(whatsappNumber);
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export interface TreatmentItem {
  id: string;
  title: string;
  description: string;
  icon: 'sun' | 'shield' | 'layers' | 'smile' | 'gem' | 'feather';
  whatsappMessage: string;
}

export const TREATMENTS: TreatmentItem[] = [
  {
    id: 'clareamento',
    title: 'Clareamento dental',
    description:
      'Técnica realizada com acompanhamento profissional para suavizar manchas e valorizar a cor natural dos seus dentes com segurança.',
    icon: 'sun',
    whatsappMessage:
      'Olá! Vim pelo site e gostaria de informações sobre clareamento dental.',
  },
  {
    id: 'restauracoes',
    title: 'Restaurações estéticas',
    description:
      'Cuidado para recuperar dentes com cáries, desgastes ou pequenas fraturas usando materiais que acompanham o tom do seu sorriso.',
    icon: 'shield',
    whatsappMessage:
      'Olá! Vim pelo site e gostaria de informações sobre restaurações estéticas.',
  },
  {
    id: 'implantes',
    title: 'Implantes dentários',
    description:
      'Alternativa para repor dentes ausentes, ajudando a devolver conforto na mastigação e firmeza para o dia a dia após avaliação clínica.',
    icon: 'layers',
    whatsappMessage:
      'Olá! Vim pelo site e gostaria de informações sobre implantes dentários.',
  },
  {
    id: 'proteses',
    title: 'Próteses',
    description:
      'Soluções planejadas caso a caso para reabilitar um ou mais dentes, respeitando a função mastigatória e o bem-estar de cada paciente.',
    icon: 'smile',
    whatsappMessage:
      'Olá! Vim pelo site e gostaria de informações sobre próteses dentárias.',
  },
  {
    id: 'facetas',
    title: 'Facetas',
    description:
      'Lâminas estéticas indicadas após análise cuidadosa para harmonizar formato, proporção e cor dos dentes de forma natural.',
    icon: 'gem',
    whatsappMessage:
      'Olá! Vim pelo site e gostaria de informações sobre facetas dentárias.',
  },
  {
    id: 'harmonizacao',
    title: 'Harmonização facial',
    description:
      'Procedimentos voltados ao equilíbrio estético e funcional da face, sempre conduzidos com planejamento individual e conversa transparente.',
    icon: 'feather',
    whatsappMessage:
      'Olá! Vim pelo site e gostaria de informações sobre harmonização facial.',
  },
];

export interface FirstVisitStep {
  number: string;
  title: string;
  description: string;
  note: string;
}

export const FIRST_VISIT_STEPS: FirstVisitStep[] = [
  {
    number: '01',
    title: 'Recepção tranquila e escuta',
    description:
      'Você é recebido com calma e conversa antes de ir à cadeira. Conte o que sente, suas dúvidas e se existe algum receio.',
    note: 'Sem pressa',
  },
  {
    number: '02',
    title: 'Avaliação cuidadosa',
    description:
      'Observamos sua saúde bucal com delicadeza e combinamos pausas sempre que você quiser, respeitando seu ritmo em cada momento.',
    note: 'No seu tempo',
  },
  {
    number: '03',
    title: 'Explicação em linguagem simples',
    description:
      'Mostramos o que foi observado e esclarecemos cada opção de tratamento de forma transparente, sem termos difíceis.',
    note: 'Clareza total',
  },
  {
    number: '04',
    title: 'Próximos passos combinados juntos',
    description:
      'Você sai com todas as orientações necessárias para decidir com tranquilidade quando e como deseja seguir com o cuidado.',
    note: 'Sem pressão',
  },
];

export interface DifferentialItem {
  number: string;
  title: string;
  description: string;
}

export const DIFFERENTIALS: DifferentialItem[] = [
  {
    number: '01',
    title: 'Paciência com quem tem receio de dentista',
    description:
      'Atendimento sem pressa, escuta atenta e respeito ao seu ritmo. Cada etapa é combinada com você antes de começar.',
  },
  {
    number: '02',
    title: 'Explicações claras sobre cada tratamento',
    description:
      'Você entende o diagnóstico, as opções disponíveis e o passo a passo em linguagem simples, sem termos complicados.',
  },
  {
    number: '03',
    title: 'Ambiente acolhedor e organizado',
    description:
      'Um espaço calmo, limpo e bem preparado em Neópolis, pensado para transmitir tranquilidade desde a recepção.',
  },
  {
    number: '04',
    title: 'Cuidado para toda a família',
    description:
      'Atendimento para adultos e crianças, com acompanhamento contínuo da saúde bucal ao longo dos anos.',
  },
];

export interface ReviewItem {
  id: string;
  quote: string;
  source: string;
}

export const GOOGLE_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    quote: 'Localização muito boa perto do shopping Natal.',
    source: 'Avaliação no Google',
  },
  {
    id: 'rev-2',
    quote: 'Parabéns a todos que fazem parte desta equipe.',
    source: 'Avaliação no Google',
  },
  {
    id: 'rev-3',
    quote: 'Desde a recepção até o atendimento odontológico, tudo foi impecável.',
    source: 'Avaliação no Google',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'medo',
    question: 'Tenho medo ou receio de ir ao dentista. Como vocês lidam com isso?',
    answer:
      'Você será recebido com paciência e sem julgamentos. Conversamos antes de iniciar qualquer avaliação, explicamos o que vai acontecer em cada momento e combinamos pausas sempre que você sentir necessidade.',
  },
  {
    id: 'infantil',
    question: 'A clínica atende crianças?',
    answer:
      'Sim. A Essenciale Odontologia oferece atendimento para toda a família, incluindo crianças, com uma abordagem tranquila para acompanhar a saúde bucal em cada fase do crescimento.',
  },
  {
    id: 'agendar',
    question: 'Como faço para agendar minha consulta?',
    answer:
      'Você pode preencher o formulário rápido de pré-agendamento logo abaixo ou enviar uma mensagem direta no WhatsApp. Nossa equipe verifica os horários disponíveis e orienta você para a visita.',
  },
  {
    id: 'localizacao',
    question: 'Onde fica a clínica e qual é o horário de funcionamento?',
    answer:
      'Estamos na Alameda dos Bouganvilles, 641 A, Neópolis, Natal - RN (CEP 59080-150), com fácil acesso próximo ao shopping Natal. Consulte o horário atualizado na seção de contato ou confirme diretamente pelo WhatsApp.',
  },
];

export const NAV_LINKS = [
  { label: 'Sobre', href: '#sobre' },
  { label: 'Tratamentos', href: '#tratamentos' },
  { label: 'Galeria', href: '#galeria' },
  { label: 'Avaliações', href: '#avaliacoes' },
  { label: 'Contato', href: '#contato' },
] as const;

export function isPlaceholderValue(value: string): boolean {
  const trimmed = value.trim();
  return !trimmed || trimmed.includes('[PREENCHER]');
}
