import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import personasRouter from "./routes/personas.js";

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT ?? 5000);

// Middlewares
app.use(cors());
app.use(express.json());

// Home (equivalente a tu server.js)
app.get("/", (_req, res) => {
  res.send("Hello from backend (TypeScript + Express + MySQL)");
});

// Rutas de ejemplo
app.use("/api/personas", personasRouter);

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
