import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  buildFullAddress,
  buildInstagramUrl,
  buildMapsDirectionsUrl,
  buildMapsEmbedUrl,
  buildWhatsAppUrl,
  DEFAULT_CLINIC_DATA,
  STATIC_CLINIC,
  type EditableClinicData,
  type GalleryPhoto,
} from '../data/clinic';

const STORAGE_KEY = 'essenciale_clinic_data_v1';

interface ClinicContextValue {
  data: EditableClinicData;
  fullAddress: string;
  instagramUrl: string;
  mapsDirectionsUrl: string;
  mapsEmbedUrl: string;
  googleRating: string;
  googleReviewCount: number;
  hasCustomChanges: boolean;
  isEditorOpen: boolean;
  openEditor: () => void;
  closeEditor: () => void;
  updateField: <K extends keyof EditableClinicData>(
    key: K,
    value: EditableClinicData[K]
  ) => void;
  updateGalleryPhoto: (id: string, updates: Partial<GalleryPhoto>) => void;
  addGalleryPhoto: (photo: Omit<GalleryPhoto, 'id'>) => void;
  removeGalleryPhoto: (id: string) => void;
  resetDefaults: () => void;
  getWhatsAppUrl: (customMessage?: string) => string;
  exportJson: () => string;
  importJson: (raw: string) => { ok: boolean; message: string };
}

const ClinicContext = createContext<ClinicContextValue | null>(null);

function loadStoredData(): EditableClinicData {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_CLINIC_DATA;
    const parsed = JSON.parse(raw) as Partial<EditableClinicData>;
    return {
      ...DEFAULT_CLINIC_DATA,
      ...parsed,
      gallery: Array.isArray(parsed.gallery)
        ? parsed.gallery
        : DEFAULT_CLINIC_DATA.gallery,
    };
  } catch {
    return DEFAULT_CLINIC_DATA;
  }
}

export function ClinicProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<EditableClinicData>(() => {
    if (typeof window === 'undefined') return DEFAULT_CLINIC_DATA;
    return loadStoredData();
  });
  const [isEditorOpen, setIsEditorOpen] = useState(false);

  // Open editor automatically if user navigates to #editar
  useEffect(() => {
    const checkHash = () => {
      if (window.location.hash === '#editar') {
        setIsEditorOpen(true);
      }
    };
    checkHash();
    window.addEventListener('hashchange', checkHash);
    return () => window.removeEventListener('hashchange', checkHash);
  }, []);

  const persist = useCallback((next: EditableClinicData) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return true;
    } catch {
      return false;
    }
  }, []);

  const updateField = useCallback(
    <K extends keyof EditableClinicData>(
      key: K,
      value: EditableClinicData[K]
    ) => {
      setData((prev) => {
        const next = { ...prev, [key]: value };
        persist(next);
        return next;
      });
    },
    [persist]
  );

  const updateGalleryPhoto = useCallback(
    (id: string, updates: Partial<GalleryPhoto>) => {
      setData((prev) => {
        const next: EditableClinicData = {
          ...prev,
          gallery: prev.gallery.map((photo) =>
            photo.id === id ? { ...photo, ...updates } : photo
          ),
        };
        persist(next);
        return next;
      });
    },
    [persist]
  );

  const addGalleryPhoto = useCallback(
    (photo: Omit<GalleryPhoto, 'id'>) => {
      setData((prev) => {
        const next: EditableClinicData = {
          ...prev,
          gallery: [
            ...prev.gallery,
            {
              ...photo,
              id: `gal-${Date.now()}`,
            },
          ],
        };
        persist(next);
        return next;
      });
    },
    [persist]
  );

  const removeGalleryPhoto = useCallback(
    (id: string) => {
      setData((prev) => {
        const next: EditableClinicData = {
          ...prev,
          gallery: prev.gallery.filter((photo) => photo.id !== id),
        };
        persist(next);
        return next;
      });
    },
    [persist]
  );

  const resetDefaults = useCallback(() => {
    setData(DEFAULT_CLINIC_DATA);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
  }, []);

  const exportJson = useCallback(() => {
    return JSON.stringify(data, null, 2);
  }, [data]);

  const importJson = useCallback(
    (raw: string) => {
      try {
        const parsed = JSON.parse(raw) as Partial<EditableClinicData>;
        if (!parsed || typeof parsed !== 'object') {
          return { ok: false, message: 'Formato inválido.' };
        }
        const merged: EditableClinicData = {
          ...DEFAULT_CLINIC_DATA,
          ...parsed,
          gallery: Array.isArray(parsed.gallery)
            ? parsed.gallery
            : DEFAULT_CLINIC_DATA.gallery,
        };
        const saved = persist(merged);
        setData(merged);
        return {
          ok: true,
          message: saved
            ? 'Dados importados e salvos neste navegador.'
            : 'Dados importados, mas o limite de armazenamento local foi atingido.',
        };
      } catch {
        return { ok: false, message: 'Não foi possível ler o JSON informado.' };
      }
    },
    [persist]
  );

  const openEditor = useCallback(() => setIsEditorOpen(true), []);
  const closeEditor = useCallback(() => {
    setIsEditorOpen(false);
    if (window.location.hash === '#editar') {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }, []);

  const value = useMemo<ClinicContextValue>(() => {
    const fullAddress = buildFullAddress(data);
    const hasCustomChanges =
      JSON.stringify(data) !== JSON.stringify(DEFAULT_CLINIC_DATA);

    return {
      data,
      fullAddress,
      instagramUrl: buildInstagramUrl(data.instagramHandle),
      mapsDirectionsUrl: buildMapsDirectionsUrl(data),
      mapsEmbedUrl: buildMapsEmbedUrl(data),
      googleRating: STATIC_CLINIC.googleRating,
      googleReviewCount: STATIC_CLINIC.googleReviewCount,
      hasCustomChanges,
      isEditorOpen,
      openEditor,
      closeEditor,
      updateField,
      updateGalleryPhoto,
      addGalleryPhoto,
      removeGalleryPhoto,
      resetDefaults,
      getWhatsAppUrl: (customMessage?: string) =>
        buildWhatsAppUrl(customMessage, data.whatsappNumber),
      exportJson,
      importJson,
    };
  }, [
    data,
    isEditorOpen,
    openEditor,
    closeEditor,
    updateField,
    updateGalleryPhoto,
    addGalleryPhoto,
    removeGalleryPhoto,
    resetDefaults,
    exportJson,
    importJson,
  ]);

  return (
    <ClinicContext.Provider value={value}>{children}</ClinicContext.Provider>
  );
}

export function useClinic(): ClinicContextValue {
  const ctx = useContext(ClinicContext);
  if (!ctx) {
    throw new Error('useClinic deve ser usado dentro de ClinicProvider');
  }
  return ctx;
}
