export type MediaSlotCategory =
  | 'portrait'
  | 'martial_arts'
  | 'gym_coaching'
  | 'everest';

export interface StudioChannels {
  email: string | null;
  phoneDisplay: string | null;
  whatsappNumber: string | null;
  instagram: string | null;
  facebook: string | null;
  youtube: string | null;
}

export interface StudioMediaItem {
  id: string;
  slot: MediaSlotCategory;
  url: string;
  caption: string;
  tag: string;
  createdAt: string;
}

export interface StudentTestimonial {
  id: string;
  clientName: string;
  clientRole?: string;
  program: string;
  timeframe: string;
  outcome: string;
  quote: string;
  rating?: number;
  verifiedBadge?: string;
  createdAt: string;
}

export interface StudioState {
  channels: StudioChannels;
  brandLogoUrl: string | null;
  mediaItems: StudioMediaItem[];
  testimonials: StudentTestimonial[];
}

export type EnquiryStatus = 'new' | 'contacted' | 'scheduled' | 'completed' | 'archived';

export interface EnquiryRecord {
  referenceId: string;
  submittedAt: string;
  status: EnquiryStatus;
  fullName: string;
  age: number;
  contact: string;
  email?: string;
  fitnessGoal: string;
  preferredService: string;
  trainingPreference: 'Offline — Safdarjung Enclave, New Delhi' | 'Online Coaching' | 'Hybrid';
  preferredDate?: string;
  preferredSlot?: string;
  diagnosticSnapshot?: string;
  message: string;
  coachNotes?: string;
}

export interface AvailabilitySlot {
  time: string;
  booked: boolean;
}

export interface AvailabilityDaySummary {
  date: string;
  label: string;
  openCount: number;
  slots: AvailabilitySlot[];
}
