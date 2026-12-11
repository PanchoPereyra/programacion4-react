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

  if (problema) return <p className="mensaje-error">{problema}</p>;
  if (!persona) return <p>Cargando información...</p>;

  return (
    <article>
      <h2>{persona.name}</h2>
      <dl>
        <dt>Email</dt>
        <dd>{persona.email}</dd>
        <dt>Edad</dt>
        <dd>{persona.age}</dd>
        <dt>País</dt>
        <dd>{persona.country?.name || "Sin país"}</dd>
        <dt>Roles</dt>
        <dd>{persona.roles.map((rol) => rol.name).join(", ") || "Sin roles"}</dd>
      </dl>
    </article>
  );
}
