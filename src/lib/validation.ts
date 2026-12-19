import { normalizeIndianPhone, sanitizeText } from "@/lib/utils";
import type {
  CareerApplicationPayload,
  ContactEnquiryPayload,
} from "@/types";

export interface ValidationResult<T> {
  valid: boolean;
  data?: T;
  errors: Record<string, string>;
}

const INDIAN_MOBILE_REGEX = /^[6-9]\d{9}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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

  if (fullName.length < 2) {
    errors.fullName = "Please enter your full name (at least 2 characters).";
  }

  if (!INDIAN_MOBILE_REGEX.test(normalizedPhone)) {
    errors.phone =
      "Please enter a valid 10-digit Indian mobile number (e.g. 86672 99454).";
  }

  if (email && !EMAIL_REGEX.test(email)) {
    errors.email = "Please enter a valid email address or leave it blank.";
  }

  if (!serviceType) {
    errors.serviceType = "Please choose the service you require.";
  }

  if (pickupArea.length < 2) {
    errors.pickupArea = "Please enter your pickup area or venue in Coimbatore.";
  }

  if (message.length < 8) {
    errors.message =
      "Please share brief trip or parking details (at least 8 characters).";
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
  const drivingExperience = sanitizeText(raw.drivingExperience, 80);
  const message = sanitizeText(raw.message, 1500);
  const website = sanitizeText(raw.website, 120);
  const formStartedAt =
    typeof raw.formStartedAt === "number" ? raw.formStartedAt : undefined;

  if (fullName.length < 2) {
    errors.fullName = "Please enter your full name (at least 2 characters).";
  }

  if (!INDIAN_MOBILE_REGEX.test(normalizedMobile)) {
    errors.mobileNumber =
      "Please enter a valid 10-digit Indian mobile number.";
  }

  if (area.length < 2) {
    errors.area = "Please enter your residential area in or around Coimbatore.";
  }

  if (!position) {
    errors.position = "Please select the role you are applying for.";
  }

  if (!drivingExperience) {
    errors.drivingExperience =
      "Please enter your years of driving or valet experience.";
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
