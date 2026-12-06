import { CrearTarea } from "./aplication/use-cases/crear-tarea.use-case";
import { CompletarTarea } from "./aplication/use-cases/completar-tarea.use-case";
import { ListarTareas } from "./aplication/use-cases/listar-tareas.use-case";
import { EliminarTarea } from "./aplication/use-cases/eliminar-tarea.use-case";
import { DomainError } from "./domain/errors/domain.error";
import { TareaMemoriaDatasource } from "./infrastructure/datasources/tarea-memoria.datasources";
import { TareaRepositoryImpl } from "./infrastructure/repositorios/tarea.repository.impl";

async function main() {
  // Composición: aquí se eligen las implementaciones concretas
  const repositorio = new TareaRepositoryImpl(new TareaMemoriaDatasource());

  const crearTarea = new CrearTarea(repositorio);
  const completarTarea = new CompletarTarea(repositorio);
  const listarTareas = new ListarTareas(repositorio);
  const eliminarTarea = new EliminarTarea(repositorio);

  // Crear y completar
  const tarea = await crearTarea.ejecutar("Aprender Clean Architecture");
  console.log("Creada:", tarea.id, tarea.titulo);

  const completada = await completarTarea.ejecutar(tarea.id);
  console.log("¿Completada?", completada.estaCompletada());

  // Error de regla de negocio (lo lanza la entidad)
  try {
    await completarTarea.ejecutar(tarea.id);
  } catch (e) {
    console.log("Error 1:", (e as Error).message);
  }

  // Error de tarea inexistente (lo lanza el caso de uso)
  try {
    await completarTarea.ejecutar("no-existe");
  } catch (e) {
    console.log("Error 2:", (e as Error).message, "| ¿DomainError?", e instanceof DomainError);
  }

  // Listar con filtros
  await crearTarea.ejecutar("Practicar Jest");

  console.log("Completadas:", (await listarTareas.ejecutar({ completada: true })).length);
  console.log("Pendientes:", (await listarTareas.ejecutar({ completada: false })).length);
  console.log("Total:", (await listarTareas.ejecutar()).length);

  // Eliminar
  await eliminarTarea.ejecutar(tarea.id);
  console.log("Total después de eliminar:", (await listarTareas.ejecutar()).length);

  try {
    await eliminarTarea.ejecutar("no-existe");
  } catch (e) {
    console.log("Error 3:", (e as Error).message);
  }
}

main();