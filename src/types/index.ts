export type ServiceSlug =
  | "acting-driver"
  | "night-safe-drive"
  | "outstation-driver"
  | "valet-parking"
  | "wedding-event-parking";

export interface ServiceItem {
  id: ServiceSlug;
  number: string;
  title: string;
  shortTitle: string;
  category: "Personal Chauffeur" | "Hospitality & Events";
  tagline: string;
  description: string;
  idealFor: string[];
  image: string;
  imageAlt: string;
  accentLabel: string;
  enquiryTopic: string;
}

export interface SafetyStep {
  stepNumber: number;
  code: string;
  title: string;
  description: string;
  highlights: string[];
  hasPendingConfigSlot?: boolean;
  pendingConfigNote?: string;
}

export interface CareerRole {
  id: string;
  code: string;
  title: string;
  employmentType: string;
  experienceRequirement: string;
  requirements: string[];
  summary: string;
}

export interface CoimbatoreArea {
  name: string;
  zone: "Central" | "North" | "East" | "West" | "South";
  highlights: string;
  coordinates: { x: number; y: number };
}

export interface ContactEnquiryPayload {
  fullName: string;
  phone: string;
  email?: string;
  serviceType: string;
  pickupArea: string;
  preferredDateTime?: string;
  message: string;
  website?: string; // honeypot
  formStartedAt?: number;
}

export interface CareerApplicationPayload {
  fullName: string;
  mobileNumber: string;
  area: string;
  position: string;
  drivingExperience: string;
  message?: string;
  website?: string; // honeypot
  formStartedAt?: number;
}

export interface ApiSubmissionResponse {
  ok: boolean;
  message: string;
  code?: "SENT" | "CONFIG_MISSING" | "VALIDATION_ERROR" | "RATE_LIMITED" | "SEND_FAILED";
  fieldErrors?: Record<string, string>;
}
