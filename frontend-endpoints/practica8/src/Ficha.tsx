import { useEffect, useState } from "react";

type Detalle = {
  name: string;
  email: string;
  age: number;
  country: { name: string } | null;
  roles: { name: string }[];
};

export function Ficha({ token, id, vencida }: { token: string; id: number; vencida: () => void }) {
  const [dato, setDato] = useState<Detalle>();
  const [error, setError] = useState("");

  useEffect(() => {
    setDato(undefined);
    fetch(`${import.meta.env.VITE_API_URL}/user/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(async (r) => {
        if (r.status === 401) return vencida();
        const d = await r.json();
        r.ok ? setDato(d) : setError(d.detail);
      })
      .catch(() => setError("No se pudo conectar"));
  }, [token, id, vencida]);

  if (error) return <p className="my-4 font-bold text-[#b3261e]">{error}</p>;
  if (!dato) return <p className="my-4">Cargando detalle...</p>;

  return (
    <article>
      <h2 className="my-[0.83em] text-[1.5em] font-bold">{dato.name}</h2>
      <p className="my-4">Correo: {dato.email}</p>
      <p className="my-4">Edad: {dato.age}</p>
      <p className="my-4">País: {dato.country?.name || "Sin país"}</p>
      <p className="my-4">Roles: {dato.roles.map((r) => r.name).join(", ")}</p>
    </article>
  );
}
