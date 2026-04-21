export function calcularMedia(array: number[]): number | null {
  if (array.length === 0) return null;

  let suma = 0;

  for (let i = 0; i < array.length; i++) {
    suma = suma + array[i]!;
  }

  return suma / array.length;
}
export function calcularMediana(array: number[]): number | null {
  if (array.length === 0) return null;

  const ordenado = [...array].sort((a, b) => a - b);
  const mitad = Math.floor(ordenado.length / 2);

  if (ordenado.length % 2 === 0) {
    return (ordenado[mitad - 1]! + ordenado[mitad]!) / 2;
  } else {
    return ordenado[mitad]!;
  }
}
export function filtrarAtipicos(array: number[], limite: number): number[] {

  // Usamos filter para recorrer el array
  return array.filter((num) => {

    // Nos quedamos solo con los números menores o iguales al límite
    return num <= limite;

  });
}