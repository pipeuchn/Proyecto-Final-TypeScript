interface Estudiante {
  nombre: string;
  notas: number[];
}

function buscarPorNombre(registro: Estudiante[], nombre: string): Estudiante | undefined {
  for (const estudiante of registro) {
    if (estudiante.nombre === nombre) return estudiante;
  }
  return undefined;
}

function agregarEstudiante(registro: Estudiante[], nombre: string, notas: number[]): boolean {
  if (buscarPorNombre(registro, nombre) !== undefined) return false;
  registro.push({ nombre, notas });
  return true;
}

function promedioEstudiante(estudiante: Estudiante): number {
  if (estudiante.notas.length === 0) return 0;
  let suma = 0;
  for (const nota of estudiante.notas) suma += nota;
  return suma / estudiante.notas.length;
}

function mostrarResumen(registro: Estudiante[]): void {
  for (const estudiante of registro) {
    if (estudiante.notas.length === 0) {
      console.log(`${estudiante.nombre}: sin notas`);
    } else {
      const prom = promedioEstudiante(estudiante);
      const estado = prom >= 4.0 ? 'Aprobado' : 'Reprobado';
      console.log(`${estudiante.nombre}: promedio ${prom.toFixed(2)} - ${estado}`);
    }
  }
}

const registro: Estudiante[] = [];
agregarEstudiante(registro, 'Ana', [6.0, 5.5, 7.0]);
agregarEstudiante(registro, 'Luis', [3.0, 4.5, 3.5]);
agregarEstudiante(registro, 'Camila', []);
agregarEstudiante(registro, 'Ana', [4.0]); // duplicado: no se agrega
mostrarResumen(registro);

export {};