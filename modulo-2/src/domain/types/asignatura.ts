// Definimos la interface Asignatura
export interface Asignatura {

  // ID único de la asignatura
  readonly id: string;

  // Nombre de la asignatura
  nombre: string;

  // Número de créditos (ej: 6 ECTS)
  creditos: number;

  // Nombre del profesor
  profesor: string;

}