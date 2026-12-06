import { Tarea } from "../../domain/entidades/tarea.entity";
import { TareaRepository } from "../../domain/repositorios/tarea.repository";

export class TareaMemoriaRepository implements TareaRepository {
  private readonly tareas: Tarea[] = [];

  async guardar(tarea: Tarea): Promise<void> {
    this.tareas.push(tarea);
  }

  async buscarPorId(id: string): Promise<Tarea | null> {
    return this.tareas.find((tarea) => tarea.id === id) ?? null;
  }
}