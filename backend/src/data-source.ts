import "reflect-metadata";
import dotenv from "dotenv";
import { DataSource } from "typeorm";
import { Persona } from "./entities/Persona";

dotenv.config();

export const AppDataSource = new DataSource({
  type: "mysql",
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT ?? 3306),
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  // OJO: en prod usa migraciones; sync solo para dev
  synchronize: process.env.TYPEORM_SYNC === "true",
  logging: false,
  entities: [Persona],
  subscribers: [],
  migrations: []
});
