import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import type {
  MediaSlotCategory,
  StudioChannels,
  StudioState,
} from '../types/studio';

export type StudioManagerTab = 'enquiries' | 'media' | 'channels' | 'testimonials';
export type UploadSlotTarget = 'brandLogo' | MediaSlotCategory;

interface StudioContextValue {
  studio: StudioState;
  loading: boolean;
  refreshStudio: () => Promise<void>;
  saveChannels: (channels: StudioChannels) => Promise<{ ok: boolean; error?: string }>;
  uploadMedia: (params: {
    slot: UploadSlotTarget;
    dataUrl: string;
    fileName: string;
    caption?: string;
    tag?: string;
  }) => Promise<{ ok: boolean; error?: string }>;
  deleteMedia: (id: string) => Promise<{ ok: boolean; error?: string }>;
  addTestimonial: (params: {
    clientName: string;
    program: string;
    timeframe: string;
    outcome: string;
    quote: string;
  }) => Promise<{ ok: boolean; error?: string }>;
  deleteTestimonial: (id: string) => Promise<{ ok: boolean; error?: string }>;
  managerOpen: boolean;
  managerTab: StudioManagerTab;
  selectedUploadSlot: UploadSlotTarget;
  openStudioManager: (tab?: StudioManagerTab, slot?: UploadSlotTarget) => void;
  closeStudioManager: () => void;
  setManagerTab: (tab: StudioManagerTab) => void;
  setSelectedUploadSlot: (slot: UploadSlotTarget) => void;
}

const DEFAULT_STUDIO: StudioState = {
  channels: {
    email: null,
    phoneDisplay: null,
    whatsappNumber: null,
    instagram: null,
    facebook: null,
    youtube: null,
  },
  brandLogoUrl: null,
  mediaItems: [],
  testimonials: [],
};

const StudioContext = createContext<StudioContextValue | null>(null);

export function StudioProvider({ children }: { children: ReactNode }) {
  const [studio, setStudio] = useState<StudioState>(DEFAULT_STUDIO);
  const [loading, setLoading] = useState(true);
  const [managerOpen, setManagerOpen] = useState(false);
  const [managerTab, setManagerTab] = useState<StudioManagerTab>('media');
  const [selectedUploadSlot, setSelectedUploadSlot] = useState<UploadSlotTarget>('portrait');

  const refreshStudio = useCallback(async () => {
    try {
      const res = await fetch('/api/studio');
      if (res.ok) {
        const data = (await res.json()) as StudioState;
        setStudio(data);
      }
    } catch {
      // Keep current state if offline
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshStudio();
  }, [refreshStudio]);

  const saveChannels = useCallback(async (channels: StudioChannels) => {
    try {
      const res = await fetch('/api/studio/channels', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(channels),
      });
      const data = (await res.json()) as StudioState & { error?: string };
      if (!res.ok) {
        return { ok: false, error: data.error ?? 'Failed to save channel settings.' };
      }
      setStudio(data);
      return { ok: true };
    } catch {
      return { ok: false, error: 'Network error saving channels.' };
    }
  }, []);

  const uploadMedia = useCallback(
    async (params: {
      slot: UploadSlotTarget;
      dataUrl: string;
      fileName: string;
      caption?: string;
      tag?: string;
    }) => {
      try {
        const res = await fetch('/api/studio/upload', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(params),
        });
        const data = (await res.json()) as { studio?: StudioState; error?: string };
        if (!res.ok || !data.studio) {
          return { ok: false, error: data.error ?? 'Upload failed.' };
        }
        setStudio(data.studio);
        return { ok: true };
      } catch {
        return { ok: false, error: 'Network error uploading image.' };
      }
    },
    []
  );

  const deleteMedia = useCallback(async (id: string) => {
    try {
      const res = await fetch(`/api/studio/media/${encodeURIComponent(id)}`, {
        method: 'DELETE',
      });
      const data = (await res.json()) as StudioState & { error?: string };
      if (!res.ok) {
        return { ok: false, error: data.error ?? 'Failed to remove item.' };
      }
      setStudio(data);
      return { ok: true };
    } catch {
      return { ok: false, error: 'Network error removing item.' };
    }
  }, []);

  const addTestimonial = useCallback(
    async (params: {
      clientName: string;
      program: string;
      timeframe: string;
      outcome: string;
      quote: string;
    }) => {
      try {
        const res = await fetch('/api/studio/testimonials', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(params),
        });
        const data = (await res.json()) as { studio?: StudioState; error?: string };
        if (!res.ok || !data.studio) {
          return { ok: false, error: data.error ?? 'Unable to publish testimonial.' };
        }
        setStudio(data.studio);
        return { ok: true };
      } catch {
        return { ok: false, error: 'Network error saving testimonial.' };
      }
    },
    []
  );

  const deleteTestimonial = useCallback(async (id: string) => {
    try {
      const res = await fetch(`/api/studio/testimonials/${encodeURIComponent(id)}`, {
        method: 'DELETE',
      });
      const data = (await res.json()) as StudioState & { error?: string };
      if (!res.ok) {
        return { ok: false, error: data.error ?? 'Failed to remove testimonial.' };
      }
      setStudio(data);
      return { ok: true };
    } catch {
      return { ok: false, error: 'Network error removing testimonial.' };
    }
  }, []);

  const openStudioManager = useCallback(
    (tab: StudioManagerTab = 'media', slot?: UploadSlotTarget) => {
      setManagerTab(tab);
      if (slot) setSelectedUploadSlot(slot);
      setManagerOpen(true);
    },
    []
  );

  const closeStudioManager = useCallback(() => {
    setManagerOpen(false);
  }, []);

  return (
    <StudioContext.Provider
      value={{
        studio,
        loading,
        refreshStudio,
        saveChannels,
        uploadMedia,
        deleteMedia,
        addTestimonial,
        deleteTestimonial,
        managerOpen,
        managerTab,
        selectedUploadSlot,
        openStudioManager,
        closeStudioManager,
        setManagerTab,
        setSelectedUploadSlot,
      }}
    >
      {children}
    </StudioContext.Provider>
  );
}

export function useStudio(): StudioContextValue {
  const ctx = useContext(StudioContext);
  if (!ctx) {
    throw new Error('useStudio must be used inside StudioProvider');
  }
  return ctx;
}
