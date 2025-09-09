// src/pages/UserPage.tsx
import React, { useEffect, useState } from "react";
import PersonCard from "../components/PersonCard";

type CardInfo = {
  number: string;
  type: string;
  cvv: string;
  pin: string;
  expiration: string; // puede venir como YYYY-MM-DD desde el form
};

type Persona = {
  id: number;
  email: string;
  phone: string;
  name: string;
  middleName?: string | null;
  fLastName: string;
  sLastName: string;
  birthday: string; // YYYY-MM-DD
  status: string; // "PENDIENTE" | "APROBADO" | "RECHAZADO"
  assignedAnalyst: string;
  cardInfo: CardInfo;
};

const API = process.env.REACT_APP_API_URL || "http://localhost:5000";

export default function UserPage() {
  const [persona, setPersona] = useState<Persona | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState<string | null>(null);

  const [form, setForm] = useState<Omit<Persona, "id">>({
    email: "",
    phone: "",
    name: "",
    middleName: null,
    fLastName: "",
    sLastName: "",
    birthday: "",                // YYYY-MM-DD
    status: "PENDIENTE",
    assignedAnalyst: "",
    cardInfo: {
      number: "",
      type: "",
      cvv: "",
      pin: "",
      expiration: "",           // YYYY-MM-DD (desde <input type="date">)
    },
  });

  const fetchPersonas = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API}/api/personas`, {
        cache: "no-store",
        headers: { "Cache-Control": "no-cache" },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data: Persona[] = await res.json();

      // ✅ mostrar SIEMPRE el último registro de la lista
      setPersona(data[data.length - 1] ?? null);
      setError(null);
    } catch (e: any) {
      setError(e?.message ?? "Error al cargar");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void fetchPersonas();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;

    if (name.startsWith("cardInfo.")) {
      const field = name.replace("cardInfo.", "");
      setForm((prev) => ({
        ...prev,
        cardInfo: { ...prev.cardInfo, [field]: value },
      }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // Si el backend espera ISO para expiration, convertimos YYYY-MM-DD → ISO a medianoche UTC
      const body = {
        ...form,
        cardInfo: {
          ...form.cardInfo,
          expiration: form.cardInfo.expiration
            ? new Date(form.cardInfo.expiration + "T00:00:00Z").toISOString()
            : "",
        },
      };

      const res = await fetch(`${API}/api/personas`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Cache-Control": "no-cache",
        },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error(`Error creando persona: ${res.status}`);

      await fetchPersonas(); // 🔁 vuelve a consultar GET /api/personas (sin cache)

      // Limpia el formulario
      setForm({
        email: "",
        phone: "",
        name: "",
        middleName: null,
        fLastName: "",
        sLastName: "",
        birthday: "",
        status: "PENDIENTE",
        assignedAnalyst: "",
        cardInfo: { number: "", type: "", cvv: "", pin: "", expiration: "" },
      });

      alert("Usuario creado con éxito ✅");
    } catch (e: any) {
      alert(`Error: ${e?.message}`);
    }
  };

  if (loading) return <div className="p-3">Cargando…</div>;
  if (error)   return <div className="alert alert-danger m-3">Error: {error}</div>;

  return (
    <div className="container mt-5">
      {/* Formulario Bootstrap */}
      <div className="card p-4 mb-4 shadow-sm">
        <h5>Crear nuevo usuario</h5>
        <form onSubmit={handleSubmit} className="row g-3">
          <div className="col-md-6">
            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email"
              className="form-control"
              required
            />
          </div>
          <div className="col-md-6">
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="Teléfono"
              className="form-control"
              required
            />
          </div>

          <div className="col-md-4">
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Nombre"
              className="form-control"
              required
            />
          </div>
          <div className="col-md-4">
            <input
              name="middleName"
              value={form.middleName ?? ""}
              onChange={handleChange}
              placeholder="Segundo nombre"
              className="form-control"
            />
          </div>
          <div className="col-md-4">
            <input
              name="fLastName"
              value={form.fLastName}
              onChange={handleChange}
              placeholder="Apellido paterno"
              className="form-control"
              required
            />
          </div>
          <div className="col-md-4">
            <input
              name="sLastName"
              value={form.sLastName}
              onChange={handleChange}
              placeholder="Apellido materno"
              className="form-control"
              required
            />
          </div>

          <div className="col-md-4">
            <input
              type="date"
              name="birthday"
              value={form.birthday}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          <div className="col-md-4">
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              className="form-select"
            >
              <option value="PENDIENTE">PENDIENTE</option>
              <option value="APROBADO">APROBADO</option>
              <option value="RECHAZADO">RECHAZADO</option>
            </select>
          </div>

          <div className="col-md-6">
            <input
              name="assignedAnalyst"
              value={form.assignedAnalyst}
              onChange={handleChange}
              placeholder="Analista asignado"
              className="form-control"
              required
            />
          </div>

          {/* Card Info */}
          <h6>Datos de tarjeta</h6>
          <div className="col-md-6">
            <input
              name="cardInfo.number"
              value={form.cardInfo.number}
              onChange={handleChange}
              placeholder="Número de tarjeta"
              className="form-control"
              required
            />
          </div>
          <div className="col-md-6">
            <input
              name="cardInfo.type"
              value={form.cardInfo.type}
              onChange={handleChange}
              placeholder="Tipo (Visa/Mastercard)"
              className="form-control"
              required
            />
          </div>
          <div className="col-md-4">
            <input
              name="cardInfo.cvv"
              value={form.cardInfo.cvv}
              onChange={handleChange}
              placeholder="CVV"
              className="form-control"
              required
            />
          </div>
          <div className="col-md-4">
            <input
              name="cardInfo.pin"
              value={form.cardInfo.pin}
              onChange={handleChange}
              placeholder="PIN"
              className="form-control"
              required
            />
          </div>
          <div className="col-md-4">
            <input
              type="date"
              name="cardInfo.expiration"
              value={form.cardInfo.expiration}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          <div className="col-12">
            <button type="submit" className="btn btn-success">
              Crear
            </button>
          </div>
        </form>
      </div>

      {/* Mostrar último registro */}
      {persona ? (
        <div className="d-flex justify-content-center">
          <PersonCard persona={persona} />
        </div>
      ) : (
        <div className="text-muted">No hay personas.</div>
      )}
    </div>
  );
}
