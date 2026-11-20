interface Equipo {
  nombre: string;
  tipo: string;
  estado: string;
}

interface Inventario {
  agregarEquipo(nombre: string, tipo: string, estado: string): void;
  listarEquipos(): Equipo[];
}

class InventarioViejo {
  #items: [string, string, string][] = [];

  agregarItem(nombre: string, tipo: string, estado: string): void {
    this.#items.push([nombre, tipo, estado]);
  }

  obtenerItems(): [string, string, string][] {
    return this.#items;
  }
}

class AdaptadorInventario implements Inventario {
  #viejo: InventarioViejo;

  constructor(viejo: InventarioViejo) {
    this.#viejo = viejo;
  }

  agregarEquipo(nombre: string, tipo: string, estado: string): void {
    this.#viejo.agregarItem(nombre, tipo, estado);
  }

  listarEquipos(): Equipo[] {
    return this.#viejo.obtenerItems().map(([nombre, tipo, estado]) => ({ nombre, tipo, estado }));
  }
}

const inventarioViejo = new InventarioViejo();
const adaptador = new AdaptadorInventario(inventarioViejo);
adaptador.agregarEquipo("Servidor Dell", "Servidor", "disponible");
console.log(adaptador.listarEquipos());
