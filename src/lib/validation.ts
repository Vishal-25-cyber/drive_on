import { CAREER_ROLES, NAV_LINKS, SERVICES } from "@/lib/constants";
import { normalizeIndianPhone, sanitizeText } from "@/lib/utils";
import type {
  CareerApplicationPayload,
  ChatHistoryTurn,
  ChatRequestPayload,
  ContactEnquiryPayload,
} from "@/types";

export interface ValidationResult<T> {
  valid: boolean;
  data?: T;
  errors: Record<string, string>;
}

const INDIAN_MOBILE_REGEX = /^[6-9]\d{9}$/;
const REPEATED_DIGITS_REGEX = /^(\d)\1{9}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const VALID_NAME_CHARS_REGEX = /^[a-zA-Z\s.'-]+$/;

const ALLOWED_SERVICE_TITLES: Set<string> = new Set(
  SERVICES.map((service) => service.title)
);
const ALLOWED_CAREER_TITLES: Set<string> = new Set(
  CAREER_ROLES.map((role) => role.title)
);

function hasMinLetters(text: string, minCount: number): boolean {
  const letters = text.match(/[a-zA-Z]/g);
  return Boolean(letters && letters.length >= minCount);
}

function validateNameField(name: string): string | null {
  if (name.length < 2) {
    return "Please enter your full name (at least 2 characters).";
  }
  if (!VALID_NAME_CHARS_REGEX.test(name) || !hasMinLetters(name, 2)) {
    return "Please enter a valid name using letters (no numbers or symbols).";
  }
  return null;
}

function validateIndianMobileField(normalizedDigits: string): string | null {
  if (
    !INDIAN_MOBILE_REGEX.test(normalizedDigits) ||
    REPEATED_DIGITS_REGEX.test(normalizedDigits)
  ) {
    return "Please enter a valid 10-digit Indian mobile number (starting with 6–9).";
  }
  return null;
}

function validateAreaField(area: string, label: string): string | null {
  if (area.length < 2 || !hasMinLetters(area, 2)) {
    return `Please enter a valid ${label} in Coimbatore.`;
  }
  return null;
}

export function validateContactEnquiry(
  raw: Record<string, unknown>
): ValidationResult<ContactEnquiryPayload> {
  const errors: Record<string, string> = {};

  const fullName = sanitizeText(raw.fullName, 100);
  const rawPhone = sanitizeText(raw.phone, 24);
  const normalizedPhone = normalizeIndianPhone(rawPhone);
  const email = sanitizeText(raw.email, 120);
  const serviceType = sanitizeText(raw.serviceType, 80);
  const pickupArea = sanitizeText(raw.pickupArea, 80);
  const preferredDateTime = sanitizeText(raw.preferredDateTime, 80);
  const message = sanitizeText(raw.message, 1500);
  const website = sanitizeText(raw.website, 120);
  const formStartedAt =
    typeof raw.formStartedAt === "number" ? raw.formStartedAt : undefined;

  const nameError = validateNameField(fullName);
  if (nameError) errors.fullName = nameError;

  const phoneError = validateIndianMobileField(normalizedPhone);
  if (phoneError) errors.phone = phoneError;

  if (email && !EMAIL_REGEX.test(email)) {
    errors.email = "Please enter a valid email address or leave it blank.";
  }

  if (!serviceType || !ALLOWED_SERVICE_TITLES.has(serviceType)) {
    errors.serviceType = "Please choose one of Drive ON's services.";
  }

  const areaError = validateAreaField(pickupArea, "pickup area or venue");
  if (areaError) errors.pickupArea = areaError;

  if (message.length < 8 || !/[a-zA-Z0-9]/.test(message)) {
    errors.message =
      "Please share brief trip or parking details (at least 8 characters).";
  }

  if (preferredDateTime && !/[a-zA-Z0-9]/.test(preferredDateTime)) {
    errors.preferredDateTime =
      "Please enter a valid preferred date or time, or leave blank.";
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: {},
    data: {
      fullName,
      phone: normalizedPhone,
      email: email || undefined,
      serviceType,
      pickupArea,
      preferredDateTime: preferredDateTime || undefined,
      message,
      website,
      formStartedAt,
    },
  };
}

export function validateCareerApplication(
  raw: Record<string, unknown>
): ValidationResult<CareerApplicationPayload> {
  const errors: Record<string, string> = {};

  const fullName = sanitizeText(raw.fullName, 100);
  const rawMobile = sanitizeText(raw.mobileNumber, 24);
  const normalizedMobile = normalizeIndianPhone(rawMobile);
  const area = sanitizeText(raw.area, 80);
  const position = sanitizeText(raw.position, 80);
  const drivingExperience = sanitizeText(raw.drivingExperience, 120);
  const message = sanitizeText(raw.message, 1500);
  const website = sanitizeText(raw.website, 120);
  const formStartedAt =
    typeof raw.formStartedAt === "number" ? raw.formStartedAt : undefined;

  const nameError = validateNameField(fullName);
  if (nameError) errors.fullName = nameError;

  const mobileError = validateIndianMobileField(normalizedMobile);
  if (mobileError) errors.mobileNumber = mobileError;

  const areaError = validateAreaField(area, "area");
  if (areaError) errors.area = areaError;

  if (!position || !ALLOWED_CAREER_TITLES.has(position)) {
    errors.position = "Please select an available Drive ON role.";
  }

  if (drivingExperience.length < 2 || !/[a-zA-Z0-9]/.test(drivingExperience)) {
    errors.drivingExperience =
      "Please enter your driving or hospitality experience (e.g. 3 years LMV).";
  }

  if (message && !/[a-zA-Z0-9]/.test(message)) {
    errors.message =
      "Please enter valid notes in your message or leave it blank.";
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: {},
    data: {
      fullName,
      mobileNumber: normalizedMobile,
      area,
      position,
      drivingExperience,
      message: message || undefined,
      website,
      formStartedAt,
    },
  };
}

export const CHAT_MAX_MESSAGE_LENGTH = 800;
export const CHAT_MAX_HISTORY_TURNS = 12;
const CHAT_MAX_HISTORY_ITEM_LENGTH = 1500;
const CONTROL_CHARS_REGEX = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

const ALLOWED_ROUTE_PATHS: Set<string> = new Set(
  NAV_LINKS.map((link) => link.href)
);

function cleanChatString(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.replace(CONTROL_CHARS_REGEX, "").trim().slice(0, maxLength);
}

export function validateChatRequest(
  raw: Record<string, unknown>
): ValidationResult<ChatRequestPayload> {
  const errors: Record<string, string> = {};
  const message = cleanChatString(raw.message, CHAT_MAX_MESSAGE_LENGTH);

  if (!message) {
    errors.message = "Please type a question or message before sending.";
    return { valid: false, errors };
  }

  const rawPage = cleanChatString(raw.currentPage, 60);
  const basePage = rawPage.split(/[?#]/)[0] || "/";
  const currentPage = ALLOWED_ROUTE_PATHS.has(basePage) ? basePage : "/";

  const rawHistory = Array.isArray(raw.history) ? raw.history : [];
  const sanitizedHistory: ChatHistoryTurn[] = [];

  for (const item of rawHistory.slice(-CHAT_MAX_HISTORY_TURNS)) {
    if (!item || typeof item !== "object") continue;
    const record = item as Record<string, unknown>;
    const role = record.role;
    if (role !== "user" && role !== "assistant") continue;
    const content = cleanChatString(
      record.content,
      CHAT_MAX_HISTORY_ITEM_LENGTH
    );
    if (!content) continue;
    sanitizedHistory.push({ role, content });
  }

  return {
    valid: true,
    errors: {},
    data: {
      message,
      history: sanitizedHistory,
      currentPage,
    },
  };
}
