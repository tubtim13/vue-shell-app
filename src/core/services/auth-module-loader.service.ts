import { getConfig } from './config.service';
import type { AppConfig } from '../interfaces/app-config';

export interface SinghaAuthElement extends HTMLElement {
  init(config: Omit<AppConfig, 'AUTH_MODULE_URL'>): Promise<void>;
  login(scopes?: string[]): Promise<void>;
  logout(): Promise<void>;
  readonly user: unknown | null;
  readonly isAuthenticated: boolean;
}

function injectScript(url: string): Promise<void> {
  return new Promise<void>((resolve, reject) => {
    if (document.querySelector(`script[src="${url}"]`)) {
      resolve();
      return;
    }
    const script = document.createElement('script');
    script.type = 'module';
    script.src = url;
    script.onload = () => resolve();
    script.onerror = () =>
      reject(new Error(`AuthModuleLoaderService: failed to load script from ${url}`));
    document.head.appendChild(script);
  });
}

export async function loadAndInit(authElement: SinghaAuthElement): Promise<void> {
  const config = getConfig();
  await injectScript(config.AUTH_MODULE_URL);
  await customElements.whenDefined('singha-auth');
  await authElement.init({
    MSAL_CLIENT_ID: config.MSAL_CLIENT_ID,
    MICROSOFT_TENANT: config.MICROSOFT_TENANT,
    DISABLE_INTERCEPTOR: config.DISABLE_INTERCEPTOR,
    version: config.version,
  });
}
