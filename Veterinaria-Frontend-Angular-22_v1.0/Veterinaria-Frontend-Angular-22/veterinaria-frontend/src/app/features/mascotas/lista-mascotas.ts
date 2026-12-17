import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MascotasService } from '../../core/services/mascotas.service';
import { AuthService } from '../../core/services/auth.service';
import { Mascota } from '../../core/models/mascota.model';
import { ErrorResponse } from '../../core/models/error.model';
import { ResaltarDirective } from '../../shared/directives/resaltar.directive';
import { SoloAdminDirective } from '../../shared/directives/solo-admin.directive';

@Component({
  imports: [RouterLink, ResaltarDirective, SoloAdminDirective],
  templateUrl: './lista-mascotas.html',
  styleUrl: './lista-mascotas.css',
})
export class ListaMascotas implements OnInit {

  private readonly mascotasService = inject(MascotasService);
  protected readonly authService = inject(AuthService);

  protected mascotas = signal<Mascota[]>([]);
  protected cargando = signal(true);
  protected error = signal<string | null>(null);

  ngOnInit(): void {
    this.cargar();
  }

  protected cargar(): void {
    this.cargando.set(true);
    this.error.set(null);
    this.mascotasService.listar().subscribe({
      next: lista => {
        this.mascotas.set(lista);
        this.cargando.set(false);
      },
      error: (err: ErrorResponse) => {
        this.error.set(err.mensaje);
        this.cargando.set(false);
      },
    });
  }

  protected eliminar(mascota: Mascota): void {
    if (!confirm(`¿Eliminar a la mascota ${mascota.nombre}?`)) {
      return;
    }
    this.mascotasService.eliminar(mascota.id).subscribe({
      next: () => this.cargar(),
      error: (err: ErrorResponse) => this.error.set(err.mensaje),
    });
  }
}
