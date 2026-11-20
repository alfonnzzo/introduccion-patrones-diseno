interface Equipo {
  nombre: string;
  tipo: string;
  estado: string;
}

class Inventario {
  static #instancia: Inventario | null = null;
  #equipos: Equipo[] = [];

  private constructor() {}

  static obtenerInstancia(): Inventario {
    return (Inventario.#instancia ??= new Inventario());
  }

  agregarEquipo(nombre: string, tipo: string, estado: string): void {
    this.#equipos.push({ nombre, tipo, estado });
  }

  listarEquipos(): Equipo[] {
    return [...this.#equipos];
  }
}

const inventario = Inventario.obtenerInstancia();
inventario.agregarEquipo("Notebook HP", "Portatil", "disponible");
console.log(inventario.listarEquipos());
