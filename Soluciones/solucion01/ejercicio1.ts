const notas: number[] = [5.5, 4.0, 3.2, 6.8, 7.0, 2.5];

function promedio(notas: number[]): number {
  let suma = 0;
  for (const nota of notas) suma += nota;
  return suma / notas.length;
}

function minima(notas: number[]): number {
  let menor = notas[0];
  for (const nota of notas) if (nota < menor) menor = nota;
  return menor;
}

function maxima(notas: number[]): number {
  let mayor = notas[0];
  for (const nota of notas) if (nota > mayor) mayor = nota;
  return mayor;
}

function contarAprobados(notas: number[]): number {
  let aprobados = 0;
  for (const nota of notas) if (nota >= 4.0) aprobados++;
  return aprobados;
}

const total = notas.length;
if (total === 0) {
  console.log('No hay notas para analizar.');
} else {
  const aprobados = contarAprobados(notas);
  console.log(`Cantidad de notas: ${total}`);
  console.log(`Promedio: ${promedio(notas).toFixed(2)}`);
  console.log(`Nota mínima: ${minima(notas).toFixed(1)}`);
  console.log(`Nota máxima: ${maxima(notas).toFixed(1)}`);
  console.log(`Aprobados: ${aprobados}`);
  console.log(`Reprobados: ${total - aprobados}`);
  console.log(`Porcentaje de aprobación: ${(aprobados / total * 100).toFixed(1)}%`);
}

export {};