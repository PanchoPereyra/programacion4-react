import { useState, type FormEvent } from "react";

export function AltaPersona({ token, alCrear, vencida }: { token: string; alCrear: () => void; vencida: () => void }) {
  const [nombre, setNombre] = useState("");
  const [edad, setEdad] = useState("");
  const [correo, setCorreo] = useState("");
  const [clave, setClave] = useState("");
  const [pais, setPais] = useState("1");
  const [aviso, setAviso] = useState("");
  const [correcto, setCorrecto] = useState("");

  async function guardar(e: FormEvent) {
    e.preventDefault();
    setAviso(""); setCorrecto("");
    try {
      const r = await fetch(`${import.meta.env.VITE_API_URL}/user`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ name: nombre, age: Number(edad), email: correo, password: clave, country_id: Number(pais) }),
      });
      if (r.status === 401) return vencida();
      const d = await r.json();
      if (!r.ok) {
        setAviso(Array.isArray(d.detail) ? d.detail.map((x: { msg: string }) => x.msg).join(", ") : d.detail);
        return;
      }
      setCorrecto(d.message || "Persona creada");
      setNombre(""); setEdad(""); setCorreo(""); setClave("");
      alCrear();
    } catch { setAviso("No se pudo conectar"); }
  }

  return (
    <section className="mb-[18px] rounded-xl border border-[#dbe2e8] bg-white p-[22px]">
      <h2 className="my-[0.83em] text-[1.5em] font-bold">Nueva persona</h2>
      <form className="flex flex-wrap items-center gap-2" onSubmit={guardar}>
        <input
          className="min-w-0 flex-[1_1_150px] rounded-md border border-[#bcc7d0] px-[10px] py-[9px]"
          placeholder="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
        />
        <input
          className="min-w-0 flex-[1_1_150px] rounded-md border border-[#bcc7d0] px-[10px] py-[9px]"
          type="number"
          placeholder="Edad"
          min="0"
          value={edad}
          onChange={(e) => setEdad(e.target.value)}
          required
        />
        <input
          className="min-w-0 flex-[1_1_150px] rounded-md border border-[#bcc7d0] px-[10px] py-[9px]"
          type="email"
          placeholder="Correo"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
          required
        />
        <input
          className="min-w-0 flex-[1_1_150px] rounded-md border border-[#bcc7d0] px-[10px] py-[9px]"
          type="password"
          placeholder="Clave"
          minLength={4}
          value={clave}
          onChange={(e) => setClave(e.target.value)}
          required
        />
        <select
          className="min-w-0 flex-[1_1_150px] rounded-md border border-[#bcc7d0] px-[10px] py-[9px]"
          value={pais}
          onChange={(e) => setPais(e.target.value)}
        >
          <option value="1">Argentina</option>
          <option value="2">Brasil</option>
        </select>
        <button className="cursor-pointer rounded-md bg-[#325f8c] px-[14px] py-[9px] text-white">
          Crear
        </button>
      </form>
      {aviso && <p className="my-4 font-bold text-[#b3261e]">{aviso}</p>}
      {correcto && <p className="my-4 font-bold text-[#2e7d32]">{correcto}</p>}
    </section>
  );
}
