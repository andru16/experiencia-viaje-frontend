import { environment } from '../../../environments/environment';

export function apiBase(): string {
  const raw = (environment.apiUrl || '').trim().replace(/\/$/, '');
  if (!raw) {
    return '';
  }
  return raw.endsWith('/api') ? raw : `${raw}/api`;
}

export function isDemoMode(): boolean {
  return apiBase() === '';
}
