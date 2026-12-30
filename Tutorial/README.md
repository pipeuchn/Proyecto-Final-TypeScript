# Tutorial de TypeScript

Guía práctica para quien ya sabe programar en algún lenguaje, pero no conoce TypeScript. Cada sección tiene un ejemplo que puedes copiar y ejecutar, y al final de cada una hay enlaces a los [ejemplos](../Ejemplos/README.md) y [ejercicios](../Ejercicios/ejercicio01/README.md) del repositorio para practicar.

1. [Preparación del entorno](#1-preparación-del-entorno)
2. [Primer programa](#2-primer-programa)
3. [Fundamentos](#3-fundamentos)
4. [Control de flujo](#4-control-de-flujo)
5. [Modularización](#5-modularización)
6. [Estructuras de datos](#6-estructuras-de-datos)
7. [Paradigmas](#7-paradigmas)
8. [Bibliotecas](#8-bibliotecas)
9. [Manejo de errores](#9-manejo-de-errores)
10. [Pruebas y depuración](#10-pruebas-y-depuración)

## 1. Preparación del entorno

1. **Node.js** (versión 22.18 o superior), desde [nodejs.org](https://nodejs.org). Comprueba la instalación con `node -v` y `npm -v`. Desde esa versión Node ejecuta archivos `.ts` directamente, quitando los tipos al cargarlos.
2. **Un editor.** Visual Studio Code muestra los errores de tipos y sugiere código mientras escribes.
3. **Un proyecto.** Crea una carpeta e inicialízala:

```bash
mkdir mi-proyecto
cd mi-proyecto
npm init -y
npm pkg set type=module
npm install --save-dev typescript @types/node
```

TypeScript (el verificador de tipos) se instala como dependencia de desarrollo, y `@types/node` le enseña los tipos de las funciones de Node.

4. **Configuración.** Crea un archivo `tsconfig.json` con este contenido:

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "esnext",
    "moduleResolution": "bundler",
    "strict": true,
    "noEmit": true,
    "allowImportingTsExtensions": true,
    "verbatimModuleSyntax": true,
    "erasableSyntaxOnly": true,
    "types": ["node"]
  },
  "include": ["*.ts"]
}
```

Lo importante: `strict` activa todas las verificaciones de tipos; `noEmit` hace que `tsc` solo revise y no genere archivos; `allowImportingTsExtensions` permite escribir `./archivo.ts` en los imports, que es lo que Node necesita.

## 2. Primer programa

Crea `hola.ts`:

```ts
function saludar(nombre: string): string {
  return `Hola, ${nombre}!`;
}

console.log(saludar("mundo"));
```

**Ejecutar:**

```bash
node hola.ts
```

Resultado: `Hola, mundo!`

**Verificar los tipos:** Node ejecuta el código sin comprobar los tipos; eso lo hace el compilador:

```bash
npx tsc
```

Si no imprime nada, no hay errores. Prueba cambiar la llamada por `saludar(42)` y vuelve a ejecutar `npx tsc`: aparece `Argument of type 'number' is not assignable to parameter of type 'string'`. En VS Code el error se subraya en rojo antes de ejecutar nada. Si quieres un archivo `.js` clásico, quita `"noEmit": true` y ejecuta `npx tsc`, que lo genera junto al `.ts`.

## 3. Fundamentos

```ts
const nombre = "Ana"; // const: no se puede reasignar (tipo inferido: string)
let edad: number = 20; // let: se puede reasignar; el tipo se escribe tras los dos puntos
edad = edad + 1;

const activo: boolean = true;
const precio = 1500.5; // number sirve para enteros y decimales
const usuario: { nombre: string; direccion?: { ciudad: string } } = {
  nombre: "Ana",
};

// edad = 'veinte';                // error: 'string' no es asignable a 'number'

console.log(`${nombre} tiene ${edad} años`, activo, precio);
console.log(10 / 4, 10 % 4, 2 ** 3); // 2.5 2 8
console.log(usuario.direccion?.ciudad ?? "sin ciudad"); // sin ciudad
```

- **Tipos básicos:** `string`, `number`, `boolean`, `null`, `undefined`. TypeScript infiere el tipo cuando se asigna un valor, así que no siempre hace falta escribirlo.
- **Operadores:** los aritméticos (`+ - * / % **`), la comparación estricta `===` y los lógicos `&&`, `||`, `!`. Además, `?.` evita un error cuando una propiedad puede no existir y `??` entrega un valor alternativo si es `null` o `undefined`.
- **Propiedad opcional:** `direccion?` indica que puede faltar.

Practica con el [Ejemplo 1](../Ejemplos/ejemplo01/README.md) y el [Ejercicio 1](../Ejercicios/ejercicio01/README.md).

## 4. Control de flujo

```ts
const nota = 5.2;
if (nota >= 6) console.log("Excelente");
else if (nota >= 4) console.log("Aprobado");
else console.log("Reprobado");

const dia: number = 3;
switch (dia) {
  case 1:
    console.log("Lunes");
    break;
  case 3:
    console.log("Miércoles");
    break;
  default:
    console.log("Otro día");
}

for (let i = 1; i <= 3; i++) console.log("Vuelta", i);

const frutas = ["manzana", "pera"];
for (const fruta of frutas) console.log(fruta); // recorre los elementos

let n = 3;
while (n > 0) {
  console.log(n);
  n--;
}
```

Resultado: `Aprobado`, `Miércoles`, las tres vueltas, las dos frutas y la cuenta regresiva `3 2 1`. Usa `for...of` para recorrer colecciones sin manejar índices.

## 5. Modularización

**Funciones** con tipos en los parámetros y en el retorno; un parámetro puede tener valor por defecto o ser opcional (`?`):

```ts
function sumar(a: number, b: number = 0): number {
  return a + b;
}
const doble = (x: number): number => x * 2; // función flecha

function nombreCompleto(nombre: string, apellido?: string): string {
  return apellido ? `${nombre} ${apellido}` : nombre;
}
```

**Módulos:** cada archivo es un módulo. Lo que se marca con `export` se puede importar desde otro archivo.

`geometria.ts`

```ts
export interface Punto {
  x: number;
  y: number;
}

export function distancia(a: Punto, b: Punto): number {
  return Math.hypot(b.x - a.x, b.y - a.y);
}
```

`main.ts`

```ts
import { distancia, type Punto } from "./geometria.ts";

const a: Punto = { x: 0, y: 0 };
const b: Punto = { x: 3, y: 4 };
console.log(distancia(a, b)); // 5
```

Ejecuta `node main.ts`. Fíjate en dos detalles: el import lleva la extensión `.ts`, y los tipos se importan con `type`, porque desaparecen al ejecutar. Un _paquete_ es un conjunto de módulos que se distribuye por npm (sección 8).

Practica con el [Ejemplo 2](../Ejemplos/ejemplo02/README.md) y el [Ejercicio 2](../Ejercicios/ejercicio02/README.md).

## 6. Estructuras de datos

```ts
const notas: number[] = [6.0, 4.5, 5.5]; // arreglo
notas.push(7.0);
for (const n of notas) console.log(n);
console.log(notas.length, notas[0]); // 4 6

const par: [string, number] = ["Ana", 20]; // tupla: longitud y tipos fijos

const edades = new Map<string, number>([["Ana", 20]]); // clave -> valor
edades.set("Luis", 22);
for (const [nombre, edad] of edades) console.log(nombre, edad);

const unicos = new Set<number>([1, 2, 2, 3]); // sin repetidos
console.log(unicos.size, unicos.has(2)); // 3 true

interface Producto {
  nombre: string;
  precio: number;
}
const productos: Producto[] = [{ nombre: "Harina", precio: 1500 }];
for (const p of productos) console.log(p.nombre, p.precio);
```

Un arreglo de objetos tipados (como `Producto[]`) es la estructura más usada en la práctica. `Map` sirve para asociar claves con valores (contadores, diccionarios) y `Set` para quitar duplicados.

Practica con el [Ejemplo 4](../Ejemplos/ejemplo04/README.md), el [Ejercicio 3](../Ejercicios/ejercicio03/README.md) y el [Ejercicio 4](../Ejercicios/ejercicio04/README.md).

## 7. Paradigmas

TypeScript permite programar de varias formas. Dos de las más usadas:

**Orientado a objetos:** clases, herencia y polimorfismo.

```ts
class Animal {
  nombre: string;
  constructor(nombre: string) {
    this.nombre = nombre;
  }
  hablar(): string {
    return `${this.nombre} hace un sonido`;
  }
}

class Perro extends Animal {
  hablar(): string {
    return `${this.nombre} dice guau`;
  }
}

const animales: Animal[] = [new Animal("Genérico"), new Perro("Rex")];
for (const a of animales) console.log(a.hablar()); // cada objeto usa su versión
```

**Funcional:** funciones que transforman datos sin modificarlos.

```ts
const precios = [1500, 800, 3200];
const conIva = precios.map((p) => Math.round(p * 1.19)); // [1785, 952, 3808]
const caros = precios.filter((p) => p > 1000); // [1500, 3200]
const total = precios.reduce((acc, p) => acc + p, 0); // 5500
```

Practica con el [Ejemplo 3](../Ejemplos/ejemplo03/README.md).

## 8. Bibliotecas

Las dependencias se instalan con npm y quedan registradas en `package.json`. Como ejemplo, **Zod**, que valida datos en tiempo de ejecución:

```bash
npm install zod
```

```ts
import { z } from "zod";

const EsquemaProducto = z.object({
  nombre: z.string(),
  precio: z.number().positive(),
});
type Producto = z.infer<typeof EsquemaProducto>; // el tipo se deduce del esquema

const valido: Producto = { nombre: "Harina", precio: 1500 };
console.log(EsquemaProducto.safeParse(valido).success); // true
console.log(
  EsquemaProducto.safeParse({ nombre: "Harina", precio: -5 }).success,
); // false
```

Por qué sirve: los tipos de TypeScript desaparecen al ejecutar, así que no pueden comprobar datos que llegan de afuera (un archivo, un formulario, una API). Zod sí los comprueba mientras el programa corre.

- Si una biblioteca no trae sus propios tipos, se instalan aparte con `npm install --save-dev @types/<nombre>`.
- La carpeta `node_modules/` no se sube al repositorio: quien lo clone ejecuta `npm install` y se reconstruye a partir de `package.json`.

## 9. Manejo de errores

Para detener una función ante un problema se lanza un error con `throw`, y se captura con `try/catch`:

```ts
function dividir(a: number, b: number): number {
  if (b === 0) throw new Error("No se puede dividir por cero");
  return a / b;
}

try {
  console.log(dividir(10, 2)); // 5
  console.log(dividir(1, 0)); // lanza el error
} catch (error) {
  if (error instanceof Error) console.log("Error:", error.message);
} finally {
  console.log("Fin del cálculo"); // se ejecuta siempre
}
```

Resultado: `5`, `Error: No se puede dividir por cero` y `Fin del cálculo`.

- En el `catch`, `error` tiene tipo `unknown` (no se sabe qué se lanzó), por eso se comprueba con `instanceof Error` antes de usar `.message`.
- **Validar antes de fallar:** comprobar los datos de entrada (por ejemplo, que una nota esté entre 1.0 y 7.0) y lanzar un error claro es mejor que dejar que el programa continúe con datos incorrectos. Zod (sección 8) también entrega un resultado con `success: false` en vez de lanzar un error.

Practica con el [Ejercicio 5](../Ejercicios/ejercicio05/README.md), que lee un archivo y maneja sus errores.

## 10. Pruebas y depuración

**Pruebas.** Node incluye un ejecutor de pruebas, sin instalar nada. Crea `suma.ts` y `suma.test.ts`:

```ts
// suma.ts
export function sumar(a: number, b: number): number {
  return a + b;
}
```

```ts
// suma.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { sumar } from "./suma.ts";

test("suma dos números", () => {
  assert.equal(sumar(2, 3), 5);
});

test("sumar cero no cambia el valor", () => {
  assert.equal(sumar(5, 0), 5);
});
```

```bash
node --test
```

Muestra cada prueba como `ok` y un resumen con las que pasaron y las que fallaron. Otra opción muy usada, con más funciones, es [Vitest](https://vitest.dev/).

**Depuración:**

- **`console.log`:** lo más simple: imprime valores en puntos clave del código.
- **Puntos de interrupción en VS Code:** haz clic a la izquierda del número de línea para marcar una pausa. Abre una terminal de depuración (Ctrl+Mayús+P y busca «JavaScript Debug Terminal») y ejecuta ahí `node archivo.ts`. El programa se detiene en la línea marcada y puedes ver los valores de las variables y avanzar paso a paso.
- **Errores de tipos:** `npx tsc` los lista todos con su archivo y línea.

## Fuentes

- Microsoft, [TypeScript Documentation](https://www.typescriptlang.org/docs/).
- OpenJS Foundation, [Node.js: Modules: TypeScript](https://nodejs.org/api/typescript.html) y [Node.js: Test runner](https://nodejs.org/api/test.html).
- Mozilla, [MDN Web Docs: JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript).
- [Zod](https://zod.dev/).
