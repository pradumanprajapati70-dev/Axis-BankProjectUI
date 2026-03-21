import { APP_INITIALIZER, Injectable, Provider } from '@angular/core';

export interface AppRuntimeConfig {
  apiBaseUrl: string;
  endpoints: {
    login: string;
    register: string;
    profile: string;
    profileUpload: string;
    profileUpdateImage: string;
    dashboard: string;
    accounts: string;
    adminUsers: string;
  };
}

const defaultConfig: AppRuntimeConfig = {
  apiBaseUrl: '/api',
  endpoints: {
    login: '/Auth/login',
    register: '/Auth/register',
    profile: '/Auth/profile',
    profileUpload: '/Auth/profile/upload',
    profileUpdateImage: '/Auth/profile/update-image',
    dashboard: '/dashboard',
    accounts: '/accounts',
    adminUsers: '/Auth/users'
  }
};

@Injectable({
  providedIn: 'root'
})
export class AppConfigService {
  private config: AppRuntimeConfig = defaultConfig;

  async load(): Promise<void> {
    if (typeof window === 'undefined') {
      return;
    }

    try {
      const response = await fetch('/app-config.json', { cache: 'no-store' });
      if (!response.ok) {
        return;
      }

      const payload = (await response.json()) as Partial<AppRuntimeConfig>;
      this.config = {
        apiBaseUrl: this.normalizeBaseUrl(payload.apiBaseUrl ?? defaultConfig.apiBaseUrl),
        endpoints: {
          login: this.normalizePath(payload.endpoints?.login ?? defaultConfig.endpoints.login),
          register: this.normalizePath(payload.endpoints?.register ?? defaultConfig.endpoints.register),
          profile: this.normalizePath(payload.endpoints?.profile ?? defaultConfig.endpoints.profile),
          profileUpload: this.normalizePath(payload.endpoints?.profileUpload ?? defaultConfig.endpoints.profileUpload),
          profileUpdateImage: this.normalizePath(payload.endpoints?.profileUpdateImage ?? defaultConfig.endpoints.profileUpdateImage),
          dashboard: this.normalizePath(payload.endpoints?.dashboard ?? defaultConfig.endpoints.dashboard),
          accounts: this.normalizePath(payload.endpoints?.accounts ?? defaultConfig.endpoints.accounts),
          adminUsers: this.normalizePath(payload.endpoints?.adminUsers ?? defaultConfig.endpoints.adminUsers)
        }
      };
    } catch (error) {
      console.warn('Runtime app config load nahi ho paya, default API config use hoga.', error);
    }
  }

  get apiBaseUrl(): string {
    return this.config.apiBaseUrl;
  }

  get endpoints(): AppRuntimeConfig['endpoints'] {
    return this.config.endpoints;
  }

  getEndpointUrl(endpoint: keyof AppRuntimeConfig['endpoints']): string {
    return `${this.apiBaseUrl}${this.config.endpoints[endpoint]}`;
  }

  private normalizeBaseUrl(value: string): string {
    const trimmed = value.trim();
    if (!trimmed) {
      return defaultConfig.apiBaseUrl;
    }

    return trimmed.endsWith('/') ? trimmed.slice(0, -1) : trimmed;
  }

  private normalizePath(value: string): string {
    const trimmed = value.trim();
    if (!trimmed) {
      return '/';
    }

    return trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  }
}

export function initializeAppConfig(appConfigService: AppConfigService): () => Promise<void> {
  return () => appConfigService.load();
}

export function provideAppRuntimeConfig(): Provider {
  return {
    provide: APP_INITIALIZER,
    useFactory: initializeAppConfig,
    deps: [AppConfigService],
    multi: true
  };
}