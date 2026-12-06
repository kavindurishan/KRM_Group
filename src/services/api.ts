import { ProjectItem, VentureItem } from '../data/siteData';

const API_BASE = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, '') || '';

export interface SiteContentResponse {
  ok: boolean;
  source?: string;
  projects: ProjectItem[];
  ventures: VentureItem[];
}

export interface InquiryPayload {
  name: string;
  email: string;
  projectType: string;
  message: string;
}

export interface InquiryResponse {
  ok: boolean;
  inquiryId?: string;
  createdAt?: string;
  message?: string;
  error?: string;
}

export async function fetchSiteContent(): Promise<SiteContentResponse> {
  const response = await fetch(`${API_BASE}/api/site-content`, {
    headers: { Accept: 'application/json' },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch site content (${response.status})`);
  }

  return response.json() as Promise<SiteContentResponse>;
}

export async function submitProjectInquiry(payload: InquiryPayload): Promise<InquiryResponse> {
  const response = await fetch(`${API_BASE}/api/inquiries`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  });

  const data = (await response.json().catch(() => ({ ok: false }))) as InquiryResponse;

  if (!response.ok || !data.ok) {
    throw new Error(
      data.error || 'Unable to submit your project brief right now. Please try again.'
    );
  }

  return data;
}
