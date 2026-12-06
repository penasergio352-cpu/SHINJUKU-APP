import { CrearTarea } from "../aplication/use-cases/crear-tarea.use-case";
import { CompletarTarea } from "../aplication/use-cases/completar-tarea.use-case";
import { ListarTareas } from "../aplication/use-cases/listar-tareas.use-case";
import { EliminarTarea } from "../aplication/use-cases/eliminar-tarea.use-case";
import { TareaDatasource } from "../domain/datasources/tarea.datasources";
import { TareaMemoriaDatasource } from "../infrastructure/datasources/tarea-memoria.datasources";
import { TareaFileDatasource } from "../infrastructure/datasources/tarea-file.datasources";
import { TareaRepositoryImpl } from "../infrastructure/repositorios/tarea.repository.impl";
import { envs } from "./envs";

export function crearContenedor() {
  // 1. Elegir la tecnología según la configuración
  const datasource: TareaDatasource =
    envs.DATASOURCE === "file"
      ? new TareaFileDatasource(envs.DATA_FILE)
      : new TareaMemoriaDatasource();

  // 2. Inyectar el datasource al repositorio
  const repositorio = new TareaRepositoryImpl(datasource);

  // 3. Inyectar el repositorio a cada caso de uso
  return {
    crearTarea: new CrearTarea(repositorio),
    completarTarea: new CompletarTarea(repositorio),
    listarTareas: new ListarTareas(repositorio),
    eliminarTarea: new EliminarTarea(repositorio),
  };
}