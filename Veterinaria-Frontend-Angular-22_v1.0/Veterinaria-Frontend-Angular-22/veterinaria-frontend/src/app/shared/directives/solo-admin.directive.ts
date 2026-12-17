import { Directive, TemplateRef, ViewContainerRef, effect, inject } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';

/**
 * Directiva estructural: renderiza el contenido solo cuando el usuario
 * autenticado tiene el rol ROLE_ADMIN. Se usa como *appSoloAdmin.
 *
 * Ejemplo: <button *appSoloAdmin (click)="eliminar()">Eliminar</button>
 */
@Directive({ selector: '[appSoloAdmin]' })
export class SoloAdminDirective {

  private readonly plantilla = inject(TemplateRef<unknown>);
  private readonly contenedor = inject(ViewContainerRef);
  private readonly authService = inject(AuthService);

  /** Se reevalúa automáticamente cada vez que cambia la sesión. */
  private readonly efecto = effect(() => {
    if (this.authService.esAdmin()) {
      this.contenedor.createEmbeddedView(this.plantilla);
    } else {
      this.contenedor.clear();
    }
  });
}
