import { useEffect, useState } from "react";
import { Ficha } from "./Ficha";

type Persona = { id: number; name: string };

export function Directorio({ token }: { token: string }) {
  const [personas, setPersonas] = useState<Persona[]>([]);
  const [nombre, setNombre] = useState("");
  const [elegida, setElegida] = useState<number>();
  const [estado, setEstado] = useState("Esperando...");

  useEffect(() => {
    async function iniciar() {
      const cabecera = { Authorization: `Bearer ${token}` };
      const base = import.meta.env.VITE_API_URL;
      try {
        const lista = await fetch(`${base}/user`, { headers: cabecera });
        const datos = await lista.json();
        if (!lista.ok) return setEstado(datos.detail);
        setPersonas(datos);
        setEstado("");

        const yo = await fetch(`${base}/user/me/id`, { headers: cabecera });
        if (yo.ok) {
          const identificador = await yo.json();
          const perfil = await fetch(`${base}/user/${identificador.id}`, { headers: cabecera });
          if (perfil.ok) setNombre((await perfil.json()).name);
        }
      } catch {
        setEstado("No se pudo conectar");
      }
    }
    iniciar();
  }, [token]);

  if (estado) return <p className="alerta">{estado}</p>;
  return (
    <>
      <h1>{nombre ? `Hola, ${nombre}` : "Hola"}</h1>
      <div className="dos-columnas">
        <section className="panel">
          <h2>Personas</h2>
          <ul>{personas.map((p) => (
            <li key={p.id}><button className="texto" onClick={() => setElegida(p.id)}>{p.name}</button></li>
          ))}</ul>
        </section>
        <section className="panel">
          {elegida ? <Ficha token={token} id={elegida} /> : <p>Elige una persona.</p>}
        </section>
      </div>
    </>
  );
}
