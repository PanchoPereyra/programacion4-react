import { useEffect, useState } from "react";

interface UserDetailData {
  id: number;
  name: string;
  email: string;
  age: number;
  country: { id: number; name: string } | null;
  roles: Array<{ id: number; name: string }>;
}

export function FichaPersona({ token, id }: { token: string; id: number }) {
  const [persona, setPersona] = useState<UserDetailData>();
  const [problema, setProblema] = useState("");

  useEffect(() => {
    setPersona(undefined);
    setProblema("");

    async function consultar() {
      try {
        const respuesta = await fetch(
          `${import.meta.env.VITE_API_URL}/user/${id}`,
          { headers: { Authorization: `Bearer ${token}` } },
        );
        const datos = await respuesta.json();

        if (!respuesta.ok) {
          setProblema(datos.detail || "No se pudo obtener el detalle");
          return;
        }

        setPersona(datos);
      } catch {
        setProblema("No hay conexión con el servidor");
      }
    }

    consultar();
  }, [id, token]);

  if (problema) return <p className="my-4 font-bold text-[#b3261e]">{problema}</p>;
  if (!persona) return <p className="my-4">Cargando información...</p>;

  return (
    <article>
      <h2 className="my-[0.83em] text-[1.5em] font-bold">{persona.name}</h2>
      <dl className="my-4 grid grid-cols-[100px_1fr] gap-2">
        <dt className="font-bold">Email</dt>
        <dd>{persona.email}</dd>
        <dt className="font-bold">Edad</dt>
        <dd>{persona.age}</dd>
        <dt className="font-bold">País</dt>
        <dd>{persona.country?.name || "Sin país"}</dd>
        <dt className="font-bold">Roles</dt>
        <dd>{persona.roles.map((rol) => rol.name).join(", ") || "Sin roles"}</dd>
      </dl>
    </article>
  );
}
