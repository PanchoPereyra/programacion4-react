import { useCallback, useState, type FormEvent } from "react";
import { Directorio } from "./Directorio";

export default function Acceso() {
  const [correo, setCorreo] = useState("");
  const [clave, setClave] = useState("");
  const [aviso, setAviso] = useState("");
  const [sesion, setSesion] = useState(() => localStorage.getItem("token"));
  const sesionVencida = useCallback(() => {
    localStorage.removeItem("token");
    setSesion(null);
    setAviso("Tu sesión venció");
  }, []);

  async function entrar(e: FormEvent) {
    e.preventDefault();
    setAviso("");
    try {
      const r = await fetch(`${import.meta.env.VITE_API_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: correo, password: clave }),
      });
      const d = await r.json();
      if (!r.ok) return setAviso(d.detail);
      localStorage.setItem("token", d.token);
      setSesion(d.token);
    } catch {
      setAviso("No se pudo conectar");
    }
  }

  if (sesion) return <main className="contenedor"><button className="salida" onClick={() => { localStorage.removeItem("token"); setSesion(null); }}>Salir</button><Directorio token={sesion} vencida={sesionVencida} /></main>;
  return <main className="contenedor acceso"><form className="panel entrada" onSubmit={entrar}><h1>Acceder</h1><input type="email" placeholder="Correo" value={correo} onChange={(e) => setCorreo(e.target.value)} required /><input type="password" placeholder="Clave" value={clave} onChange={(e) => setClave(e.target.value)} required /><button>Entrar</button>{aviso && <p className="alerta">{aviso}</p>}</form></main>;
}
