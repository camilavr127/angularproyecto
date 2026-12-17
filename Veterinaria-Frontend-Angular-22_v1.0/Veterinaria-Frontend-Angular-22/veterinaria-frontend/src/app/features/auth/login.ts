import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { ErrorResponse } from '../../core/models/error.model';

@Component({
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  protected credenciales = { username: '', password: '' };
  protected cargando = signal(false);
  protected error = signal<string | null>(null);

  protected iniciarSesion(): void {
    this.cargando.set(true);
    this.error.set(null);

    this.authService.login(this.credenciales).subscribe({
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
