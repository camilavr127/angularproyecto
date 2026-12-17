import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_URL } from '../config/api.config';
import { Dueno, DuenoRequest } from '../models/dueno.model';

@Injectable({ providedIn: 'root' })
export class DuenosService {

  private readonly http = inject(HttpClient);
  private readonly url = `${API_URL}/duenos`;

  listar(): Observable<Dueno[]> {
    return this.http.get<Dueno[]>(this.url);
  }

  buscarPorId(id: number): Observable<Dueno> {
    return this.http.get<Dueno>(`${this.url}/${id}`);
  }

  registrar(dueno: DuenoRequest): Observable<Dueno> {
    return this.http.post<Dueno>(this.url, dueno);
  }

  actualizar(id: number, dueno: DuenoRequest): Observable<Dueno> {
    return this.http.put<Dueno>(`${this.url}/${id}`, dueno);
  }

  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
