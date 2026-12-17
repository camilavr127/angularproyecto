/** Formato uniforme de error devuelto por el backend. */
export interface ErrorResponse {
  fechaHora: string;
  estado: number;
  error: string;
  mensaje: string;
}
