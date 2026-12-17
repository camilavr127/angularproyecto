import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';

/**
 * Guardia funcional: exige un usuario autenticado para entrar a la ruta.
 */
export const authGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.autenticado()) {
    return true;
  }
  return router.createUrlTree(['/login']);
};

/**
 * Guardia funcional: exige además el rol ROLE_ADMIN (RBAC en el frontend).
 */
export const adminGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.autenticado() && authService.esAdmin()) {
    return true;
  }
  return router.createUrlTree(['/']);
};
