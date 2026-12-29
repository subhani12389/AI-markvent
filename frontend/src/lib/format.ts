import type { Language } from '../types';

const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

const inrNumberFormatter = new Intl.NumberFormat('en-IN', {
  maximumFractionDigits: 0,
});

/**
 * Formats numbers in standard Indian currency grouping: ₹1,50,000
 */
export function formatINR(amount: number | null | undefined): string {
  if (amount === null || amount === undefined || Number.isNaN(amount)) {
    return '₹0';
  }
  return inrFormatter.format(Math.round(amount));
}

export function formatINNumber(amount: number): string {
  return inrNumberFormatter.format(Math.round(amount));
}

/**
 * Formats an ISO date string (YYYY-MM-DD or full timestamp) for English or Telugu UI.
 */
export function formatDate(dateStr: string | undefined, lang: Language): string {
  if (!dateStr) return '—';
  const parsed = dateStr.length === 10 ? new Date(`${dateStr}T00:00:00`) : new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return dateStr;

  return new Intl.DateTimeFormat(lang === 'te' ? 'te-IN' : 'en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(parsed);
}

/**
 * Formats a short relative timestamp for notifications.
 */
export function formatRelativeTime(isoStr: string, lang: Language): string {
  const then = new Date(isoStr).getTime();
  const diffMin = Math.max(0, Math.round((Date.now() - then) / 60000));

  if (diffMin < 1) return lang === 'te' ? 'ఇప్పుడే' : 'Just now';
  if (diffMin < 60) {
    return lang === 'te' ? `${diffMin} ని. క్రితం` : `${diffMin}m ago`;
  }
  const diffHr = Math.round(diffMin / 60);
  if (diffHr < 24) {
    return lang === 'te' ? `${diffHr} గం. క్రితం` : `${diffHr}h ago`;
  }
  const diffDay = Math.round(diffHr / 24);
  if (diffDay < 7) {
    return lang === 'te' ? `${diffDay} రోజుల క్రితం` : `${diffDay}d ago`;
  }
  return formatDate(isoStr, lang);
}

/**
 * Normalises a 10-digit Indian mobile number into +91XXXXXXXXXX.
 */
export function normalizeIndianPhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 10 && /^[6-9]/.test(digits)) {
    return `+91${digits}`;
  }
  if (digits.length === 12 && digits.startsWith('91') && /^[6-9]/.test(digits.slice(2))) {
    return `+${digits}`;
  }
  return null;
}

export function isValidEmail(raw: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw.trim());
}

export function generateReferenceCode(): string {
  const year = new Date().getFullYear();
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `AMV-${year}-${rand}`;
}
