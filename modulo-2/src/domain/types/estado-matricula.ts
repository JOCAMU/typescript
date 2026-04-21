// Importamos Asignatura porque la vamos a usar
import { Asignatura } from "./asignatura";

// Estado 1: matrícula activa
export interface MatriculaActiva {

  // Propiedad discriminante (CLAVE)
  tipo: "ACTIVA";

  // Lista de asignaturas en las que está matriculado
  asignaturas: Asignatura[];

}

// Estado 2: matrícula suspendida
export interface MatriculaSuspendida {

  // Propiedad discriminante
  tipo: "SUSPENDIDA";

  // Motivo de la suspensión
  motivo: string;

}

// Estado 3: matrícula finalizada
export interface MatriculaFinalizada {

  // Propiedad discriminante
  tipo: "FINALIZADA";

  // Nota media del estudiante
  notaMedia: number;

}

// Unión discriminada (aquí está la magia)
export type EstadoMatricula =
  | MatriculaActiva
  | MatriculaSuspendida
  | MatriculaFinalizada;