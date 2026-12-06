import { DomainError } from "../errors/domain.error";
export class Tarea {
  constructor(
    public readonly id: string,
    public readonly titulo: string,
    private completada: boolean = false
  ) {}

  completar(): void {
  if (this.completada) {
    throw new DomainError("La tarea ya está completada");
  }
  this.completada = true;
}

  estaCompletada(): boolean {
    return this.completada;
  }
}