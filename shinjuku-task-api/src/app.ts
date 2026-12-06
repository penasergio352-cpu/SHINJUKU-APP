class Tarea {
  constructor(
    public readonly id: string,
    public titulo: string,
    private completada: boolean = false
  ) {}

  completar(): void {
    this.completada = true;
  }

  estaCompletada(): boolean {
    return this.completada;
  }
}
interface RepositorioTareas {
  guardar(tarea: Tarea): Promise<void>;
  buscarPorId(id: string): Promise<Tarea | null>;
}

class RepositorioTareasMemoria implements RepositorioTareas {
  private tareas: Tarea[] = [];

  async guardar(tarea: Tarea): Promise<void> {
    this.tareas.push(tarea);
  }

  async buscarPorId(id: string): Promise<Tarea | null> {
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