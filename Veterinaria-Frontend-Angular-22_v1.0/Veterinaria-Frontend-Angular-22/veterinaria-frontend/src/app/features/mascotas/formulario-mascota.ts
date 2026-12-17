import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MascotasService } from '../../core/services/mascotas.service';
import { DuenosService } from '../../core/services/duenos.service';
import { Dueno } from '../../core/models/dueno.model';
import { MascotaRequest } from '../../core/models/mascota.model';
import { ErrorResponse } from '../../core/models/error.model';

@Component({
  imports: [FormsModule, RouterLink],
  templateUrl: './formulario-mascota.html',
  styleUrl: './formulario-mascota.css',
})
export class FormularioMascota implements OnInit {

  private readonly mascotasService = inject(MascotasService);
  private readonly duenosService = inject(DuenosService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  protected idEdicion: number | null = null;
  protected mascota: MascotaRequest = {
    nombre: '', especie: '', raza: '', fechaNacimiento: '', duenoId: 0,
  };
  protected duenos = signal<Dueno[]>([]);
  protected titulo = signal('Nueva mascota');
  protected cargando = signal(false);
  protected error = signal<string | null>(null);

  ngOnInit(): void {
    this.cargarDuenos();

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.idEdicion = Number(id);
      this.titulo.set('Editar mascota');
      this.mascotasService.buscarPorId(this.idEdicion).subscribe({
        next: mascota => {
          this.mascota = {
            nombre: mascota.nombre,
            especie: mascota.especie,
            raza: mascota.raza,
            fechaNacimiento: mascota.fechaNacimiento,
            duenoId: mascota.duenoId,
          };
        },
        error: (err: ErrorResponse) => this.error.set(err.mensaje),
      });
    }
  }

  protected cargarDuenos(): void {
    this.duenosService.listar().subscribe({
      next: lista => this.duenos.set(lista),
      error: (err: ErrorResponse) => this.error.set(err.mensaje),
    });
  }

  protected guardar(): void {
    this.cargando.set(true);
    this.error.set(null);

    const peticion = this.idEdicion === null
      ? this.mascotasService.registrar(this.mascota)
      : this.mascotasService.actualizar(this.idEdicion, this.mascota);

    peticion.subscribe({
      next: () => {
        this.cargando.set(false);
        this.router.navigateByUrl('/mascotas');
      },
      error: (err: ErrorResponse) => {
        this.cargando.set(false);
        this.error.set(err.mensaje);
      },
    });
  }
}
