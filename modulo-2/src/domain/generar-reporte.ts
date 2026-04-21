// Importamos el tipo unión que ya creaste
import { EstadoMatricula } from "./types/estado-matricula";

// Función que recibe un estado y devuelve un texto
export function generarReporte(estado: EstadoMatricula): string {

  // Usamos switch sobre la propiedad discriminante "tipo"
  switch (estado.tipo) {

    case "ACTIVA":
      // Aquí TypeScript sabe que es MatriculaActiva
      // → existe estado.asignaturas
      return `Matrícula activa con ${estado.asignaturas.length} asignaturas`;

    case "SUSPENDIDA":
      // Aquí sabe que es MatriculaSuspendida
      // → existe estado.motivo
      return `Matrícula suspendida por: ${estado.motivo}`;

    case "FINALIZADA":
      // Aquí sabe que es MatriculaFinalizada
      // → existe estado.notaMedia
      return `Matrícula finalizada con nota media: ${estado.notaMedia}`;

    default:
      // Esto es por seguridad (no debería ocurrir)
      return "Estado desconocido";
  }
}