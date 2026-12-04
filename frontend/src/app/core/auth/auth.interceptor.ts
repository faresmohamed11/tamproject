import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { AuthService } from './auth.service';

/**
 * Runs on every HTTP request:
 *  - adds "Authorization: Bearer <token>" to admin API calls
 *  - if the server says 401 (token expired/invalid), logs the admin out
 */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const token = auth.token();
  const isAdminApi = req.url.startsWith('/api/admin') || req.url.startsWith('/api/auth/me');

  const request =
    token && isAdminApi ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }) : req;

  return next(request).pipe(
    catchError((err: HttpErrorResponse) => {
      if (err.status === 401 && isAdminApi) auth.logout();
      return throwError(() => err);
    }),
  );
};
