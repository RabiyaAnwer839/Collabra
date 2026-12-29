import { buildWhatsAppUrl } from '../config/site';

export interface InquiryPayload {
  name: string;
  brand: string;
  email: string;
  phone: string;
  interest: string;
  message: string;
}

export function formatInquirySummary(payload: InquiryPayload): string {
  return [
    `New COLLABRA Inquiry`,
    `Name: ${payload.name.trim()}`,
    `Brand / Company: ${payload.brand.trim() || 'Not provided'}`,
    `Email: ${payload.email.trim()}`,
    `Phone / WhatsApp: ${payload.phone.trim() || 'Not provided'}`,
    `Interest: ${payload.interest}`,
    ``,
    `Message:`,
    payload.message.trim(),
  ].join('\n');
}

export function buildWhatsAppInquiryUrl(payload: InquiryPayload): string {
  return buildWhatsAppUrl(formatInquirySummary(payload));
}
