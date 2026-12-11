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

  if (fallo) return <p className="mensaje-error">{fallo}</p>;

  return (
    <main>
      <h1>{usuarioActual ? `Bienvenido, ${usuarioActual}` : "Bienvenido"}</h1>
      <div className="contenido">
        <section className="tarjeta">
          <h2>Directorio</h2>
          <ul className="lista-personas">
            {users.map((user) => (
              <li key={user.id}>
                <button
                  className={seleccion === user.id ? "persona activa" : "persona"}
                  onClick={() => setSeleccion(user.id)}
                >
                  {user.name}
                </button>
              </li>
            ))}
          </ul>
        </section>

        <section className="tarjeta detalle">
          {seleccion ? (
            <FichaPersona token={token} id={seleccion} />
          ) : (
            <p>Seleccione una persona de la lista.</p>
          )}
        </section>
      </div>
    </main>
  );
}
