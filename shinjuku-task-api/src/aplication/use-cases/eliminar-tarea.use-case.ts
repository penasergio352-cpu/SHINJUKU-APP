 import { TareaNoEncontradaError } from "../../domain/errors/tarea-no-encontrada.error";
import { TareaRepository } from "../../domain/repositorios/tarea.repository";

export class EliminarTarea {
  constructor(private readonly repositorio: TareaRepository) {}

  async ejecutar(id: string): Promise<void> {
    const tarea = await this.repositorio.buscarPorId(id);
    if (!tarea) {
      throw new TareaNoEncontradaError(id);
    }
    await this.repositorio.eliminar(id);
  }
}