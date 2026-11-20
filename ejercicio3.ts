interface Observador {
  notificar(equipo: Equipo): void;
}

class Soporte implements Observador {
  notificar(equipo: Equipo): void {
    console.log(`soporte notificado: ${equipo.nombre} cambio su estado a ${equipo.estado}.`);
  }
}

class Equipo {
  nombre: string;
  tipo: string;
  estado: string;
  #observadores: Observador[] = [];

  constructor(nombre: string, tipo: string, estado: string) {
    this.nombre = nombre;
    this.tipo = tipo;
    this.estado = estado;
  }

  agregarObservador(observador: Observador): void {
    this.#observadores.push(observador);
  }

  cambiarEstado(estado: string): void {
    this.estado = estado;
    for (const observador of this.#observadores) observador.notificar(this);
  }
}

const soporte = new Soporte();
const equipo = new Equipo("Notebook HP", "Portatil", "disponible");
equipo.agregarObservador(soporte);
equipo.cambiarEstado("en reparación");
