 import { DomainError } from "./domain.error";

export class TareaNoEncontradaError extends DomainError {
  constructor(id: string) {
    super(`No existe la tarea con id ${id}`);
  }
}