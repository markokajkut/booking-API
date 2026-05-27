import "reflect-metadata";
import { DataSource } from "typeorm";

import { DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME } from "./env";

export const appDataSource = new DataSource({
  type: "postgres",

  host: DB_HOST,
  port: DB_PORT,

  username: DB_USER,
  password: DB_PASSWORD,
  database: DB_NAME,

  synchronize: true,

  logging: true,

  entities: ["src/entities/*.ts"],
  migrations: [],
  subscribers: [],
});
