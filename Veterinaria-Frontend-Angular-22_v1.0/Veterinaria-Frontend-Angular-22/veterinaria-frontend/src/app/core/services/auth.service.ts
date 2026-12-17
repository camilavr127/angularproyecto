import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { API_URL } from '../config/api.config';
import { AuthResponse, LoginRequest, RegistroRequest, UsuarioSesion } from '../models/auth.model';

const CLAVE_SESION = 'veterinaria_sesion';

/**
 * Capa de servicio de autenticación.
 * Mantiene la sesión como una señal reactiva para que toda la UI
 * responda a los cambios de estado (login, logout, rol).
 */
@Injectable({ providedIn: 'root' })
export class AuthService {

  private readonly http = inject(HttpClient);

  /** Señal con la sesión actual, o null si no hay nadie autenticado. */
  readonly sesion = signal<UsuarioSesion | null>(this.leerSesionGuardada());

  /** Derivada reactiva: ¿hay un usuario autenticado? */
  readonly autenticado = computed(() => this.sesion() !== null);

  /** Derivada reactiva: ¿el usuario autenticado es administrador? */
  readonly esAdmin = computed(() => this.sesion()?.rol === 'ROLE_ADMIN');

  get token(): string | null {
    return this.sesion()?.token ?? null;
  }

  login(credenciales: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${API_URL}/auth/login`, credenciales)
      .pipe(tap(respuesta => this.guardarSesion(respuesta)));
  }

  registro(datos: RegistroRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${API_URL}/auth/registro`, datos)
      .pipe(tap(respuesta => this.guardarSesion(respuesta)));
  }

  logout(): void {
    localStorage.removeItem(CLAVE_SESION);
    this.sesion.set(null);
  }

  private guardarSesion(respuesta: AuthResponse): void {
    const sesion: UsuarioSesion = {
      username: respuesta.username,
      rol: respuesta.rol,
      token: respuesta.token,
    };
    localStorage.setItem(CLAVE_SESION, JSON.stringify(sesion));
    this.sesion.set(sesion);
  }

  private leerSesionGuardada(): UsuarioSesion | null {
    const guardada = localStorage.getItem(CLAVE_SESION);
    return guardada ? JSON.parse(guardada) as UsuarioSesion : null;
  }
}
