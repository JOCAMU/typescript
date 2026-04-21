// Definimos una interface llamada Estudiante
export interface Estudiante {

  // ID único del estudiante
  // readonly → no se puede modificar después
  readonly id: string;

  // Nombre completo del estudiante
  nombre: string;

  // Edad del estudiante
  edad: number;

  // Carrera que está estudiando
  carrera: string;

  // Lista de asignaturas (array de strings)
  asignaturas: string[];

}