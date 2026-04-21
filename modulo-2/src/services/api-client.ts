export function obtenerRecurso<T>(endpoint: string): Promise<T> {

  return new Promise((resolve) => {

    setTimeout(() => {

      let data: any;

      // 👇 según lo que pidas (endpoint), devolvemos cosas distintas
      if (endpoint === "/numero") {
        data = 42;
      } 
      else if (endpoint === "/texto") {
        data = "Hola mundo";
      } 
      else {
        data = { mensaje: "No encontrado" };
      }

      resolve(data);

    }, 1000);

  });
}