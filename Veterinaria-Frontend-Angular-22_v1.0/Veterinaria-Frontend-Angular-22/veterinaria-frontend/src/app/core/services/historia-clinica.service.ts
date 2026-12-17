import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_URL } from '../config/api.config';
import { ConsultaRequest, HistoriaClinica } from '../models/mascota.model';

/**
 * Las historias clínicas viven en MongoDB, pero el backend las expone
 * como endpoints REST sobre las mascotas.
 */
@Injectable({ providedIn: 'root' })
export class HistoriaClinicaService {

  private readonly http = inject(HttpClient);
  private readonly url = `${API_URL}/mascotas`;

  consultar(mascotaId: number): Observable<HistoriaClinica> {
    return this.http.get<HistoriaClinica>(`${this.url}/${mascotaId}/historia-clinica`);
  }

  registrarConsulta(mascotaId: number, consulta: ConsultaRequest): Observable<HistoriaClinica> {
    return this.http.post<HistoriaClinica>(`${this.url}/${mascotaId}/consultas`, consulta);
  }
}
