abstract class Equipo {
  abstract readonly tipo: string;

  nombre: string;
  ram: string;
  procesador: string;

  constructor(nombre: string, ram: string, procesador: string) {
    this.nombre = nombre;
    this.ram = ram;
    this.procesador = procesador;
  }

  detalles(): string {
    return `Tipo: ${this.tipo}, Nombre: ${this.nombre}, RAM: ${this.ram}, Procesador: ${this.procesador}`;
  }
}

class Notebook extends Equipo {
  readonly tipo = "Notebook";
}

class Desktop extends Equipo {
  readonly tipo = "Desktop";
}

class Servidor extends Equipo {
  readonly tipo = "Servidor";
}

class EquipoFactory {
  crearEquipo(tipo: string, nombre: string, ram: string, procesador: string): Equipo {
    switch (tipo) {
      case "Notebook": return new Notebook(nombre, ram, procesador);
      case "Desktop": return new Desktop(nombre, ram, procesador);
      case "Servidor": return new Servidor(nombre, ram, procesador);
      default: throw new Error(`Tipo de equipo desconocido: ${tipo}`);
    }
  }
}

const factory = new EquipoFactory();
const notebook = factory.crearEquipo("Notebook", "Dell XPS", "16GB", "i7");
console.log(notebook.detalles());
