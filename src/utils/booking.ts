import { BUSINESS_INFO } from '../data/business';

export interface BookingEnquiryInput {
  fullName: string;
  phone: string;
  location: string;
  service: string;
  propertyNotes: string;
}

export interface BookingValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof BookingEnquiryInput, string>>;
}

export function validateBookingEnquiry(input: BookingEnquiryInput): BookingValidationResult {
  const errors: Partial<Record<keyof BookingEnquiryInput, string>> = {};

  if (!input.fullName.trim() || input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your name.';
  }

  const digits = input.phone.replace(/\D/g, '');
  if (digits.length < 7 || digits.length > 15) {
    errors.phone = 'Please enter a valid phone or WhatsApp number.';
  }

  if (!input.location.trim() || input.location.trim().length < 2) {
    errors.location = 'Please enter your location in Lagos (e.g. Isolo, Lekki, Ikeja).';
  }

  if (!input.service.trim()) {
    errors.service = 'Please select a service.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildWhatsAppEnquiryMessage(input: BookingEnquiryInput): string {
  const lines = [
    'Hello DR. Q Cleaning & Fumigation Services, I would like to book or enquire about a service.',
    `Name: ${input.fullName.trim()}`,
    `Phone: ${input.phone.trim()}`,
    `Location: ${input.location.trim()}`,
    `Service: ${input.service.trim()}`,
  ];

  if (input.propertyNotes.trim()) {
    lines.push(`Notes: ${input.propertyNotes.trim()}`);
  }

  return lines.join('\n');
}

export function buildWhatsAppUrl(message?: string): string {
  if (!message || !message.trim()) {
    return `${BUSINESS_INFO.whatsappBaseUrl}?text=${encodeURIComponent(
      'Hello DR. Q Cleaning & Fumigation Services, I would like to book a service.'
    )}`;
  }
  return `${BUSINESS_INFO.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}
