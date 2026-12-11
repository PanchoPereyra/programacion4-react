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
      <section className="pantalla">
        <button className="boton-salida" onClick={cerrarSesion}>
          Cerrar sesión
        </button>
        <Personas token={sesion} />
      </section>
    );
  }

  return (
    <section className="pantalla login">
      <form className="tarjeta formulario" onSubmit={iniciarSesion}>
        <h1>Acceso</h1>
        <label>
          Email
          <input
            type="email"
            value={correo}
            onChange={(event) => setCorreo(event.target.value)}
            required
          />
        </label>
        <label>
          Contraseña
          <input
            type="password"
            value={clave}
            onChange={(event) => setClave(event.target.value)}
            required
          />
        </label>
        <button type="submit">Entrar</button>
        {mensaje && <p className="mensaje-error">{mensaje}</p>}
      </form>
    </section>
  );
}
