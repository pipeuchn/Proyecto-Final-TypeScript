# Ejercicio 2: Procesador de registros de estudiantes

**Nivel 2 de 5** · Aprendizaje esperado: funciones, `interface` y arreglos de objetos.

## Enunciado

Una profesora registra, de cada estudiante, su **nombre** y su lista de **notas** (1.0 a 7.0; se aprueba con 4.0 o más). Escribe un programa que permita agregar estudiantes, buscarlos por nombre, calcular su promedio y mostrar un resumen del curso.

## Conocimientos previos

Lo del [Ejercicio 1](../ejercicio01/README.md), más `interface` (ver [Ejemplo 2](../../Ejemplos/ejemplo02/README.md)), arreglos de objetos con `push` y el tipo `Estudiante | undefined` (ver [Ejemplo 5](../../Ejemplos/ejemplo05/README.md)).

## Requerimientos y restricciones

- Define `interface Estudiante` con `nombre` (texto) y `notas` (`number[]`). El registro es un `Estudiante[]` que parte vacío.
- Implementa, con tipos declarados:
  - `agregarEstudiante(registro, nombre, notas)`: lo agrega y devuelve `true`; si ya existe ese nombre, no lo agrega y devuelve `false`.
  - `buscarPorNombre(registro, nombre)`: devuelve el estudiante o `undefined` (distingue mayúsculas).
  - `promedioEstudiante(estudiante)`: devuelve su promedio, o `0` si no tiene notas.
  - `mostrarResumen(registro)`: una línea por estudiante.
- Usa solo `interface` y funciones (**sin clases**) y recorre con `for...of` (**sin** `find`, `filter`, `map` ni `reduce`). Todo va en `ejercicio2.ts`.

## Entrada y salida

**Entrada:** el registro, construido con llamadas a `agregarEstudiante`.

**Salida de `mostrarResumen`**, en el orden en que se agregaron:

```
<nombre>: promedio <2 decimales> - <Aprobado o Reprobado>
<nombre>: sin notas
```

## Casos de prueba

Cada caso parte del registro que dejó el anterior.

| N.º | Acciones | Resultado esperado |
| --- | --- | --- |
| 1 | Agregar `'Ana'` con `[6.0, 5.5, 7.0]`, `'Luis'` con `[3.0, 4.5, 3.5]` y `'Camila'` con `[]` | Las tres llamadas devuelven `true`; el registro queda con 3 estudiantes |
| 2 | Agregar otra vez `'Ana'` con `[4.0]` | Devuelve `false`; el registro sigue con 3 y las notas de Ana no cambian |
| 3 | Buscar `'Luis'` y buscar `'Pedro'` | `'Luis'`: el estudiante con notas 3.0, 4.5 y 3.5. `'Pedro'`: `undefined` |
| 4 | `mostrarResumen(registro)` | `Ana: promedio 6.17 - Aprobado`<br>`Luis: promedio 3.67 - Reprobado`<br>`Camila: sin notas` |

## Pistas

- Empieza por `buscarPorNombre`: recorre el registro y devuelve el estudiante apenas lo encuentres; si el ciclo termina, devuelve `undefined`.
- `agregarEstudiante` usa `buscarPorNombre` para detectar duplicados y luego `registro.push({ nombre, notas })`.
- Los arreglos se pasan **por referencia**: el `push` dentro de la función modifica el mismo arreglo que declaraste afuera.
- Reutiliza el `promedio` del ejercicio 1 (cópialo o impórtalo de un módulo), pero revisa antes si no hay notas: dividir por cero da `NaN`.

## Solución de referencia (pseudocódigo)

```
TIPO Estudiante: nombre (texto), notas (lista de números)

FUNCIÓN buscarPorNombre(registro, nombre)
    PARA CADA estudiante EN registro:
        SI estudiante.nombre = nombre ENTONCES RETORNAR estudiante
    RETORNAR nada

FUNCIÓN agregarEstudiante(registro, nombre, notas)
    SI buscarPorNombre(registro, nombre) existe ENTONCES RETORNAR falso
    agregar Estudiante(nombre, notas) al final de registro
    RETORNAR verdadero

FUNCIÓN promedioEstudiante(estudiante)
    SI cantidad(estudiante.notas) = 0 ENTONCES RETORNAR 0
    suma ← 0
    PARA CADA nota EN estudiante.notas: suma ← suma + nota
    RETORNAR suma / cantidad(estudiante.notas)

FUNCIÓN mostrarResumen(registro)
    PARA CADA estudiante EN registro:
        SI cantidad(estudiante.notas) = 0 ENTONCES
            MOSTRAR estudiante.nombre + ": sin notas"
        SINO
            prom ← promedioEstudiante(estudiante)
            estado ← "Aprobado" si prom >= 4.0, si no "Reprobado"
            MOSTRAR nombre + ": promedio " + prom (2 decimales) + " - " + estado
```

Solución en código: [`Soluciones/solucion02/`](../../Soluciones/solucion02/) · Ejecución: `node Soluciones/solucion02/ejercicio2.ts` (requisitos en el [README principal](../../README.md)).
