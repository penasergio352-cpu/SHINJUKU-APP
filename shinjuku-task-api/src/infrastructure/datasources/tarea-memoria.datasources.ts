import { Tarea } from "../../domain/entidades/tarea.entity";
import { TareaDatasource } from "../../domain/datasources/tarea.datasources";

export class TareaMemoriaDatasource implements TareaDatasource {
  private tareas: Tarea[] = [];

  async guardar(tarea: Tarea): Promise<void> {
    const indice = this.tareas.findIndex((t) => t.id === tarea.id);
    if (indice >= 0) {
      this.tareas[indice] = tarea;
    } else {
      this.tareas.push(tarea);
    }
  }

  async buscarPorId(id: string): Promise<Tarea | null> {
    return this.tareas.find((t) => t.id === id) ?? null;
  }

  async listar(): Promise<Tarea[]> {
    return [...this.tareas];
  }

  async eliminar(id: string): Promise<void> {
    this.tareas = this.tareas.filter((t) => t.id !== id);
    
  }
}