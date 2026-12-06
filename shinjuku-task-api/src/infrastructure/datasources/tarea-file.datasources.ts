import fs from "fs/promises";
import path from "path";
import { Tarea } from "../../domain/entidades/tarea.entity";
import { TareaDatasource } from "../../domain/datasources/tarea.datasources";

interface TareaGuardada {
  id: string;
  titulo: string;
  completada: boolean;
}

export class TareaFileDatasource implements TareaDatasource {
  constructor(private readonly filePath: string) {}

  private async leerTodas(): Promise<Tarea[]> {
    try {
      const contenido = await fs.readFile(this.filePath, "utf-8");
      const lista = JSON.parse(contenido) as TareaGuardada[];
      return lista.map((o) => new Tarea(o.id, o.titulo, o.completada));
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
      throw error;
    }
  }

  private async escribirTodas(tareas: Tarea[]): Promise<void> {
    const datos: TareaGuardada[] = tareas.map((t) => ({
      id: t.id,
      titulo: t.titulo,
      completada: t.estaCompletada(),
    }));
    await fs.mkdir(path.dirname(this.filePath), { recursive: true });
    await fs.writeFile(this.filePath, JSON.stringify(datos, null, 2));
  }

  async guardar(tarea: Tarea): Promise<void> {
    const todas = await this.leerTodas();
    const indice = todas.findIndex((t) => t.id === tarea.id);
    if (indice >= 0) {
      todas[indice] = tarea;
    } else {
      todas.push(tarea);
    }
    await this.escribirTodas(todas);
  }

  async buscarPorId(id: string): Promise<Tarea | null> {
    const todas = await this.leerTodas();
    return todas.find((t) => t.id === id) ?? null;
  }

  async listar(): Promise<Tarea[]> {
    return this.leerTodas();
  }

  async eliminar(id: string): Promise<void> {
    const todas = await this.leerTodas();
    await this.escribirTodas(todas.filter((t) => t.id !== id));
  }
}