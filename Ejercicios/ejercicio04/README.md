# Ejercicio 4: Árbol binario de búsqueda

**Nivel 4 de 5** · Aprendizaje esperado: estructuras avanzadas y recursión.

## Enunciado

En un **árbol binario de búsqueda** (ABB), cada nodo guarda un número; los menores van al subárbol izquierdo y los mayores al derecho. Implementa en TypeScript un ABB que permita insertar valores, comprobar si un valor está y listar todos los valores de menor a mayor.

## Conocimientos previos

Lo del [Ejercicio 3](../ejercicio03/README.md), más clases (ver [Ejemplo 3](../../Ejemplos/ejemplo03/README.md)), el tipo `NodoABB | null` y recursión básica.

## Requerimientos y restricciones

- Crea `NodoABB` (con `valor`, `izq` y `der`, estos dos de tipo `NodoABB | null`) y `ABB` (con `raiz`).
- Métodos de `ABB`, con tipos declarados:
  - `insertar(valor): boolean`: inserta y devuelve `true`; si el valor ya estaba, no lo inserta y devuelve `false`.
  - `contiene(valor): boolean`: indica si el valor está en el árbol. Puedes hacerlo con un ciclo.
  - `enOrden(): number[]`: devuelve los valores de menor a mayor. Debe ser **recursivo** y no puede usar `sort`.
- Asigna las propiedades en el constructor (sin la forma abreviada `constructor(public valor: number)`), para poder ejecutar con Node. Todo va en `ejercicio4.ts`.

## Entrada y salida

**Entrada:** los valores que se insertan. **Salida:** los resultados de los métodos, mostrados con `console.log`.

## Casos de prueba

Los casos 1 y 2 usan el mismo árbol.

| N.º | Acciones | Resultado esperado |
| --- | --- | --- |
| 1 | Insertar 50, 30, 70, 20, 40, 60 y 80 | Todas devuelven `true`; `enOrden()` da `[20, 30, 40, 50, 60, 70, 80]` |
| 2 | Insertar 50 otra vez; `contiene(60)`; `contiene(65)` | `false`, `true` y `false`; el árbol no cambia |
| 3 | Árbol vacío: `enOrden()` y `contiene(1)` | `[]` y `false` |
| 4 | Árbol nuevo: insertar 1, 2, 3, 4 y 5 en ese orden | `enOrden()` da `[1, 2, 3, 4, 5]` |

## Pistas

- **`insertar`:** primero comprueba con `contiene` si el valor ya está. Para insertar, usa un método privado `insertarEn(nodo, valor)`: si el nodo es `null`, crea y devuelve el nodo nuevo; si el valor es menor, sigue por la izquierda, y si no, por la derecha. Reasigna el hijo con el resultado: `nodo.izq = this.insertarEn(nodo.izq, valor)`.
- **`contiene`:** parte en `this.raiz` y baja. Si el valor es igual al del nodo, lo encontraste; si es menor, ve a `izq`; si es mayor, a `der`. Si llegas a `null`, no está.
- **`enOrden`:** crea una lista vacía y un método privado `recorrer(nodo, resultado)`. En él: si el nodo es `null`, termina; si no, recorre el hijo izquierdo, agrega el valor del nodo y recorre el hijo derecho.
- Dibuja en papel el árbol del caso 1 y haz a mano el recorrido: verás por qué sale ordenado.

## Solución de referencia (pseudocódigo)

```
CLASE NodoABB
    valor
    izq ← nada
    der ← nada

CLASE ABB
    raiz ← nada

    MÉTODO insertar(valor)
        SI contiene(valor) ENTONCES RETORNAR falso
        raiz ← insertarEn(raiz, valor)
        RETORNAR verdadero

    MÉTODO insertarEn(nodo, valor)
        SI nodo = nada ENTONCES RETORNAR nuevo NodoABB(valor)
        SI valor < nodo.valor ENTONCES
            nodo.izq ← insertarEn(nodo.izq, valor)
        SINO
            nodo.der ← insertarEn(nodo.der, valor)
        RETORNAR nodo

    MÉTODO contiene(valor)
        actual ← raiz
        MIENTRAS actual ≠ nada:
            SI valor = actual.valor ENTONCES RETORNAR verdadero
            SI valor < actual.valor ENTONCES actual ← actual.izq
            SINO actual ← actual.der
        RETORNAR falso

    MÉTODO enOrden()
        resultado ← lista vacía
        recorrer(raiz, resultado)
        RETORNAR resultado

    MÉTODO recorrer(nodo, resultado)
        SI nodo = nada ENTONCES RETORNAR
        recorrer(nodo.izq, resultado)
        agregar nodo.valor a resultado
        recorrer(nodo.der, resultado)
```

Solución en código: [`Soluciones/solucion04/`](../../Soluciones/solucion04/) · Ejecución: `node Soluciones/solucion04/ejercicio4.ts` (requisitos en el [README principal](../../README.md)).
