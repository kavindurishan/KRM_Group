import {
  InquiryItem,
  InquiryStatus,
  ProjectItem,
  ServiceItem,
  SiteSettings,
  VentureItem,
} from '../data/siteData';

const API_BASE =
  (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, '') || '';

const ADMIN_TOKEN_KEY = 'krm_admin_token';

export function getAdminToken(): string | null {
  try {
    return localStorage.getItem(ADMIN_TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setAdminToken(token: string | null): void {
  try {
    if (token) {
      localStorage.setItem(ADMIN_TOKEN_KEY, token);
    } else {
      localStorage.removeItem(ADMIN_TOKEN_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

export interface SiteContentResponse {
  ok: boolean;
  source?: string;
  projects: ProjectItem[];
  ventures: VentureItem[];
  services?: ServiceItem[];
  settings?: SiteSettings;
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

// ============================================================================
// ADMIN PANEL API CLIENT
// ============================================================================

export class AdminAuthError extends Error {
  constructor(message = 'Session expired. Please sign in again.') {
    super(message);
    this.name = 'AdminAuthError';
  }
}

async function adminRequest<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = getAdminToken();
  const headers: Record<string, string> = {
    Accept: 'application/json',
    ...(init.body ? { 'Content-Type': 'application/json' } : {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...((init.headers as Record<string, string> | undefined) || {}),
  };

  const response = await fetch(`${API_BASE}${path}`, {
    ...init,
    headers,
  });

  const data = (await response.json().catch(() => ({ ok: false }))) as T & {
    ok?: boolean;
    error?: string;
  };

  if (response.status === 401) {
    setAdminToken(null);
    throw new AdminAuthError(data.error || 'Session expired. Please sign in again.');
  }

  if (!response.ok || data.ok === false) {
    throw new Error(data.error || `Request failed (${response.status})`);
  }

  return data;
}

export interface AdminUser {
  email: string;
  name: string;
  role?: string;
  updatedAt?: string;
}

export interface AdminOverviewResponse {
  ok: boolean;
  database: string;
  counts: {
    projects: number;
    ventures: number;
    services: number;
    inquiriesTotal: number;
    inquiriesNew: number;
    inquiriesInProgress: number;
    inquiriesReplied: number;
  };
  recentInquiries: InquiryItem[];
}

export async function adminLogin(
  email: string,
  password: string
): Promise<{ ok: boolean; token: string; admin: AdminUser }> {
  const response = await fetch(`${API_BASE}/api/admin/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ email, password }),
  });

  const data = (await response.json().catch(() => ({ ok: false }))) as {
    ok: boolean;
    token?: string;
    admin?: AdminUser;
    error?: string;
  };

  if (!response.ok || !data.ok || !data.token || !data.admin) {
    throw new Error(data.error || 'Invalid email or password.');
  }

  setAdminToken(data.token);
  return { ok: true, token: data.token, admin: data.admin };
}

export async function fetchAdminMe(): Promise<{ ok: boolean; admin: AdminUser }> {
  return adminRequest('/api/admin/me');
}

export async function updateAdminAccount(payload: {
  name: string;
  email: string;
  currentPassword: string;
  newPassword?: string;
}): Promise<{ ok: boolean; token: string; admin: AdminUser; message?: string }> {
  const res = await adminRequest<{
    ok: boolean;
    token: string;
    admin: AdminUser;
    message?: string;
  }>('/api/admin/account', {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
  if (res.token) {
    setAdminToken(res.token);
  }
  return res;
}

export async function fetchAdminOverview(): Promise<AdminOverviewResponse> {
  return adminRequest('/api/admin/overview');
}

// Inquiries
export async function fetchAdminInquiries(): Promise<{ ok: boolean; inquiries: InquiryItem[] }> {
  return adminRequest('/api/admin/inquiries');
}

export async function updateAdminInquiry(
  id: string,
  payload: { status?: InquiryStatus; adminNote?: string }
): Promise<{ ok: boolean; inquiry: InquiryItem }> {
  return adminRequest(`/api/admin/inquiries/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });
}

export async function deleteAdminInquiry(id: string): Promise<{ ok: boolean }> {
  return adminRequest(`/api/admin/inquiries/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
}

// Projects
export async function fetchAdminProjects(): Promise<{ ok: boolean; projects: ProjectItem[] }> {
  return adminRequest('/api/admin/projects');
}

export async function createAdminProject(
  payload: Partial<ProjectItem>
): Promise<{ ok: boolean; project: ProjectItem }> {
  return adminRequest('/api/admin/projects', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function updateAdminProject(
  id: string,
  payload: Partial<ProjectItem>
): Promise<{ ok: boolean; project: ProjectItem }> {
  return adminRequest(`/api/admin/projects/${encodeURIComponent(id)}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

export async function reorderAdminProjects(
  orderedIds: string[]
): Promise<{ ok: boolean; projects: ProjectItem[] }> {
  return adminRequest('/api/admin/projects-reorder', {
    method: 'PUT',
    body: JSON.stringify({ orderedIds }),
  });
}

export async function deleteAdminProject(id: string): Promise<{ ok: boolean }> {
  return adminRequest(`/api/admin/projects/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
}

// Ventures
export async function fetchAdminVentures(): Promise<{ ok: boolean; ventures: VentureItem[] }> {
  return adminRequest('/api/admin/ventures');
}

export async function createAdminVenture(
  payload: Partial<VentureItem>
): Promise<{ ok: boolean; venture: VentureItem }> {
  return adminRequest('/api/admin/ventures', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function updateAdminVenture(
  id: string,
  payload: Partial<VentureItem>
): Promise<{ ok: boolean; venture: VentureItem }> {
  return adminRequest(`/api/admin/ventures/${encodeURIComponent(id)}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

export async function reorderAdminVentures(
  orderedIds: string[]
): Promise<{ ok: boolean; ventures: VentureItem[] }> {
  return adminRequest('/api/admin/ventures-reorder', {
    method: 'PUT',
    body: JSON.stringify({ orderedIds }),
  });
}

export async function deleteAdminVenture(id: string): Promise<{ ok: boolean }> {
  return adminRequest(`/api/admin/ventures/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
}

// Services
export async function fetchAdminServices(): Promise<{ ok: boolean; services: ServiceItem[] }> {
  return adminRequest('/api/admin/services');
}

export async function createAdminService(
  payload: Partial<ServiceItem>
): Promise<{ ok: boolean; service: ServiceItem }> {
  return adminRequest('/api/admin/services', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function updateAdminService(
  id: string,
  payload: Partial<ServiceItem>
): Promise<{ ok: boolean; service: ServiceItem }> {
  return adminRequest(`/api/admin/services/${encodeURIComponent(id)}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

export async function reorderAdminServices(
  orderedIds: string[]
): Promise<{ ok: boolean; services: ServiceItem[] }> {
  return adminRequest('/api/admin/services-reorder', {
    method: 'PUT',
    body: JSON.stringify({ orderedIds }),
  });
}

export async function deleteAdminService(id: string): Promise<{ ok: boolean }> {
  return adminRequest(`/api/admin/services/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
}

// Site Settings
export async function fetchAdminSettings(): Promise<{ ok: boolean; settings: SiteSettings }> {
  return adminRequest('/api/admin/settings');
}

export async function updateAdminSettings(
  payload: SiteSettings
): Promise<{ ok: boolean; settings: SiteSettings; message?: string }> {
  return adminRequest('/api/admin/settings', {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}
