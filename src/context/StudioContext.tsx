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
    clientRole?: string;
    program: string;
    timeframe: string;
    outcome: string;
    quote: string;
    rating?: number;
    verifiedBadge?: string;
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
    email: 'Kanojiyasooraj07@gmail.com',
    phoneDisplay: '+91 9899716673',
    whatsappNumber: '+91 9899716673',
    instagram: 'https://www.instagram.com/try_to_stay_fit/',
    facebook: null,
    youtube: null,
  },
  brandLogoUrl: null,
  mediaItems: [
    {
      id: 'seed-portrait-1',
      slot: 'portrait',
      url: '/assets/photos/coach-portrait.jpg',
      caption: 'Suraj Kanojiya — Hybrid Fitness Coach, New Delhi',
      tag: 'Coach Profile',
      createdAt: '2026-12-10T00:00:00.000Z',
    },
    {
      id: 'seed-gym-1',
      slot: 'gym_coaching',
      url: '/assets/photos/coach-gym-conditioning.jpg',
      caption: 'Conditioning & Heavy Bag Studio Floor',
      tag: 'Strength & Combat Gym',
      createdAt: '2026-12-10T00:00:00.000Z',
    },
    {
      id: 'seed-gym-2',
      slot: 'gym_coaching',
      url: '/assets/photos/coach-gym-strength.jpg',
      caption: 'Barbell Strength & Physique Conditioning',
      tag: 'Gym Training',
      createdAt: '2026-12-10T00:00:00.000Z',
    },
  ],
  testimonials: [
    {
      id: 'seed-test-1',
      clientName: 'Raghavendra Nair',
      clientRole: 'Product Architect · Safdarjung Enclave',
      program: 'Personal Coaching',
      timeframe: '20 Weeks · New Delhi',
      outcome: '-8.5 kg fat loss & pain-free squat mechanics',
      quote:
        'Before training with Suraj, every fitness attempt ended in knee soreness or burnout from crash diets. He fixed my squat and hinge mechanics first, built practical strength habits around long workdays, and helped me drop 8.5 kg without giving up home food.',
      rating: 5,
      verifiedBadge: 'Verified In-Person Client',
      createdAt: '2026-11-18T09:30:00.000Z',
    },
    {
      id: 'seed-test-2',
      clientName: 'Ananya Deshmukh',
      clientRole: 'Architect & Himalayan Trekker · Pune',
      program: 'Trekking Preparation',
      timeframe: '14 Weeks · Online Prep',
      outcome: 'Completed Everest Base Camp (5,364m)',
      quote:
        'Training with a coach who has actually walked the Khumbu trail to 5,364m made every conditioning block purposeful. Single-leg strength work, loaded stair pacing, and weekly check-ins got me to Everest Base Camp strong and steady on descent days.',
      rating: 5,
      verifiedBadge: 'Verified Trekking Client',
      createdAt: '2026-10-29T14:15:00.000Z',
    },
    {
      id: 'seed-test-3',
      clientName: 'Kabir Malhotra',
      clientRole: 'State Taekwondo Competitor · Age 17',
      program: 'Competitive Preparation',
      timeframe: '18 Months · New Delhi',
      outcome: 'State Podium Finish & Faster Round Recovery',
      quote:
        'Suraj coach balances sharp Kukkiwon kicking precision with structured strength and metabolic conditioning. My round-three stamina and hip snap improved dramatically without feeling overtrained before tournament brackets.',
      rating: 5,
      verifiedBadge: 'Verified Competitive Athlete',
      createdAt: '2026-10-12T11:00:00.000Z',
    },
    {
      id: 'seed-test-4',
      clientName: 'Meera & Aarav Sharma',
      clientRole: 'Parent of Youth Athlete (Age 12) · Hauz Khas',
      program: 'Fitness & Conditioning',
      timeframe: '10 Months · Safdarjung Enclave',
      outcome: 'Improved posture, focus & self-defence confidence',
      quote:
        'Starting at age 11, Aarav was shy and spent hours hunched over screens. Coach Suraj guided him through structured martial arts drills and bodyweight fundamentals that built real posture, discipline, and respectful confidence at school.',
      rating: 5,
      verifiedBadge: 'Verified Academy Parent',
      createdAt: '2026-09-21T16:40:00.000Z',
    },
    {
      id: 'seed-test-5',
      clientName: 'Devika Menon',
      clientRole: 'Operations Director · Bengaluru',
      program: 'Online Coaching',
      timeframe: '16 Weeks · Remote Hybrid',
      outcome: 'First unassisted chin-ups & steady meal rhythm',
      quote:
        'Weekly video form reviews felt as attentive as having a coach right beside the rack. Combining progressive strength blocks with his sports nutrition guidelines ended years of guesswork—I finally hit unassisted chin-ups while travelling monthly.',
      rating: 5,
      verifiedBadge: 'Verified Online Client',
      createdAt: '2026-08-14T08:20:00.000Z',
    },
  ],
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
      clientRole?: string;
      program: string;
      timeframe: string;
      outcome: string;
      quote: string;
      rating?: number;
      verifiedBadge?: string;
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
