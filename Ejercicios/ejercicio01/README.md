# Ejercicio 1: Estadísticas de notas

**Nivel 1 de 5** · Aprendizaje esperado: tipos de datos, variables y operaciones.

## Enunciado

Una profesora guarda las notas de su curso en una lista (de 1.0 a 7.0; se aprueba con **4.0 o más**). Escribe un programa en TypeScript que muestre la cantidad de notas, el promedio, la nota mínima, la nota máxima, los aprobados, los reprobados y el porcentaje de aprobación. Si la lista está vacía, debe avisarlo.

## Conocimientos previos

Variables (`const`, `let`), `number[]`, funciones con tipos, `for...of`, `if/else` y `toFixed`. Todo esto aparece en el [Ejemplo 1](../../Ejemplos/ejemplo01/README.md).

## Requerimientos y restricciones

- Las notas se definen en el programa, en una variable `number[]`.
- Cada cálculo (promedio, mínima, máxima y aprobados) va en **una función propia**, con tipos en parámetros y retorno.
- Calcula promedio, mínima y máxima **con ciclos**: no uses `Math.min`, `Math.max` ni `reduce`.
- Puedes suponer que todas las notas están entre 1.0 y 7.0. Todo va en `ejercicio1.ts`.

## Entrada y salida

**Entrada:** un arreglo de notas, por ejemplo `[5.5, 4.0, 3.2, 6.8, 7.0, 2.5]`.

**Salida:** con este formato exacto:

```
Cantidad de notas: <n>
Promedio: <2 decimales>
Nota mínima: <1 decimal>
Nota máxima: <1 decimal>
Aprobados: <cantidad>
Reprobados: <cantidad>
Porcentaje de aprobación: <1 decimal>%
```

Si la lista está vacía, solo se muestra `No hay notas para analizar.`

## Casos de prueba

| N.º | Entrada | Salida esperada |
| --- | --- | --- |
| 1 | `[5.5, 4.0, 3.2, 6.8, 7.0, 2.5]` | 6 notas · Promedio 4.83 · Mínima 2.5 · Máxima 7.0 · Aprobados 4 · Reprobados 2 · 66.7% |
| 2 | `[3.9, 2.0, 1.0, 3.5]` | 4 notas · Promedio 2.60 · Mínima 1.0 · Máxima 3.9 · Aprobados 0 · Reprobados 4 · 0.0% |
| 3 | `[4.0]` (borde: justo en el límite) | 1 nota · Promedio 4.00 · Mínima 4.0 · Máxima 4.0 · Aprobados 1 · Reprobados 0 · 100.0% |
| 4 | `[]` | `No hay notas para analizar.` |

## Pistas

- El promedio se calcula como en el [Ejemplo 1](../../Ejemplos/ejemplo01/estadisticas.ts). Para la mínima, parte con la primera nota como candidata y reemplázala si encuentras una menor (la máxima es igual, al revés).
- Para los aprobados, usa un contador que parte en 0. Los reprobados son el total menos los aprobados.
- Revisa la lista vacía **antes** de llamar a las funciones: sin notas, la mínima y la máxima no tienen de dónde partir.
- `numero.toFixed(2)` da el número como texto con 2 decimales.

## Solución de referencia (pseudocódigo)

```
FUNCIÓN promedio(notas)
    suma ← 0
    PARA CADA nota EN notas: suma ← suma + nota
    RETORNAR suma / cantidad(notas)

FUNCIÓN minima(notas)
    menor ← notas[0]
    PARA CADA nota EN notas:
        SI nota < menor ENTONCES menor ← nota
    RETORNAR menor

FUNCIÓN maxima(notas)        // igual que minima, con nota > mayor

FUNCIÓN contarAprobados(notas)
    cuenta ← 0
    PARA CADA nota EN notas:
        SI nota >= 4.0 ENTONCES cuenta ← cuenta + 1
    RETORNAR cuenta

PROGRAMA PRINCIPAL
    SI cantidad(notas) = 0 ENTONCES
        MOSTRAR "No hay notas para analizar."
    SINO
        aprobados ← contarAprobados(notas)
        porcentaje ← aprobados / cantidad(notas) * 100
        MOSTRAR cantidad, promedio, minima, maxima,
                aprobados, cantidad - aprobados y porcentaje
```

Solución en código: [`Soluciones/solucion01/`](../../Soluciones/solucion01/) · Ejecución: `node Soluciones/solucion01/ejercicio1.ts` (requisitos en el [README principal](../../README.md)).
