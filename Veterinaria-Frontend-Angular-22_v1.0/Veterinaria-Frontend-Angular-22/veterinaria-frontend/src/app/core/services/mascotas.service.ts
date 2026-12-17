import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_URL } from '../config/api.config';
import { Mascota, MascotaRequest } from '../models/mascota.model';

@Injectable({ providedIn: 'root' })
export class MascotasService {

  private readonly http = inject(HttpClient);
  private readonly url = `${API_URL}/mascotas`;

  listar(): Observable<Mascota[]> {
    return this.http.get<Mascota[]>(this.url);
  }

  buscarPorId(id: number): Observable<Mascota> {
    return this.http.get<Mascota>(`${this.url}/${id}`);
  }

  registrar(mascota: MascotaRequest): Observable<Mascota> {
    return this.http.post<Mascota>(this.url, mascota);
  }

  actualizar(id: number, mascota: MascotaRequest): Observable<Mascota> {
    return this.http.put<Mascota>(`${this.url}/${id}`, mascota);
  }

  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
