import { useEffect, useState, type FormEvent } from "react";
import { Ficha } from "./Ficha";

type Persona = { id: number; name: string };

export function Directorio({ token }: { token: string }) {
  const [personas, setPersonas] = useState<Persona[]>([]);
  const [nombre, setNombre] = useState("");
  const [elegida, setElegida] = useState<number>();
  const [busqueda, setBusqueda] = useState("");
  const [ruta, setRuta] = useState("/user");
  const [espera, setEspera] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setEspera(true);
    setError("");
    fetch(`${import.meta.env.VITE_API_URL}${ruta}`, {
      headers: { Authorization: `Bearer ${token}` },
    }).then(async (r) => {
      const d = await r.json();
      r.ok ? setPersonas(d) : setError(d.detail);
    }).catch(() => setError("No se pudo conectar")).finally(() => setEspera(false));
  }, [token, ruta]);

  useEffect(() => {
    const base = import.meta.env.VITE_API_URL;
    const headers = { Authorization: `Bearer ${token}` };
    fetch(`${base}/user/me/id`, { headers }).then(async (r) => {
      if (!r.ok) return;
      const id = await r.json();
      const perfil = await fetch(`${base}/user/${id.id}`, { headers });
      if (perfil.ok) setNombre((await perfil.json()).name);
    });
  }, [token]);

  function buscar(e: FormEvent) {
    e.preventDefault();
    if (busqueda.trim()) setRuta(`/user/search/${encodeURIComponent(busqueda.trim())}`);
  }

  return (
    <>
      <h1>{nombre ? `Hola, ${nombre}` : "Hola"}</h1>
      <div className="dos-columnas">
        <section className="panel">
          <h2>Personas</h2>
          <form className="busqueda" onSubmit={buscar}>
            <input value={busqueda} onChange={(e) => setBusqueda(e.target.value)} placeholder="Buscar nombre" />
            <button>Buscar</button>
            <button type="button" onClick={() => { setBusqueda(""); setRuta("/user"); }}>Limpiar</button>
          </form>
          {espera ? <p>Cargando...</p> : error ? <p className="alerta">{error}</p> :
            personas.length ? <ul>{personas.map((p) => (
              <li key={p.id}><button className="texto" onClick={() => setElegida(p.id)}>{p.name}</button></li>
            ))}</ul> : <p>No se encontraron personas.</p>}
        </section>
        <section className="panel">{elegida ? <Ficha token={token} id={elegida} /> : <p>Elige una persona.</p>}</section>
      </div>
    </>
  );
}
