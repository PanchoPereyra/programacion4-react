import { useState, type FormEvent } from "react";
import { Personas } from "./Personas";

export default function Inicio() {
  const [correo, setCorreo] = useState("");
  const [clave, setClave] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [sesion, setSesion] = useState(() => localStorage.getItem("token"));

  async function iniciarSesion(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMensaje("");

    try {
      const respuesta = await fetch(`${import.meta.env.VITE_API_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: correo, password: clave }),
      });
      const datos = await respuesta.json();

      if (!respuesta.ok) {
        setMensaje(datos.detail || "No se pudo iniciar sesión");
        return;
      }

      localStorage.setItem("token", datos.token);
      setSesion(datos.token);
    } catch {
      setMensaje("No hay conexión con el servidor");
    }
  }

  function cerrarSesion() {
    localStorage.removeItem("token");
    setSesion(null);
  }

  if (sesion) {
    return (
      <section className="mx-auto max-w-[980px] px-5 py-7">
        <button
          className="mb-5 ml-auto block cursor-pointer rounded-md bg-[#7a3e3e] px-[14px] py-[9px] text-white"
          onClick={cerrarSesion}
        >
          Cerrar sesión
        </button>
        <Personas token={sesion} />
      </section>
    );
  }

  return (
    <section className="mx-auto grid min-h-screen max-w-[980px] place-items-center px-5 py-7">
      <form
        className="mb-[18px] grid w-[min(360px,100%)] gap-3.5 rounded-xl border border-[#dbe2e8] bg-white p-[22px]"
        onSubmit={iniciarSesion}
      >
        <h1 className="my-[0.67em] text-[2em] font-bold">Acceso</h1>
        <label className="grid gap-1.5 font-bold">
          Email
          <input
            className="min-w-0 rounded-md border border-[#bcc7d0] px-[10px] py-[9px]"
            type="email"
            value={correo}
            onChange={(event) => setCorreo(event.target.value)}
            required
          />
        </label>
        <label className="grid gap-1.5 font-bold">
          Contraseña
          <input
            className="min-w-0 rounded-md border border-[#bcc7d0] px-[10px] py-[9px]"
            type="password"
            value={clave}
            onChange={(event) => setClave(event.target.value)}
            required
          />
        </label>
        <button
          className="cursor-pointer rounded-md bg-[#325f8c] px-[14px] py-[9px] text-white"
          type="submit"
        >
          Entrar
        </button>
        {mensaje && <p className="my-4 font-bold text-[#b3261e]">{mensaje}</p>}
      </form>
    </section>
  );
}
