/*
Ejercicio 2

Declara, usando inferencia siempre que se pueda:

El nombre de un producto.
Su precio.
Si está en stock.
Una lista de etiquetas.
Una lista vacía de valoraciones numéricas.
*/
const nombreProducto = "new balance";
const precio = 100;
let enStock = true;
const etiquetas = ["zapatillas", "chaquetas"];
const valoraciones: number[] = [];

etiquetas.push("pantalones");
valoraciones.push(1, 2, 6, 9, 10);

console.log(etiquetas.join(", "));
console.log(valoraciones.join(", "));
