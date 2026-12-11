import { useEffect, useState } from "react";

type Detalle = {
  name: string;
  email: string;
  age: number;
  country: { name: string } | null;
  roles: { name: string }[];
};

export function Ficha({ token, id }: { token: string; id: number }) {
  const [dato, setDato] = useState<Detalle>();
  const [error, setError] = useState("");

  useEffect(() => {
    setDato(undefined);
    fetch(`${import.meta.env.VITE_API_URL}/user/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    }).then(async (r) => {
      const datos = await r.json();
      r.ok ? setDato(datos) : setError(datos.detail);
    }).catch(() => setError("No se pudo conectar"));
  }, [token, id]);

  if (error) return <p className="alerta">{error}</p>;
  if (!dato) return <p>Cargando detalle...</p>;
  return (
    <article>
      <h2>{dato.name}</h2>
      <p>Correo: {dato.email}</p>
      <p>Edad: {dato.age}</p>
      <p>País: {dato.country?.name || "Sin país"}</p>
      <p>Roles: {dato.roles.map((r) => r.name).join(", ")}</p>
    </article>
  );
}
