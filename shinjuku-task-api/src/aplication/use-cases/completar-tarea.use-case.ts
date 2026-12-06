import { Tarea } from "../../domain/entidades/tarea.entity";
import { TareaNoEncontradaError } from "../../domain/errors/tarea-no-encontrada.error";
import { TareaRepository } from "../../domain/repositorios/tarea.repository";

export class CompletarTarea {
  constructor(private readonly repositorio: TareaRepository) {}

  async ejecutar(id: string): Promise<Tarea> {
    const tarea = await this.repositorio.buscarPorId(id);
    if (!tarea) {
      throw new TareaNoEncontradaError(id);
    }

    tarea.completar();
    await this.repositorio.guardar(tarea);
    return tarea;
  }
}