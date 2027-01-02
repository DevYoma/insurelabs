import { HttpInterceptorFn } from '@angular/common/http';
import { environment } from '../../../environments/environment';

/**
 * Automatically attaches `withCredentials: true` to all requests sent to the
 * InsureLab backend API so the browser includes Better Auth's HttpOnly cookie.
 */
export const credentialsInterceptor: HttpInterceptorFn = (req, next) => {
  if (!req.url.startsWith(environment.apiBaseUrl)) {
    return next(req);
  }

  const requestWithCredentials = req.clone({
    withCredentials: true,
  });

  return next(requestWithCredentials);
};
