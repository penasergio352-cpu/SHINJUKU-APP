import { randomUUID } from "crypto";
import { Tarea } from "../../domain/entidades/tarea.entity";
import { TareaRepository } from "../../domain/repositorios/tarea.repository";

export class CrearTarea {
  constructor(private readonly repositorio: TareaRepository) {}

  async ejecutar(titulo: string): Promise<Tarea> {
    if (titulo.trim().length === 0) {
      throw new Error("El título no puede estar vacío");
    }

    const tarea = new Tarea(randomUUID(), titulo.trim());
    await this.repositorio.guardar(tarea);
    return tarea;
  }
}