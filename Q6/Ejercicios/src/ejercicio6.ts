/*
Define un tipo Prioridad con los valores 'baja', 'media' y 'alta', y una interfaz Tarea con titulo,
prioridad y completada. Escribe una función que reciba una Tarea y devuelva un color ('green',
'orange' o 'red') según su prioridad usando switch.

*/

type Prioridad = "baja" | "media" | "alta";
type Color = "green" | "orange" | "red";

interface Tarea {
  titulo: string;
  prioridad: Prioridad;
  completada: boolean;
}
const tarea: Tarea = { titulo: "examen", prioridad: "alta", completada: false };
const tarea2: Tarea = { titulo: "leer", prioridad: "media", completada: true };
const tarea3: Tarea = {
  titulo: "escribir",
  prioridad: "baja",
  completada: true,
};

function nivelPrioridad(t: Tarea): Color {
  switch (t.prioridad) {
    case "baja":
      return "green";

    case "media":
      return "orange";

    case "alta":
      return "red";
  }
}

console.log(`Color de tarea "${tarea.titulo}" :`, nivelPrioridad(tarea));
console.log(`Color de tarea "${tarea2.titulo}" :`, nivelPrioridad(tarea2));
console.log(`Color de tarea "${tarea3.titulo}" :`, nivelPrioridad(tarea3));
