import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { maskPan } from "../utils/mask"; // 👈 importa el helper

interface CardInfo {
  number: string;
  type: string;
  cvv: string;
  pin: string;
  expiration: string;
}

interface Persona {
  id: number;
  email: string;
  phone: string;
  name: string;
  middleName?: string | null;
  fLastName: string;
  sLastName: string;
  birthday: string;
  status: string;
  assignedAnalyst: string;
  cardInfo: CardInfo;
}

interface Props {
  persona: Persona;
  /** Muestra CVV/PIN (por defecto false). ¡Evita habilitarlo en producción! */
  showSensitive?: boolean;
}

const PersonCard: React.FC<Props> = ({ persona, showSensitive = false }) => {
  const maskedNumber = maskPan(persona.cardInfo.number);
  const expires = new Date(persona.cardInfo.expiration).toLocaleDateString();

  return (
    <div className="card shadow-sm rounded p-3" style={{ maxWidth: "900px" }}>
      {/* Desktop / tablet */}
      <div className="d-none d-md-flex">
        {/* Columna izquierda */}
        <div className="pe-3 flex-fill">
          <h5 className="mb-3">
            {persona.name}{" "}
            {persona.middleName ? persona.middleName + " " : ""}
            {persona.fLastName} {persona.sLastName}
          </h5>
          <p className="mb-1"><strong>Email:</strong> {persona.email}</p>
          <p className="mb-1"><strong>Teléfono:</strong> {persona.phone}</p>
          <p className="mb-1"><strong>Fecha de nacimiento:</strong> {persona.birthday}</p>
          <p className="mb-1"><strong>Status:</strong> {persona.status}</p>
          <p className="mb-1"><strong>Analista asignado:</strong> {persona.assignedAnalyst}</p>
        </div>

        {/* Línea divisoria */}
        <div
          className="border-start mx-3"
          style={{ minHeight: "100%", borderWidth: "2px" }}
        ></div>

        {/* Columna derecha */}
        <div className="ps-3 flex-fill">
          <h6 className="mb-3">Información de tarjeta</h6>
          <p className="mb-1"><strong>Número:</strong> {maskedNumber}</p>
          <p className="mb-1"><strong>Tipo:</strong> {persona.cardInfo.type}</p>

          {/* Sensibles: ocultos por defecto */}
          {showSensitive ? (
            <>
              <p className="mb-1"><strong>CVV:</strong> {persona.cardInfo.cvv}</p>
              <p className="mb-1"><strong>PIN:</strong> {persona.cardInfo.pin}</p>
            </>
          ) : (
            <>
              <p className="mb-1"><strong>CVV:</strong> ***</p>
              <p className="mb-1"><strong>PIN:</strong> ****</p>
            </>
          )}

          <p className="mb-1"><strong>Expira:</strong> {expires}</p>
        </div>
      </div>

      {/* Vista móvil (una sola línea con wrap) */}
      <div className="d-flex d-md-none flex-wrap">
        <p className="mb-0 me-3"><strong>Nombre:</strong> {persona.name} {persona.fLastName} {persona.sLastName}</p>
        <p className="mb-0 me-3"><strong>Email:</strong> {persona.email}</p>
        <p className="mb-0 me-3"><strong>Tel:</strong> {persona.phone}</p>
        <p className="mb-0 me-3"><strong>Nacimiento:</strong> {persona.birthday}</p>
        <p className="mb-0 me-3"><strong>Status:</strong> {persona.status}</p>
        <p className="mb-0 me-3"><strong>Analista:</strong> {persona.assignedAnalyst}</p>
        <p className="mb-0 me-3"><strong>Tarjeta:</strong> {maskedNumber}</p>
        <p className="mb-0 me-3"><strong>Tipo:</strong> {persona.cardInfo.type}</p>
        {showSensitive ? (
          <>
            <p className="mb-0 me-3"><strong>CVV:</strong> {persona.cardInfo.cvv}</p>
            <p className="mb-0 me-3"><strong>PIN:</strong> {persona.cardInfo.pin}</p>
          </>
        ) : (
          <>
            <p className="mb-0 me-3"><strong>CVV:</strong> ***</p>
            <p className="mb-0 me-3"><strong>PIN:</strong> ****</p>
          </>
        )}
        <p className="mb-0"><strong>Expira:</strong> {expires}</p>
      </div>
    </div>
  );
};

export default PersonCard;
