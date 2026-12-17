import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { HistoriaClinicaService } from '../../core/services/historia-clinica.service';
import { MascotasService } from '../../core/services/mascotas.service';
import { AuthService } from '../../core/services/auth.service';
import { ConsultaRequest, HistoriaClinica, Mascota } from '../../core/models/mascota.model';
import { ErrorResponse } from '../../core/models/error.model';
import { FormatoFechaDirective } from '../../shared/directives/formato-fecha.directive';

@Component({
  imports: [FormsModule, RouterLink, FormatoFechaDirective],
  templateUrl: './historia-clinica.html',
  styleUrl: './historia-clinica.css',
})
export class HistoriaClinicaComponent implements OnInit {

  private readonly historiaService = inject(HistoriaClinicaService);
  private readonly mascotasService = inject(MascotasService);
  protected readonly authService = inject(AuthService);
  private readonly route = inject(ActivatedRoute);

  protected mascotaId!: number;
  protected mascota = signal<Mascota | null>(null);
  protected historia = signal<HistoriaClinica | null>(null);
  protected cargando = signal(true);
  protected error = signal<string | null>(null);
  protected mostrarFormulario = signal(false);

  protected nuevaConsulta: ConsultaRequest = {
    motivo: '', diagnostico: '', tratamiento: '',
  };

  ngOnInit(): void {
    this.mascotaId = Number(this.route.snapshot.paramMap.get('id'));
    this.cargarMascota();
    this.cargarHistoria();
  }

  protected cargarMascota(): void {
    this.mascotasService.buscarPorId(this.mascotaId).subscribe({
      next: mascota => this.mascota.set(mascota),
      error: (err: ErrorResponse) => this.error.set(err.mensaje),
    });
  }

  protected cargarHistoria(): void {
    this.cargando.set(true);
    this.historiaService.consultar(this.mascotaId).subscribe({
      next: historia => {
        this.historia.set(historia);
        this.cargando.set(false);
      },
      error: (err: ErrorResponse) => {
        this.error.set(err.mensaje);
        this.cargando.set(false);
      },
    });
  }

  protected registrarConsulta(): void {
    this.error.set(null);
    this.historiaService.registrarConsulta(this.mascotaId, this.nuevaConsulta).subscribe({
      next: historia => {
        this.historia.set(historia);
        this.mostrarFormulario.set(false);
        this.nuevaConsulta = { motivo: '', diagnostico: '', tratamiento: '' };
      },
      error: (err: ErrorResponse) => this.error.set(err.mensaje),
    });
  }
}
