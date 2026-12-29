# Ejemplos de programación en TypeScript

Seis ejemplos funcionales sobre el **inventario de un almacén**. Cada carpeta tiene su propio `README.md` con el propósito, la explicación, las instrucciones de ejecución, el resultado esperado y el análisis del lenguaje. Los requisitos y la instalación están en el [README principal](../README.md).

| N.º | Carpeta | Qué muestra | Archivo principal |
| --- | --- | --- | --- |
| 1 | [`ejemplo01`](ejemplo01/README.md) | Sintaxis básica, tipos de datos y estructuras de control: estadísticas de precios | `estadisticas.ts` |
| 2 | [`ejemplo02`](ejemplo02/README.md) | Funciones y modularización con `import`/`export` y una `interface` | `index.ts` |
| 3 | [`ejemplo03`](ejemplo03/README.md) | Programación orientada a objetos: clase base, clase hija e interfaz | `POO.ts` |
| 4 | [`ejemplo04`](ejemplo04/README.md) | Estructura de datos con clase genérica: cola de pedidos `Cola<T>` | `estructuraDatos.ts` |
| 5 | [`ejemplo05`](ejemplo05/README.md) | Algoritmo de ordenamiento (burbuja) y búsqueda lineal, con conteo de comparaciones | `algoritmOrdenamiento.ts` |
| 6 | [`ejemplo06`](ejemplo06/README.md) | Característica distintiva: tipos unión y estrechamiento de tipos (`typeof`) | `unionyEstrechamiento.ts` |

## Ejecución

Desde la raíz del repositorio:

```bash
node Ejemplos/ejemplo01/estadisticas.ts
node Ejemplos/ejemplo02/index.ts
node Ejemplos/ejemplo03/POO.ts
node Ejemplos/ejemplo04/estructuraDatos.ts
node Ejemplos/ejemplo05/algoritmOrdenamiento.ts
node Ejemplos/ejemplo06/unionyEstrechamiento.ts
```

## Resultados esperados

| Ejemplo | Salida |
| --- | --- |
| 1 | Promedio `2312.5`, mínimo `800`, máximo `4000` |
| 2 | Promedio `2175`, más barato `Azúcar`, más caro `Molde de silicona` |
| 3 | `Molde de silicona: $3200 (stock: 2) \| valor total: 6400` y `Leche: $900 (stock: 10) - vence en 5 días \| valor total: 9000` |
| 4 | `Pedidos en espera:  3` y luego los pedidos 1, 2 y 3 despachados en orden |
| 5 | `[ 'Sal ($300)', 'Azúcar ($1200)', 'Harina ($1500)' ]`, `Comparaciones:  3`, Harina encontrada y Pan `undefined` |
| 6 | `Harina: 10 unidades`, `Azúcar: 25 unidades`, `Sal: cantidad inválida` |
