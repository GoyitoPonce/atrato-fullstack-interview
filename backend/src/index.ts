import "reflect-metadata";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { AppDataSource } from "./data-source";
import personasRouter from "./routes/personas";
import "reflect-metadata";

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT ?? 5000);

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => res.json({ ok: true }));
app.use("/api/personas", personasRouter);
app.get("/", (_req, res) => res.send("Backend TS + Express + TypeORM + MySQL"));

AppDataSource.initialize()
  .then(() => {
    app.listen(PORT, () =>
      console.log(`Server listening on http://localhost:${PORT}`)
    );
  })
  .catch((err) => {
    console.error("Error initializing data source:", err);
    process.exit(1);
  });
