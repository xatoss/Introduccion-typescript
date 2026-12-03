/*
Crea una clase Biblioteca con una propiedad privada libros: Libro[] (define antes la interfaz
Libro) y los métodos agregar(libro: Libro): void, buscarPorAutor(autor: string): Libro[]
y prestar(isbn: string): boolean. Usa la forma abreviada del constructor donde tenga sentido.
*/
interface Libro {
  titulo: string;
  autor: string;
  readonly isbn: string;
  estaDisponible: boolean;
}

class Biblioteca {
  constructor(private libros: Libro[] = []) {}

  agregar(libro: Libro): void {
    this.libros.push(libro);
  }
  buscarPorAutor(autor: string): Libro[] {
    return this.libros.filter((l) => l.autor === autor);
  }
  prestar(isbn: string): boolean {
    const libro = this.libros.find((l) => l.isbn === isbn);
    if (libro && libro.estaDisponible) {
      libro.estaDisponible = false;
      return true;
    } else {
      return false;
    }
  }
}

// Ejemplo de uso
const libro1: Libro = {
  titulo: "El señor de los anillos",
  autor: "J.R.R Tolkin",
  isbn: "564987211z",
  estaDisponible: true,
};
const libro2: Libro = {
  titulo: "silmarillion",
  autor: "J.R.R Tolkin",
  isbn: "5649lkjfad987",
  estaDisponible: true,
};
const libro3: Libro = {
  titulo: "1984",
  autor: "George Orwel",
  isbn: "121231gfa",
  estaDisponible: true,
};

// Crear una instancia de la clase Biblioteca y agregar libros
const biblioteca = new Biblioteca();

biblioteca.agregar(libro1);
biblioteca.agregar(libro2);
biblioteca.agregar(libro3);

// Buscar libros por autor y prestar un libro
console.log(
  "Libros de J.R.R Tolkin:",
  biblioteca.buscarPorAutor("J.R.R Tolkin"),
);
console.log(
  "Libros de George Orwel:",
  biblioteca.buscarPorAutor("George Orwel"),
);

// Intentar prestar un libro que no existe o que ya ha sido prestado
console.log("Prestar libro no existente:", biblioteca.prestar("no-existe"));
console.log("Prestar libro disponible:", biblioteca.prestar("121231gfa"));
console.log("Prestar libro ya prestado:", biblioteca.prestar("121231gfa"));
