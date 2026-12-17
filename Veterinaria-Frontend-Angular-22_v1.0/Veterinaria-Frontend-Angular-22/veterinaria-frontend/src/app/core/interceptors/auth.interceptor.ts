import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';

/**
 * Interceptor funcional: agrega automáticamente el encabezado
 * Authorization: Bearer <token> a todas las solicitudes salientes.
 */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = inject(AuthService).token;

  if (!token) {
    return next(req);
  }

  const solicitudConToken = req.clone({
    setHeaders: { Authorization: `Bearer ${token}` },
  });
  return next(solicitudConToken);
};
