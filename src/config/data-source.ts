import "reflect-metadata";
import { DataSource } from "typeorm";

import { DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME } from "./env";

const isDev = process.env.NODE_ENV !== "production";

export const appDataSource = new DataSource({
  type: "postgres",

  host: DB_HOST,
  port: DB_PORT,

  username: DB_USER,
  password: DB_PASSWORD,
  database: DB_NAME,

  // In development, synchronize keeps the schema up to date automatically.
  // In production, set NODE_ENV=production and use `pnpm run migration:run`.
  synchronize: isDev,

  logging: isDev,

  entities: isDev ? ["src/entities/*.ts"] : ["dist/entities/*.js"],
  migrations: isDev ? ["src/migrations/*.ts"] : ["dist/migrations/*.js"],
  migrationsTableName: "migrations",
  subscribers: [],
});
