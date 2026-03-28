import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { authInterceptor, errorInterceptor } from './core/interceptors';
import { provideHttpClient, withInterceptors } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    // standalone模式下，只需要拦截器注册到app.config.ts中
    provideHttpClient(
      withInterceptors(
        [authInterceptor, errorInterceptor]
      ))
  ]
};
