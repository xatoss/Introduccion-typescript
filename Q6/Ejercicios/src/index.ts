interface raton {
  nombre: string;
  precio: number;
}

function precioConIva(p: raton): number {
  return p.precio * 1.21;
}
const mouse: raton = { nombre: "logitec", precio: 35 };

console.log(
  `El nombre del ratón es: ${mouse.nombre}, su precio sin IVA es: ${mouse.precio} y el precio con IVA es: ${precioConIva(mouse)}`,
);
