 import { Tarea } from "../entidades/tarea.entity";

 export interface TareaRepository {
   guardar(tarea: Tarea): Promise<void>;
   buscarPorId(id: string): Promise<Tarea | null>;
}