// Importamos las funciones que has creado
import { calcularMedia, calcularMediana, filtrarAtipicos } from "./math-utils.js";

// Creamos un array de prueba
const datos: number[] = [10, 20, 30, 1000];

// Probamos la media
const media = calcularMedia(datos);
console.log("Media:", media);

// Probamos la mediana
const mediana = calcularMediana(datos);
console.log("Mediana:", mediana);

// Probamos el filtro de atípicos
const filtrados = filtrarAtipicos(datos, 100);
console.log("Filtrados:", filtrados);

// Caso 1: array vacío
const vacio: number[] = [];

console.log("Media vacío:", calcularMedia(vacio));
console.log("Mediana vacío:", calcularMediana(vacio));

// Caso 2: números negativos
const negativos = [-10, -5, 0, 5, 10];

console.log("Media negativos:", calcularMedia(negativos));
console.log("Mediana negativos:", calcularMediana(negativos));

// Caso 3: todos grandes
const grandes = [500, 600, 700];

console.log("Filtrar grandes:", filtrarAtipicos(grandes, 100));