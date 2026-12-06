"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Tarea {
    id;
    titulo;
    completada;
    constructor(id, titulo, completada = false) {
        this.id = id;
        this.titulo = titulo;
        this.completada = completada;
    }
    completar() {
        this.completada = true;
    }
    estaCompletada() {
        return this.completada;
    }
}
class RepositorioTareasMemoria {
    tareas = [];
    async guardar(tarea) {
        this.tareas.push(tarea);
    }
    async buscarPorId(id) {
        return this.tareas.find((t) => t.id === id) ?? null;
    }
}
async function main() {
    const repositorio = new RepositorioTareasMemoria();
    const tarea = new Tarea("1", "Aprender Clean Architecture");
    await repositorio.guardar(tarea);
    const encontrada = await repositorio.buscarPorId("1");
    console.log("Encontrada:", encontrada?.titulo);
    console.log("¿Completada?", encontrada?.estaCompletada());
    encontrada?.completar();
    console.log("¿Completada ahora?", encontrada?.estaCompletada());
    const noExiste = await repositorio.buscarPorId("99");
    console.log("Id 99:", noExiste);
}
main();
