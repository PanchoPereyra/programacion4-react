import { useEffect, useState, type FormEvent } from "react";
import { Ficha } from "./Ficha";
import { AltaPersona } from "./AltaPersona";

type Persona = { id: number; name: string };
type Perfil = Persona & { roles: { name: string }[] };

const panel =
  "mb-[18px] min-w-0 rounded-xl border border-[#dbe2e8] bg-white p-[22px]";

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

  return (
    <>
      <h1 className="my-[0.67em] text-[2em] font-bold">
        {perfil
          ? `Hola, ${perfil.name} (${perfil.roles.map((r) => r.name).join(", ")})`
          : "Hola"}
      </h1>
      <AltaPersona
        token={token}
        vencida={vencida}
        alCrear={() => setVersion((n) => n + 1)}
      />
      <div className="grid grid-cols-[1fr_1.5fr] items-start gap-[18px] max-[700px]:grid-cols-1">
        <section className={panel}>
          <header className="mb-3.5 flex items-center justify-between gap-3">
            <h2 className="m-0 text-[1.5em] font-bold">
              {soloMayores ? "Mayores de edad" : "Personas"}
            </h2>
            <button
              className="cursor-pointer rounded-md bg-[#325f8c] px-[14px] py-[9px] text-white"
              type="button"
              onClick={cambiarFiltro}
            >
              {soloMayores ? "Ver todas" : "Solo mayores"}
            </button>
          </header>
          <form
            className="flex flex-wrap items-center gap-2"
            onSubmit={buscar}
          >
            <input
              className="min-w-0 flex-[1_1_150px] rounded-md border border-[#bcc7d0] px-[10px] py-[9px]"
              value={texto}
              onChange={(e) => setTexto(e.target.value)}
              placeholder="Buscar nombre"
            />
            <button className="cursor-pointer rounded-md bg-[#325f8c] px-[14px] py-[9px] text-white">
              Buscar
            </button>
            <button
              className="cursor-pointer rounded-md bg-[#325f8c] px-[14px] py-[9px] text-white"
              type="button"
              onClick={() => {
                setTexto("");
                setRuta("/user");
              }}
            >
              Limpiar
            </button>
          </form>
          {avisoAccion && (
            <p className="my-4 font-bold text-[#b3261e]">{avisoAccion}</p>
          )}
          {espera ? (
            <p className="my-4">Cargando...</p>
          ) : error ? (
            <p className="my-4 font-bold text-[#b3261e]">{error}</p>
          ) : personas.length ? (
            <ul className="m-0 list-none p-0">
              {personas.map((p) => (
                <li
                  className="flex items-center justify-between gap-2 border-b border-[#edf0f2] py-[7px]"
                  key={p.id}
                >
                  <button
                    className="flex-1 cursor-pointer rounded-md border-0 bg-transparent px-1 py-2 text-left text-[#325f8c]"
                    onClick={() => setElegida(p.id)}
                  >
                    {p.name}
                  </button>
                  <button
                    className="cursor-pointer rounded-md bg-[#325f8c] px-[14px] py-[9px] text-white"
                    type="button"
                    onClick={() => borrar(p)}
                  >
                    Borrar
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="my-4">No hay personas.</p>
          )}
        </section>
        <section className={panel}>
          {elegida ? (
            <Ficha token={token} id={elegida} vencida={vencida} />
          ) : (
            <p className="my-4">Elige una persona.</p>
          )}
        </section>
      </div>
    </>
  );
}
