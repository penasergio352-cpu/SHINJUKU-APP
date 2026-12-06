import { crearContenedor } from "./config/container";
import { envs } from "./config/envs";
import { DomainError } from "./domain/errors/domain.error";

async function main() {
  console.log("Usando datasource:", envs.DATASOURCE);

  const { crearTarea, completarTarea, listarTareas, eliminarTarea } = crearContenedor();

  const tarea = await crearTarea.ejecutar("Aprender Clean Architecture");
  console.log("Creada:", tarea.id, tarea.titulo);

  const completada = await completarTarea.ejecutar(tarea.id);
  console.log("¿Completada?", completada.estaCompletada());

  try {
    await completarTarea.ejecutar(tarea.id);
  } catch (e) {
    console.log("Error 1:", (e as Error).message);
  }

  try {
    await completarTarea.ejecutar("no-existe");
  } catch (e) {
    console.log("Error 2:", (e as Error).message, "| ¿DomainError?", e instanceof DomainError);
  }

  await crearTarea.ejecutar("Practicar Jest");

  console.log("Completadas:", (await listarTareas.ejecutar({ completada: true })).length);
  console.log("Pendientes:", (await listarTareas.ejecutar({ completada: false })).length);
  console.log("Total:", (await listarTareas.ejecutar()).length);

  await eliminarTarea.ejecutar(tarea.id);
  console.log("Total después de eliminar:", (await listarTareas.ejecutar()).length);
}

main();