# Proyecto final: TypeScript

Proyecto final de la asignatura **Algoritmos y Paradigmas**: investigación, análisis y experimentación con el lenguaje de programación **TypeScript**.

|                          |                                                                                              |
| ------------------------ | -------------------------------------------------------------------------------------------- |
| **Autor**                | Felipe Ulloa                                                                                 |
| **Lenguaje**             | TypeScript (versión 7.x; ver `package.json`)                                                 |
| **Entorno de ejecución** | Node.js v26.15.1 (versión usada en el desarrollo; mínimo 22.18)                              |
| **Dependencias**         | Ninguna de ejecución. `typescript` como dependencia de desarrollo, solo para verificar tipos |

## Contenido

| Producto                        | Ubicación                                                                                                                                                                                                                                                      |
| ------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Informe de investigación        | [`Informe/informe.pdf`](Informe/informe.pdf)                                                                                                                                                                                                                   |
| Tutorial de uso                 | [`Tutorial/README.md`](Tutorial/README.md)                                                                                                                                                                                                                     |
| Ejemplos de programación (6)    | [`Ejemplos/`](Ejemplos/README.md): [01](Ejemplos/ejemplo01/README.md) · [02](Ejemplos/ejemplo02/README.md) · [03](Ejemplos/ejemplo03/README.md) · [04](Ejemplos/ejemplo04/README.md) · [05](Ejemplos/ejemplo05/README.md) · [06](Ejemplos/ejemplo06/README.md) |
| Secuencia de ejercicios (5)     | [`Ejercicios/`](Ejercicios/): [01](Ejercicios/ejercicio01/README.md) · [02](Ejercicios/ejercicio02/README.md) · [03](Ejercicios/ejercicio03/README.md) · [04](Ejercicios/ejercicio04/README.md) · [05](Ejercicios/ejercicio05/README.md)                       |
| Soluciones de los ejercicios    | [`Soluciones/`](Soluciones/): `solucion01` a `solucion05`                                                                                                                                                                                                      |
| Referencias y material de apoyo | [`Referencias/README.md`](Referencias/README.md)                                                                                                                                                                                                               |
| Presentación                    | PDF entregado por separado                                                                                                                                                                                                                                     |

## Estructura del repositorio

```
.
├── Informe/informe.pdf
├── Tutorial/README.md
├── Ejemplos/        ejemplo01 … ejemplo06   (código + README de cada uno)
├── Ejercicios/      ejercicio01 … ejercicio05   (enunciado, casos de prueba, pistas y pseudocódigo)
├── Soluciones/      solucion01 … solucion05   (código ejecutable de cada ejercicio)
├── Referencias/
├── package.json
├── tsconfig.json
└── README.md
```

## Requisitos

- **Node.js 22.18 o superior.** Desde esa versión, Node ejecuta archivos `.ts` directamente, quitando los tipos al cargarlos. El proyecto se desarrolló con la v26.15.1.
- **npm**, que viene incluido con Node.js.

```bash
node -v
```

## Instalación

```bash
git clone https://github.com/pipeuchn/Proyecto-Final-TypeScript.git
cd Proyecto-Final-TypeScript
npm install
```

`npm install` instala TypeScript, que se usa solo para **verificar tipos**. Para ejecutar el código no hace falta compilar nada.

## Ejecución

Todos los comandos se ejecutan desde la raíz del repositorio.

**Ejemplos**

```bash
node Ejemplos/ejemplo01/estadisticas.ts
node Ejemplos/ejemplo02/index.ts
node Ejemplos/ejemplo03/POO.ts
node Ejemplos/ejemplo04/estructuraDatos.ts
node Ejemplos/ejemplo05/algoritmOrdenamiento.ts
node Ejemplos/ejemplo06/unionyEstrechamiento.ts
```

**Soluciones de los ejercicios**

```bash
node Soluciones/solucion01/ejercicio1.ts
node Soluciones/solucion02/ejercicio2.ts
node Soluciones/solucion03/ejercicio3.ts
node Soluciones/solucion04/ejercicio4.ts
node Soluciones/solucion05/ejercicio5.ts
```

El resultado esperado de cada programa está en el `README.md` de su carpeta.

## Verificación de tipos

Node ejecuta el código sin comprobar los tipos. Para revisarlos en modo estricto:

```bash
npx tsc -p .
```

Si no aparece ningún mensaje, no hay errores de tipos. La configuración está en `tsconfig.json` (`strict: true`).

## Convenciones del código

- Tipos verificados en modo estricto (`strict: true`).
- Los imports llevan la extensión `.ts` y los tipos se importan con `import type`, como exige la ejecución directa con Node.
- Se evitan construcciones que Node no puede ejecutar sin compilar (`enum`, propiedades declaradas en el parámetro del constructor); la opción `erasableSyntaxOnly` avisa si se usa alguna.
- Los archivos que no importan ni exportan nada terminan con `export {};` para tratarse como módulos y no compartir nombres entre ejemplos.

## Declaración de uso de inteligencia artificial

Se usó **Claude (Anthropic)** como asistente para organizar y redactar partes del informe, proponer ejemplos y ejercicios, y buscar y dar formato IEEE a las fuentes. El código de los ejemplos y de las soluciones fue escrito, ejecutado y verificado por el autor, y los resultados esperados de los README provienen de esas ejecuciones. El detalle de la contribución y de los mecanismos de verificación está en la sección 12 del informe.

## Referencias

- Microsoft, «TypeScript documentation». <https://www.typescriptlang.org/docs/>
- OpenJS Foundation, «Modules: TypeScript», Node.js Documentation. <https://nodejs.org/api/typescript.html>
- Microsoft, «TSConfig reference». <https://www.typescriptlang.org/tsconfig/>

La lista completa de fuentes del informe está en su sección «Referencias».
