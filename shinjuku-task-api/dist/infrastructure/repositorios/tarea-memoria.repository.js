"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TareaMemoriaRepository = void 0;
class TareaMemoriaRepository {
    tareas = [];
    async guardar(tarea) {
        this.tareas.push(tarea);
    }
    async buscarPorId(id) {
        return this.tareas.find((tarea) => tarea.id === id) ?? null;
    }
}
exports.TareaMemoriaRepository = TareaMemoriaRepository;
