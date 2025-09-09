import { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { Persona } from "../entities/Persona";
import { z } from "zod";
import { sanitizeOut } from "../utils";

const repo = () => AppDataSource.getRepository(Persona);

const cardInfoSchema = z.object({
  number: z.string().min(12),
  type: z.string().min(2),
  cvv: z.string().min(3),
  pin: z.string().min(4),
  expiration: z.string() // ISO/fecha
});

const personaSchema = z.object({
  email: z.string().email(),
  phone: z.string().min(7),
  name: z.string().min(1),
  middleName: z.string().nullable().optional(),
  fLastName: z.string().min(1),
  sLastName: z.string().min(1),
  birthday: z.string(), // YYYY-MM-DD
  status: z.enum(["PENDIENTE", "APROBADO", "RECHAZADO"]).default("PENDIENTE"),
  assignedAnalyst: z.string().min(1),
  cardInfo: cardInfoSchema
});

export class Personas {
  static create = async (req: Request, res: Response) => {
    const parsed = personaSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ errors: parsed.error.flatten() });

    const data = parsed.data;
    const persona = repo().create({
      ...data,
      cardInfo: { ...data.cardInfo, expiration: new Date(data.cardInfo.expiration) }
    });

    const saved = await repo().save(persona);
    return res.status(201).json({ id: saved.id });
  };

  static list = async (_req: Request, res: Response) => {
    const all = await repo().find();
    return res.json(all.map(sanitizeOut));
  };

  static getById = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const one = await repo().findOne({ where: { id } });
    if (!one) return res.status(404).json({ message: "No encontrado" });
    return res.json(sanitizeOut(one));
  };

  static update = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const parsed = personaSchema.partial().safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ errors: parsed.error.flatten() });

    const existing = await repo().findOne({ where: { id } });
    if (!existing) return res.status(404).json({ message: "No encontrado" });

    const data: any = parsed.data;
    if (data.cardInfo?.expiration) {
      data.cardInfo.expiration = new Date(data.cardInfo.expiration);
    }

    repo().merge(existing, data);
    await repo().save(existing);
    return res.json({ message: "Actualizado" });
  };

  static remove = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const r = await repo().delete(id);
    if (!r.affected) return res.status(404).json({ message: "No encontrado" });
    return res.json({ message: "Eliminado" });
  };
}
