"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Tarea = void 0;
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
exports.Tarea = Tarea;
