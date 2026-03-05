import type { AppConfig } from '../interfaces/app-config';

let config: AppConfig | null = null;

export async function loadConfig(): Promise<void> {
  const res = await fetch('/configs/config.json');
  if (!res.ok) throw new Error(`ConfigService: failed to fetch config (${res.status})`);
  config = await res.json();
}

export function getConfig(): AppConfig {
  if (!config) throw new Error('ConfigService: config not loaded. Call loadConfig() first.');
  return config;
}
