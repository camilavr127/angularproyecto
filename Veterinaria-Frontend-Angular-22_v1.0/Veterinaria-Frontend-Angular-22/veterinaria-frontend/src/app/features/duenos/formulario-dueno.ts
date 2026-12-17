import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { DuenosService } from '../../core/services/duenos.service';
import { DuenoRequest } from '../../core/models/dueno.model';
import { ErrorResponse } from '../../core/models/error.model';

/**
 * Formulario reutilizado para crear y editar dueños: cuando la ruta
 * trae un :id, carga el dueño y hace PUT; si no, hace POST.
 */
@Component({
  imports: [FormsModule, RouterLink],
  templateUrl: './formulario-dueno.html',
  styleUrl: './formulario-dueno.css',
})
export class FormularioDueno implements OnInit {

  private readonly duenosService = inject(DuenosService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  protected idEdicion: number | null = null;
  protected dueno: DuenoRequest = { nombre: '', telefono: '', email: '' };
  protected titulo = signal('Nuevo dueño');
  protected cargando = signal(false);
  protected error = signal<string | null>(null);

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.idEdicion = Number(id);
      this.titulo.set('Editar dueño');
      this.duenosService.buscarPorId(this.idEdicion).subscribe({
        next: dueno => {
          this.dueno = {
            nombre: dueno.nombre,
            telefono: dueno.telefono,
            email: dueno.email,
          };
        },
        error: (err: ErrorResponse) => this.error.set(err.mensaje),
      });
    }
  }

  protected guardar(): void {
    this.cargando.set(true);
    this.error.set(null);

    const peticion = this.idEdicion === null
      ? this.duenosService.registrar(this.dueno)
      : this.duenosService.actualizar(this.idEdicion, this.dueno);

    peticion.subscribe({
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
