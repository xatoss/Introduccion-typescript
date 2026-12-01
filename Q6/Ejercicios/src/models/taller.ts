import { Docente } from "./docente";
import { Plazas } from "./plazas";
export interface Taller {
  readonly id: number;
  titulo: string;
  categoriaId: string;
  fecha: string;
  precio: number;
  plazas: Plazas;
  docente: Docente;
  descripcion: string;
}
