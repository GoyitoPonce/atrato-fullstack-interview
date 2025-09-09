import { Router } from "express";
import { Personas } from "../controller/personas";

const router = Router();

// CRUD limpio: solo define rutas → controller maneja la lógica
router.get("/", Personas.list);
router.get("/:id", Personas.getById);
router.post("/", Personas.create);
router.put("/:id", Personas.update);
router.delete("/:id", Personas.remove);

export default router;
