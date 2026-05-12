import { existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { loadEnvFile } from "node:process";
import { fileURLToPath } from "node:url";
import { defineConfig } from "drizzle-kit";
import { env } from "./env";

const packageDir = dirname(fileURLToPath(import.meta.url));
const envFilePaths = [resolve(packageDir, ".env"), resolve(packageDir, "../../.env")];

for (const envFilePath of envFilePaths) {
  if (existsSync(envFilePath)) {
    loadEnvFile(envFilePath);
  }
}

export default defineConfig({
  out: "./drizzle",
  schema: "./src/schema/index.ts",
  dialect: "postgresql",
  casing: "snake_case",
  dbCredentials: {
    url: env().DATABASE_URL,
  },
  schemaFilter: ["public", "auth", "main"],
});
