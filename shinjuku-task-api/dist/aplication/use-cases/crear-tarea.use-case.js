"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CrearTarea = void 0;
const crypto_1 = require("crypto");
const tarea_entity_1 = require("../../domain/entidades/tarea.entity");
class CrearTarea {
    repositorio;
    constructor(repositorio) {
        this.repositorio = repositorio;
    }
    async ejecutar(titulo) {
        if (titulo.trim().length === 0) {
            throw new Error("El título no puede estar vacío");
        }
        const tarea = new tarea_entity_1.Tarea((0, crypto_1.randomUUID)(), titulo.trim());
        await this.repositorio.guardar(tarea);
        return tarea;
    }
}
exports.CrearTarea = CrearTarea;
