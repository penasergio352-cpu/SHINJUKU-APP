import "dotenv/config";
import { get } from "env-var";

export const envs = {
  DATASOURCE: get("DATASOURCE").default("memory").asEnum(["memory", "file"]),
  DATA_FILE: get("DATA_FILE").default("data/tareas.json").asString(),
};