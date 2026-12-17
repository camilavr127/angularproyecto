/** Respuesta del backend al registrarse o iniciar sesión. */
export interface AuthResponse {
  token: string;
  tipo: string;
  username: string;
  rol: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface RegistroRequest {
  username: string;
  password: string;
}

/** Sesión del usuario autenticado guardada en el navegador. */
export interface UsuarioSesion {
  username: string;
  rol: string;
  token: string;
}
