import { Tarea } from "../../domain/entidades/tarea.entity";
import { TareaDatasource } from "../../domain/datasources/tarea.datasources";
import { TareaRepository } from "../../domain/repositorios/tarea.repository";

export class TareaRepositoryImpl implements TareaRepository {
  constructor(private readonly datasource: TareaDatasource) {}

  guardar(tarea: Tarea): Promise<void> {
    return this.datasource.guardar(tarea);
  }

  buscarPorId(id: string): Promise<Tarea | null> {
    return this.datasource.buscarPorId(id);
  }

  listar(): Promise<Tarea[]> {
    return this.datasource.listar();
  }

  eliminar(id: string): Promise<void> {
    return this.datasource.eliminar(id);
  }
}