import { Tarea } from "../../domain/entidades/tarea.entity";
import { TareaRepository } from "../../domain/repositorios/tarea.repository";

export interface FiltroTareas {
  completada?: boolean;
}

export class ListarTareas {
  constructor(private readonly repositorio: TareaRepository) {}

  async ejecutar(filtro: FiltroTareas = {}): Promise<Tarea[]> {
    const tareas = await this.repositorio.listar();

    if (filtro.completada === undefined) {
      return tareas;
    }
    return tareas.filter((t) => t.estaCompletada() === filtro.completada);
  }
}