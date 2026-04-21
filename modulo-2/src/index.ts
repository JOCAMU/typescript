// Importamos la función
import { generarReporte } from "./domain/generar-reporte";
import { EstadoMatricula } from "./domain/types/estado-matricula";

// Creamos ejemplos de estados

const activa:EstadoMatricula = {
  tipo: "ACTIVA",
  asignaturas: [
    { id: "A1", nombre: "Programación", creditos: 6, profesor: "Juan" }
  ]
};

const suspendida:EstadoMatricula = {
  tipo: "SUSPENDIDA",
  motivo: "Impago"
};

const finalizada:EstadoMatricula = {
  tipo: "FINALIZADA",
  notaMedia: 8
};

// Probamos la función

console.log(generarReporte(activa));
console.log(generarReporte(suspendida));
console.log(generarReporte(finalizada));

// 👇 importa la función
import { obtenerRecurso } from "./services/api-client";

// 👇 prueba simple con number
obtenerRecurso<number>("/numero").then((resultado) => {
  console.log("Resultado número:", resultado);  
});

obtenerRecurso<number>("/numero").then((res) => {
  console.log("Número:", res.datos);
});

obtenerRecurso<string>("/texto").then((res) => {
  console.log("Texto:", res.datos);
});

 obtenerRecurso<string>("/no existe").then((res) => {
  console.log("Texto:", res.datos)})