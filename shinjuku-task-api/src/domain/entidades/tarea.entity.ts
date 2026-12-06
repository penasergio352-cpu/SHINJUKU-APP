export class Tarea {
  constructor(
    public readonly id: string,
    public readonly titulo: string,
    private completada: boolean = false
  ) {}

  completar(): void {
    this.completada = true;
  }

  estaCompletada(): boolean {
    return this.completada;
  }
}