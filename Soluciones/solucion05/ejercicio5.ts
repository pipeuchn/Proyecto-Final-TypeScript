import { readFile } from 'node:fs/promises';

function promedio(notas: number[]): number {
    let suma = 0;
    for (const nota of notas) {
        suma = suma + nota;
    }
    return suma / notas.length;
}

function minimo(notas: number[]): number {
    let menor = notas[0];
    for (const nota of notas) {
        if (nota < menor) {
            menor = nota;
        }
    }
    return menor;
}

function maximo(notas: number[]): number {
    let mayor = notas[0];
    for (const nota of notas) {
        if (nota > mayor) {
            mayor = nota;
        }
    }
    return mayor;
}

function contarAprobados(notas: number[]): number {
    let aprobados = 0;
    for (const nota of notas) {
        if (nota >= 4.0) {
            aprobados = aprobados + 1;
        }
    }
    return aprobados;
}
async function leerNotas(ruta:string): Promise<number[]>{
    let texto: string;
    try{
        texto = await readFile(ruta, 'utf-8');
    }
    catch{
        throw new Error("no se pudo leer el archivo '" + ruta + "'");
    }
    let notas: number[] = [];
    const lineas = texto.split('\n');

    for(let i = 0; i < lineas.length; i++){
        const linea = lineas[i].trim();
        if(linea === ""){
        continue;
        }
        let nota: number = Number(linea);
        if(Number.isNaN(nota) || nota <1.0 || nota > 7.0){
            throw new Error("línea " + (i+1) + " inválida: '" + linea + "'")
        }
        notas.push(nota)            
        
    }
    return notas;
}

async function main(ruta:string): Promise<void>{
    try{
        const notas = await leerNotas(ruta);
        if (notas.length === 0){
            console.log("No hay notas para analizar.");
        } else{
            console.log("Cantidad de notas: " + notas.length);
            console.log("Promedio: " + promedio(notas).toFixed(2));
            console.log("Nota mínima: " + minimo(notas).toFixed(1));
            console.log("Nota máxima: " + maximo(notas).toFixed(1));
            console.log("Aprobados: " + contarAprobados(notas));
        }
    }
    catch(error){
        const mensaje = error instanceof Error ? error.message : String(error);
        console.log("Error: " + mensaje + ".");
        
    }
}

await main('Ejercicios/ejercicio05/notas1.txt')


