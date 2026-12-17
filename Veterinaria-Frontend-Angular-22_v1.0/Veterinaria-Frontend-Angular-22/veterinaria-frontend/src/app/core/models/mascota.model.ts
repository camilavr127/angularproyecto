export interface Mascota {
  id: number;
  nombre: string;
  especie: string;
  raza: string;
  fechaNacimiento: string;
  duenoId: number;
  duenoNombre: string;
}

export interface MascotaRequest {
  nombre: string;
  especie: string;
  raza: string;
  fechaNacimiento: string;
  duenoId: number;
}

export interface ConsultaRequest {
  motivo: string;
  diagnostico: string;
  tratamiento: string;
}

export interface Consulta {
  fecha: string;
  motivo: string;
  diagnostico: string;
  tratamiento: string;
}

export interface HistoriaClinica {
  id: string;
  mascotaId: number;
  consultas: Consulta[];
}
