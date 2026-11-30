/*
Con el array productos escribe funciones tipadas que:
1. Devuelvan los productos más baratos que un precio dado.
2. Calculen el valor total del inventario (precio × stock).
3. Busquen un producto por nombre y devuelvan su precio, o 0 si no existe (usa ??).

*/

interface Producto {
  nombre: string;
  precio: number;
  stock: number;
}

const productos: Producto[] = [
  { nombre: "Ratón", precio: 25, stock: 10 },
  { nombre: "Teclado", precio: 60, stock: 0 },
  { nombre: "Monitor", precio: 180, stock: 3 },
];

function masBaratoQue(lista: Producto[], precioMaximo: number): Producto[] {
  return lista.filter((p) => p.precio < precioMaximo);
}

console.log(masBaratoQue(productos, 50));

function totalInventario(listado: Producto[]): number {
  return listado.reduce((accu, actu) => accu + actu.precio * actu.stock, 0);
}
console.log("Total del inventario: ", totalInventario(productos));

function buscaPrecio(listado: Producto[], nombre: string): number {
  const producto = listado.find((p) => p.nombre === nombre);
  return producto?.precio ?? 0;
}
console.log("Precio: ", buscaPrecio(productos, "Altavoz"));
