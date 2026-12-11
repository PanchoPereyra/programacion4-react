import { useEffect, useState, type FormEvent } from "react";
import { Ficha } from "./Ficha";
import { AltaPersona } from "./AltaPersona";

type Persona = { id: number; name: string };
type Perfil = Persona & { roles: { name: string }[] };

export function Directorio({ token, vencida }: { token: string; vencida: () => void }) {
  const [personas, setPersonas] = useState<Persona[]>([]);
  const [perfil, setPerfil] = useState<Perfil>();
  const [elegida, setElegida] = useState<number>();
  const [texto, setTexto] = useState("");
  const [ruta, setRuta] = useState("/user");
  const [espera, setEspera] = useState(true);
  const [error, setError] = useState("");
  const [version, setVersion] = useState(0);
  const [soloMayores, setSoloMayores] = useState(false);
  const [avisoAccion, setAvisoAccion] = useState("");

  useEffect(() => {
    setEspera(true); setError("");
    fetch(`${import.meta.env.VITE_API_URL}${ruta}`, { headers: { Authorization: `Bearer ${token}` } })
      .then(async (r) => {
        if (r.status === 401) return vencida();
        const d = await r.json();
        r.ok ? setPersonas(d) : setError(d.detail);
      })
      .catch(() => setError("No se pudo conectar")).finally(() => setEspera(false));
  }, [token, ruta, version, vencida]);

  useEffect(() => {
    const base = import.meta.env.VITE_API_URL;
    const headers = { Authorization: `Bearer ${token}` };
    fetch(`${base}/user/me/id`, { headers }).then(async (r) => {
      if (r.status === 401) return vencida();
      if (!r.ok) return;
      const d = await r.json();
      const p = await fetch(`${base}/user/${d.id}`, { headers });
      if (p.ok) setPerfil(await p.json());
    });
  }, [token, vencida]);

  function buscar(e: FormEvent) {
    e.preventDefault();
    if (texto.trim()) setRuta(`/user/search/${encodeURIComponent(texto.trim())}`);
  }

  function cambiarFiltro() {
    const siguiente = !soloMayores;
    setSoloMayores(siguiente);
    setTexto("");
    setRuta(siguiente ? "/user_mayores" : "/user");
  }

  async function borrar(persona: Persona) {
    if (!window.confirm(`¿Borrar a ${persona.name}?`)) return;
    setAvisoAccion("");
    try {
      const r = await fetch(`${import.meta.env.VITE_API_URL}/user/${persona.id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (r.status === 401) return vencida();
      if (!r.ok) {
        const d = await r.json();
        setAvisoAccion(d.detail);
        return;
      }
      setPersonas((lista) => lista.filter((item) => item.id !== persona.id));
      if (elegida === persona.id) setElegida(undefined);
    } catch {
      setAvisoAccion("No se pudo conectar");
    }
  }

  return <>
    <h1>{perfil ? `Hola, ${perfil.name} (${perfil.roles.map((r) => r.name).join(", ")})` : "Hola"}</h1>
    <AltaPersona token={token} vencida={vencida} alCrear={() => setVersion((n) => n + 1)} />
    <div className="dos-columnas">
      <section className="panel"><header><h2>{soloMayores ? "Mayores de edad" : "Personas"}</h2><button type="button" onClick={cambiarFiltro}>{soloMayores ? "Ver todas" : "Solo mayores"}</button></header>
        <form className="busqueda" onSubmit={buscar}><input value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="Buscar nombre" /><button>Buscar</button><button type="button" onClick={() => { setTexto(""); setRuta("/user"); }}>Limpiar</button></form>
        {avisoAccion && <p className="alerta">{avisoAccion}</p>}
        {espera ? <p>Cargando...</p> : error ? <p className="alerta">{error}</p> : personas.length ? <ul>{personas.map((p) => <li key={p.id}><button className="texto" onClick={() => setElegida(p.id)}>{p.name}</button><button type="button" onClick={() => borrar(p)}>Borrar</button></li>)}</ul> : <p>No hay personas.</p>}
      </section>
      <section className="panel">{elegida ? <Ficha token={token} id={elegida} vencida={vencida} /> : <p>Elige una persona.</p>}</section>
    </div>
  </>;
}
