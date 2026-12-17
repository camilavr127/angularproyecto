import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DuenosService } from '../../core/services/duenos.service';
import { AuthService } from '../../core/services/auth.service';
import { Dueno } from '../../core/models/dueno.model';
import { ErrorResponse } from '../../core/models/error.model';
import { ResaltarDirective } from '../../shared/directives/resaltar.directive';
import { SoloAdminDirective } from '../../shared/directives/solo-admin.directive';

@Component({
  imports: [RouterLink, ResaltarDirective, SoloAdminDirective],
  templateUrl: './lista-duenos.html',
  styleUrl: './lista-duenos.css',
})
export class ListaDuenos implements OnInit {

  private readonly duenosService = inject(DuenosService);
  protected readonly authService = inject(AuthService);

  protected duenos = signal<Dueno[]>([]);
  protected cargando = signal(true);
  protected error = signal<string | null>(null);

  ngOnInit(): void {
    this.cargar();
  }

  protected cargar(): void {
    this.cargando.set(true);
    this.error.set(null);
    this.duenosService.listar().subscribe({
      next: lista => {
        this.duenos.set(lista);
        this.cargando.set(false);
      },
      error: (err: ErrorResponse) => {
        this.error.set(err.mensaje);
        this.cargando.set(false);
      },
    });
  }

  protected eliminar(dueno: Dueno): void {
    if (!confirm(`¿Eliminar al dueño ${dueno.nombre}?`)) {
      return;
    }
    this.duenosService.eliminar(dueno.id).subscribe({
      next: () => this.cargar(),
      error: (err: ErrorResponse) => this.error.set(err.mensaje),
    });
  }
}
