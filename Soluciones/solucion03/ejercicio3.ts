let ignoradas: Array<string> = ["el", "la", "de", "y"];
let texto: string = "Hola mundo hola";

function obtenerPalabras(texto: string): string[] {
    const limpio: string = texto.toLowerCase().replace(/[.,;:!?¡¿]/g, "");
    let resultado: string[] = [];

    for (const palabra of limpio.split(" ")) {
        if (palabra !== "" && !ignoradas.includes(palabra)) {
            resultado.push(palabra);
        }
    }

    return resultado;
}

function contarPalabras(palabras: string[]): Map<string, number> {
    let conteo: Map<string, number> = new Map();

    for (const palabra of palabras) {
        if (conteo.has(palabra)) {
            const actual = conteo.get(palabra)!;
            conteo.set(palabra, actual + 1);
        } else {
            conteo.set(palabra, 1);
        }
    }

    return conteo;
}

let palabras = obtenerPalabras(texto);

if (palabras.length === 0) {
    console.log("No hay palabras para contar");
} else {
    let conteo = contarPalabras(palabras);

    for (const [palabra, veces] of conteo) {
        console.log(palabra + ": " + veces);
    }

    console.log("Palabras contadas: " + palabras.length);
    console.log("Palabras distintas: " + conteo.size);
}
