import { SITE_CONFIG, buildWhatsAppUrl } from '../config/site';

export interface InquiryPayload {
  name: string;
  brand: string;
  email: string;
  phone: string;
  interest: string;
  message: string;
}

export type InquiryResult =
  | { status: 'submitted' }
  | { status: 'endpoint-unconfigured' }
  | { status: 'error'; message: string };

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

export function buildMailtoInquiryUrl(payload: InquiryPayload): string {
  const subject = encodeURIComponent(
    `COLLABRA Inquiry — ${payload.interest} (${payload.name.trim()})`
  );
  const body = encodeURIComponent(formatInquirySummary(payload));
  return `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
}

export function buildWhatsAppInquiryUrl(payload: InquiryPayload): string {
  return buildWhatsAppUrl(formatInquirySummary(payload));
}

function isSafeInquiryEndpoint(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol === 'https:') {
      return true;
    }
    return (
      parsed.protocol === 'http:' &&
      (parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1')
    );
  } catch {
    return false;
  }
}

/**
 * Structured inquiry submission handler.
 * When VITE_INQUIRY_ENDPOINT is configured, validates the URL scheme and sends a real POST JSON request.
 * Otherwise honestly returns 'endpoint-unconfigured' so the UI offers real
 * direct handoff options (Email, WhatsApp, Copy) instead of faking delivery.
 */
export async function submitInquiry(payload: InquiryPayload): Promise<InquiryResult> {
  const endpoint = SITE_CONFIG.inquiryEndpoint.trim();
  if (!endpoint) {
    return { status: 'endpoint-unconfigured' };
  }

  if (!isSafeInquiryEndpoint(endpoint)) {
    return {
      status: 'error',
      message: 'The configured inquiry endpoint must use HTTPS. Please send via Email or WhatsApp below.',
    };
  }

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        ...payload,
        submittedAt: new Date().toISOString(),
      }),
    });

    if (!response.ok) {
      return {
        status: 'error',
        message: 'The inquiry endpoint did not accept this request. Please send via Email or WhatsApp below.',
      };
    }

    return { status: 'submitted' };
  } catch {
    return {
      status: 'error',
      message: 'Unable to reach the inquiry server right now. You can send this directly via Email or WhatsApp.',
    };
  }
}
