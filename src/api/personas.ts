import { Persona } from "../types";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const jsonHeaders = {
  "Content-Type": "application/json",
};

export async function listPersonas(): Promise<Persona[]> {
  const res = await fetch(`${BASE_URL}/api/personas`);
  if (!res.ok) throw new Error(`Error listando: ${res.status}`);
  return res.json();
}

export async function getPersona(id: number): Promise<Persona> {
  const res = await fetch(`${BASE_URL}/api/personas/${id}`);
  if (!res.ok) throw new Error(`Error obteniendo: ${res.status}`);
  return res.json();
}

export async function createPersona(data: Persona): Promise<{ id: number }> {
  const res = await fetch(`${BASE_URL}/api/personas`, {
    method: "POST",
    headers: jsonHeaders,
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(`Error creando: ${res.status}`);
  return res.json();
}

export async function updatePersona(id: number, data: Partial<Persona>): Promise<void> {
  const res = await fetch(`${BASE_URL}/api/personas/${id}`, {
    method: "PUT",
    headers: jsonHeaders,
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(`Error actualizando: ${res.status}`);
}

export async function deletePersona(id: number): Promise<void> {
  const res = await fetch(`${BASE_URL}/api/personas/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error(`Error eliminando: ${res.status}`);
}
