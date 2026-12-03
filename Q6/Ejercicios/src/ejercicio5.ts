/*Elige una API que usaste en el tema anterior. Copia un ejemplo de su respuesta JSON y escribe las
interfaces necesarias (una por cada objeto anidado). Marca como opcionales las propiedades que no
siempre aparecen y como readonly los identificadores.
*/

import { Taller } from "./models/taller";

const yoga: Taller = {
  id: 10,
  titulo: "clase de yoga",
  categoriaId: "bienestar",
  fecha: "2027-01-19T18:00:00",
  precio: 25,
  plazas: { total: 12, ocupadas: 2 },
  docente: { nombre: "paquita" },
  descripcion: "Clase de yoga para relajar cuerpo y mente",
};
