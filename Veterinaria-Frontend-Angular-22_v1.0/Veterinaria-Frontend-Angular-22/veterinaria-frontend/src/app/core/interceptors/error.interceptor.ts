import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { ErrorResponse } from '../models/error.model';

/**
 * Interceptor funcional: normaliza los errores del backend al
 * formato ErrorResponse y cierra la sesión si el token fue rechazado.
 */
export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      const cuerpo: ErrorResponse =
        error.error && typeof error.error === 'object' && 'mensaje' in error.error
          ? error.error as ErrorResponse
          : {
              fechaHora: new Date().toISOString(),
              estado: error.status,
              error: 'Error de red',
              mensaje: 'No se pudo comunicar con el servidor.',
            };

      if (error.status === 401 && authService.autenticado()) {
        authService.logout();
        router.navigateByUrl('/login');
      }

      return throwError(() => cuerpo);
    })
  );
};
