import { useEffect, useState } from "react";
import { FichaPersona } from "./FichaPersona";

interface User {
  id: number;
  name: string;
}

export function Personas({ token }: { token: string }) {
  const [users, setUsers] = useState<User[]>([]);
  const [usuarioActual, setUsuarioActual] = useState("");
  const [fallo, setFallo] = useState("");
  const [seleccion, setSeleccion] = useState<number>();

  useEffect(() => {
    const api = import.meta.env.VITE_API_URL;
    const cabeceras = { Authorization: `Bearer ${token}` };

    async function cargar() {
      try {
        const listaRespuesta = await fetch(`${api}/user`, {
          headers: cabeceras,
        });
        const listaDatos = await listaRespuesta.json();

        if (!listaRespuesta.ok) {
          setFallo(listaDatos.detail || "No se pudieron cargar los usuarios");
          return;
        }

        setUsers(listaDatos);

        const idRespuesta = await fetch(`${api}/user/me/id`, {
          headers: cabeceras,
        });
        if (idRespuesta.ok) {
          const identificador = await idRespuesta.json();
          const perfilRespuesta = await fetch(
            `${api}/user/${identificador.id}`,
            { headers: cabeceras },
          );
          if (perfilRespuesta.ok) {
            const perfil = await perfilRespuesta.json();
            setUsuarioActual(perfil.name);
          }
        }
      } catch {
        setFallo("No hay conexión con el servidor");
      }
    }

    cargar();
  }, [token]);

  if (fallo) return <p className="my-4 font-bold text-[#b3261e]">{fallo}</p>;

  return (
    <main className="mx-auto max-w-[980px] px-5 py-7">
      <h1 className="my-[0.67em] text-[2em] font-bold">
        {usuarioActual ? `Bienvenido, ${usuarioActual}` : "Bienvenido"}
      </h1>
      <div className="grid grid-cols-[1fr_1.5fr] items-start gap-[18px] max-[700px]:grid-cols-1">
        <section className="mb-[18px] min-w-0 rounded-xl border border-[#dbe2e8] bg-white p-[22px]">
          <h2 className="my-[0.83em] text-[1.5em] font-bold">Directorio</h2>
          <ul className="m-0 list-none p-0">
            {users.map((user) => (
              <li
                className="flex items-center justify-between gap-2 border-b border-[#edf0f2] py-[7px]"
                key={user.id}
              >
                <button
                  className={`flex-1 cursor-pointer rounded-md border-0 px-1 py-2 text-left text-[#325f8c] ${
                    seleccion === user.id
                      ? "bg-[#edf4fa] pl-2.5 font-bold"
                      : "bg-transparent"
                  }`}
                  onClick={() => setSeleccion(user.id)}
                >
                  {user.name}
                </button>
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-[18px] min-w-0 rounded-xl border border-[#dbe2e8] bg-white p-[22px]">
          {seleccion ? (
            <FichaPersona token={token} id={seleccion} />
          ) : (
            <p className="my-4">Seleccione una persona de la lista.</p>
          )}
        </section>
      </div>
    </main>
  );
}
