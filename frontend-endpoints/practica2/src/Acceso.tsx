import { useState, type FormEvent } from "react";
import { Directorio } from "./Directorio";

export default function Acceso() {
  const [correo, setCorreo] = useState("");
  const [clave, setClave] = useState("");
  const [aviso, setAviso] = useState("");
  const [sesion, setSesion] = useState(() => localStorage.getItem("token"));

  async function entrar(event: FormEvent) {
    event.preventDefault();
    setAviso("");
    try {
      const respuesta = await fetch(`${import.meta.env.VITE_API_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: correo, password: clave }),
      });
      const datos = await respuesta.json();
      if (!respuesta.ok) return setAviso(datos.detail);
      localStorage.setItem("token", datos.token);
      setSesion(datos.token);
    } catch {
      setAviso("No se pudo conectar");
    }
  }

  if (sesion) {
    return (
      <main className="contenedor">
        <button
          className="salida"
          onClick={() => {
            localStorage.removeItem("token");
            setSesion(null);
          }}
        >
          Salir
        </button>
        <Directorio token={sesion} />
      </main>
    );
  }

  return (
    <main className="contenedor acceso">
      <form className="panel entrada" onSubmit={entrar}>
        <h1>Acceder</h1>
        <input type="email" placeholder="Correo" value={correo} onChange={(e) => setCorreo(e.target.value)} required />
        <input type="password" placeholder="Clave" value={clave} onChange={(e) => setClave(e.target.value)} required />
        <button>Entrar</button>
        {aviso && <p className="alerta">{aviso}</p>}
      </form>
    </main>
  );
}
