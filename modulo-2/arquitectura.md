# Arquitectura del sistema

## Modelado de datos

Se han utilizado interfaces para definir las entidades del sistema:

- Estudiante
- Asignatura

Las interfaces permiten definir la estructura de los objetos de forma clara y reutilizable.

## Unión discriminada

Se ha implementado el tipo EstadoMatricula para representar distintos estados:

- ACTIVA
- SUSPENDIDA
- FINALIZADA

Se utiliza la propiedad "tipo" para diferenciar los estados y aplicar lógica segura con switch.

## Genéricos

Se ha implementado una función genérica obtenerRecurso<T>.

Esto permite reutilizar la misma función para distintos tipos de datos:

- números
- texto
- objetos

## Simulación de API

La función devuelve una estructura estándar:

- codigoEstado
- exito
- datos

Esto simula el comportamiento de una API real.