import { HttpInterceptorFn } from '@angular/common/http';

const authSessionKey = 'nexbank_auth_session';

export const authTokenInterceptor: HttpInterceptorFn = (request, next) => {
  if (typeof sessionStorage === 'undefined' || request.headers.has('Authorization')) {
    return next(request);
  }

  const rawSession = sessionStorage.getItem(authSessionKey);
  if (!rawSession) {
    return next(request);
  }

  try {
    const session = JSON.parse(rawSession) as { token?: string };
    if (!session.token) {
      return next(request);
    }

    return next(
      request.clone({
        setHeaders: {
          Authorization: `Bearer ${session.token}`
        }
      })
    );
  } catch {
    return next(request);
  }
};