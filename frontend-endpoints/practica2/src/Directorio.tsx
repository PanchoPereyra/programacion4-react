import { useEffect, useState } from "react";
import { Ficha } from "./Ficha";

type Persona = { id: number; name: string };

const panel =
  "mb-[18px] min-w-0 rounded-xl border border-[#dbe2e8] bg-white p-[22px]";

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

  if (estado) return <p className="my-4 font-bold text-[#b3261e]">{estado}</p>;
  return (
    <>
      <h1 className="my-[0.67em] text-[2em] font-bold">
        {nombre ? `Hola, ${nombre}` : "Hola"}
      </h1>
      <div className="grid grid-cols-[1fr_1.5fr] items-start gap-[18px] max-[700px]:grid-cols-1">
        <section className={panel}>
          <h2 className="my-[0.83em] text-[1.5em] font-bold">Personas</h2>
          <ul className="m-0 list-none p-0">
            {personas.map((p) => (
              <li
                className="flex items-center justify-between gap-2 border-b border-[#edf0f2] py-[7px]"
                key={p.id}
              >
                <button
                  className="flex-1 cursor-pointer border-0 bg-transparent px-1 py-2 text-left text-[#325f8c]"
                  onClick={() => setElegida(p.id)}
                >
                  {p.name}
                </button>
              </li>
            ))}
          </ul>
        </section>
        <section className={panel}>
          {elegida ? (
            <Ficha token={token} id={elegida} />
          ) : (
            <p className="my-4">Elige una persona.</p>
          )}
        </section>
      </div>
    </>
  );
}
