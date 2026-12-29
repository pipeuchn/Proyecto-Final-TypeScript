class NodoABB {
  valor: number;
  izq: NodoABB | null = null;
  der: NodoABB | null = null;

  constructor(valor: number) {
    this.valor = valor;
  }
}

class ABB {
  raiz: NodoABB | null = null;

  insertar(valor: number): boolean {
    if (this.contiene(valor)) return false;      
    this.raiz = this.insertarEn(this.raiz, valor);
    return true;
  }

  private insertarEn(nodo: NodoABB | null, valor: number): NodoABB {
    if (nodo === null) return new NodoABB(valor);
    if (valor < nodo.valor) nodo.izq = this.insertarEn(nodo.izq, valor);
    else nodo.der = this.insertarEn(nodo.der, valor);
    return nodo;
  }

  contiene(valor: number): boolean {
    let actual = this.raiz;
    while (actual !== null){
        if (valor === actual.valor){
            return true;
        }
        if (valor < actual.valor){
            actual = actual.izq; 
        } else{
            actual = actual.der;
        }
    }
    return false; 
  }


  enOrden(): number[] {
    const resultado:number[] = []
    this.recorrer(this.raiz,resultado);
    return resultado; 
  }
  private recorrer(nodo: NodoABB | null, resultado: number[]): void{
    if (nodo === null){
        return;
    }
    this.recorrer(nodo.izq, resultado);
    resultado.push(nodo.valor);
    this.recorrer(nodo.der, resultado);
    
  }
}

export{}
