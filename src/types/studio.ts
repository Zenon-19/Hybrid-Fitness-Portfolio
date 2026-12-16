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
