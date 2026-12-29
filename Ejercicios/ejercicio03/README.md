# Ejercicio 3: Contador de palabras

**Nivel 3 de 5** · Aprendizaje esperado: colecciones, `Map` y `Set`.

## Enunciado

Escribe un programa en TypeScript que reciba un texto y muestre **cuántas veces aparece cada palabra** y cuántas palabras distintas hay. No debe distinguir mayúsculas de minúsculas, debe ignorar los signos de puntuación y debe saltarse las palabras de un conjunto de palabras ignoradas (artículos y conectores).

## Conocimientos previos

Lo del [Ejercicio 2](../ejercicio02/README.md), más `Map` y `Set` (documentación de MDN: [Keyed collections](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Keyed_collections)) y los métodos de texto `toLowerCase`, `replace` y `split`.

## Requerimientos y restricciones

- El conjunto de palabras ignoradas es un `Set<string>` con: `el`, `la`, `de` y `y`.
- Implementa, con tipos declarados:
  - `obtenerPalabras(texto): string[]`: pasa a minúsculas, quita `. , ; : ! ? ¡ ¿`, separa por espacios y descarta los vacíos y las ignoradas.
  - `contarPalabras(palabras): Map<string, number>`: cuenta cuántas veces aparece cada palabra.
- Guarda los conteos en un `Map`; **no uses un objeto literal** como diccionario. Todo va en `ejercicio3.ts`.
- Si no queda ninguna palabra, muestra `No hay palabras para contar.`

## Entrada y salida

**Entrada:** un texto (`string`) definido en el programa.

**Salida:** una línea por palabra, en el orden de su primera aparición, y dos totales:

```
<palabra>: <veces>
Palabras contadas: <total>
Palabras distintas: <distintas>
```

## Casos de prueba

| N.º | Texto | Salida esperada |
| --- | --- | --- |
| 1 | `'Hola mundo hola'` | `hola: 2`, `mundo: 1`, Palabras contadas: 3, Palabras distintas: 2 |
| 2 | `'El gato y el perro, el gato.'` | `gato: 2`, `perro: 1`, Palabras contadas: 3, Palabras distintas: 2 |
| 3 | `'¡Hola, HOLA... hola!'` | `hola: 3`, Palabras contadas: 3, Palabras distintas: 1 |
| 4 | `''` (o `'el de la'`) | `No hay palabras para contar.` |

## Pistas

- `texto.toLowerCase().replace(/[.,;:!?¡¿]/g, '')` pasa a minúsculas y quita la puntuación; luego `.split(' ')` separa las palabras. Si hay varios espacios seguidos aparecen textos vacíos (`''`): descártalos.
- `conjunto.has(palabra)` dice si una palabra está en el `Set`.
- Para contar: `conteo.set(palabra, (conteo.get(palabra) ?? 0) + 1)`. El operador `??` entrega `0` cuando la palabra aún no está en el `Map`.
- Un `Map` recorre sus entradas en orden de inserción: `for (const [palabra, veces] of conteo)`. Las palabras distintas son `conteo.size`.

## Solución de referencia (pseudocódigo)

```
ignoradas ← conjunto {"el", "la", "de", "y"}

FUNCIÓN obtenerPalabras(texto)
    limpio ← texto en minúsculas, sin signos de puntuación
    resultado ← lista vacía
    PARA CADA palabra EN separar(limpio, " "):
        SI palabra ≠ "" Y palabra NO está en ignoradas ENTONCES
            agregar palabra a resultado
    RETORNAR resultado

FUNCIÓN contarPalabras(palabras)
    conteo ← mapa vacío
    PARA CADA palabra EN palabras:
        SI palabra está en conteo ENTONCES
            conteo[palabra] ← conteo[palabra] + 1
        SINO
            conteo[palabra] ← 1
    RETORNAR conteo

PROGRAMA PRINCIPAL
    palabras ← obtenerPalabras(texto)
    SI cantidad(palabras) = 0 ENTONCES
        MOSTRAR "No hay palabras para contar."
    SINO
        conteo ← contarPalabras(palabras)
        PARA CADA (palabra, veces) EN conteo: MOSTRAR palabra + ": " + veces
        MOSTRAR "Palabras contadas: " + cantidad(palabras)
        MOSTRAR "Palabras distintas: " + tamaño(conteo)
```

Solución en código: [`Soluciones/solucion03/`](../../Soluciones/solucion03/) · Ejecución: `node Soluciones/solucion03/ejercicio3.ts` (requisitos en el [README principal](../../README.md)).
