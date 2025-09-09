export interface CardInfo {
  number: string;
  type: string;
  cvv: string;
  pin: string;
  expiration: string; // ISO
}

export type PersonaStatus = "PENDIENTE" | "APROBADO" | "RECHAZADO";

export interface Persona {
  id?: number;
  email: string;
  phone: string;
  name: string;
  middleName?: string | null;
  fLastName: string;
  sLastName: string;
  birthday: string;      // YYYY-MM-DD
  status: PersonaStatus;
  assignedAnalyst: string;
  cardInfo: CardInfo;
}
