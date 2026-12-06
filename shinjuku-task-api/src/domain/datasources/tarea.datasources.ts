 import { Tarea } from "../entidades/tarea.entity";

export abstract class TareaDatasource {
  abstract guardar(tarea: Tarea): Promise<void>;
  abstract buscarPorId(id: string): Promise<Tarea | null>;
  abstract listar(): Promise<Tarea[]>;
  abstract eliminar(id: string): Promise<void>;
}