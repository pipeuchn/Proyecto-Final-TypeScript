# Ejercicio 5: Procesador de archivos de notas

**Nivel 5 de 5** · Aprendizaje esperado: asincronía (`async/await`), bibliotecas, manejo de errores e integración con el sistema de archivos.

## Enunciado

Las notas de un curso están guardadas en un archivo de texto, **una nota por línea**. Escribe un programa en TypeScript que lea el archivo, valide su contenido y muestre un resumen con la cantidad de notas, el promedio, la nota mínima, la nota máxima y los aprobados (4.0 o más). Si el archivo no existe o tiene datos mal escritos, el programa no debe caerse: debe mostrar un mensaje de error claro.

## Conocimientos previos

Lo del [Ejercicio 1](../ejercicio01/README.md) (puedes copiar sus funciones de cálculo), más `async/await`, `try/catch` y la biblioteca estándar de Node `node:fs/promises`.

## Requerimientos y restricciones

- Implementa `leerNotas(ruta: string): Promise<number[]>`, que lee el archivo con `readFile` de `node:fs/promises` y devuelve las notas. No uses `readFileSync`.
- Las líneas vacías se ignoran. Una línea es **inválida** si no es un número o si está fuera del rango 1.0 a 7.0.
- Los errores se manejan con `throw new Error(...)` dentro de `leerNotas` y con `try/catch` en la función principal `main(ruta)`, que es `async`.
- Mensajes de error exactos: `Error: no se pudo leer el archivo '<ruta>'.` y `Error: línea <n> inválida: '<texto>'.` (con `n` contando desde 1). Si el archivo no tiene notas, muestra `No hay notas para analizar.`
- Todo va en `ejercicio5.ts`.

## Entrada y salida

**Entrada:** la ruta de un archivo de texto con una nota por línea.

**Salida:** el resumen con este formato, o el mensaje de error que corresponda:

```
Cantidad de notas: <n>
Promedio: <2 decimales>
Nota mínima: <1 decimal>
Nota máxima: <1 decimal>
Aprobados: <cantidad>
```

## Casos de prueba

Crea los archivos en la carpeta `Ejercicios/ejercicio05` y ejecuta desde la raíz del repositorio, usando rutas como `Ejercicios/ejercicio05/notas1.txt`.

| N.º | Archivo | Resultado esperado |
| --- | --- | --- |
| 1 | `notas1.txt` con las líneas `5.5`, `4.0`, `3.2`, `6.8`, una línea vacía, `7.0` y `2.5` | Cantidad 6 · Promedio 4.83 · Mínima 2.5 · Máxima 7.0 · Aprobados 4 |
| 2 | `no_existe.txt` (el archivo no está) | `Error: no se pudo leer el archivo 'Ejercicios/ejercicio05/no_existe.txt'.` |
| 3 | `notas3.txt` con las líneas `5.5`, `abc`, `6.0` | `Error: línea 2 inválida: 'abc'.` |
| 4 | `notas4.txt` con las líneas `5.5`, `8.5` | `Error: línea 2 inválida: '8.5'.` |
| 5 | `notas5.txt` vacío | `No hay notas para analizar.` |

## Pistas

- Importa con `import { readFile } from 'node:fs/promises';` y lee con `const texto = await readFile(ruta, 'utf-8');`. Como el archivo tiene un `import`, puedes usar `await` al nivel principal para llamar a `main`.
- Envuelve solo el `readFile` en su propio `try/catch` para lanzar el mensaje de «no se pudo leer»; así no se confunde con los errores de línea inválida.
- `texto.split('\n')` separa las líneas. Usa `.trim()` en cada una (así también funcionan los archivos con saltos de línea de Windows) y recórrelas con un ciclo por índice, para poder informar el número de línea.
- `Number('abc')` da `NaN`; compruébalo con `Number.isNaN`. Ojo: `Number('')` da `0`, por eso las líneas vacías se descartan antes.
- En un `catch (error)`, el tipo de `error` es `unknown`: usa `error instanceof Error ? error.message : String(error)`.

## Solución de referencia (pseudocódigo)

```
FUNCIÓN ASÍNCRONA leerNotas(ruta)
    INTENTAR
        texto ← ESPERAR leerArchivo(ruta)
    SI FALLA
        LANZAR ERROR "no se pudo leer el archivo '" + ruta + "'"

    notas ← lista vacía
    lineas ← separar(texto, salto de línea)
    PARA i DESDE 0 HASTA cantidad(lineas) - 1:
        linea ← quitarEspacios(lineas[i])
        SI linea = "" ENTONCES CONTINUAR
        nota ← convertirANúmero(linea)
        SI nota no es número O nota < 1.0 O nota > 7.0 ENTONCES
            LANZAR ERROR "línea " + (i + 1) + " inválida: '" + linea + "'"
        agregar nota a notas
    RETORNAR notas

FUNCIÓN ASÍNCRONA main(ruta)
    INTENTAR
        notas ← ESPERAR leerNotas(ruta)
        SI cantidad(notas) = 0 ENTONCES
            MOSTRAR "No hay notas para analizar."
        SINO
            MOSTRAR cantidad, promedio, mínima, máxima y aprobados
                    (con las funciones del Ejercicio 1)
    SI FALLA CON error
        MOSTRAR "Error: " + mensaje de error + "."
```

Solución en código: [`Soluciones/solucion05/`](../../Soluciones/solucion05/) · Ejecución: `node Soluciones/solucion05/ejercicio5.ts` (requisitos en el [README principal](../../README.md)).
