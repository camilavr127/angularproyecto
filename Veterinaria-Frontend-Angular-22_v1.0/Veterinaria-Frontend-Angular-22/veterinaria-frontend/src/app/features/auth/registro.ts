import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { ErrorResponse } from '../../core/models/error.model';

@Component({
  imports: [FormsModule, RouterLink],
  templateUrl: './registro.html',
  styleUrl: './registro.css',
})
export class Registro {

  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  protected datos = { username: '', password: '', confirmacion: '' };
  protected cargando = signal(false);
  protected error = signal<string | null>(null);

  protected registrarse(): void {
    if (this.datos.password !== this.datos.confirmacion) {
      this.error.set('Las contraseñas no coinciden.');
      return;
    }
    this.cargando.set(true);
    this.error.set(null);

    this.authService.registro({
      username: this.datos.username,
      password: this.datos.password,
    }).subscribe({
      next: () => {
        this.cargando.set(false);
        this.router.navigateByUrl('/duenos');
      },
      error: (err: ErrorResponse) => {
        this.cargando.set(false);
        this.error.set(err.mensaje);
      },
    });
  }
}
