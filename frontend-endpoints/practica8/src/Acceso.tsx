import { useCallback, useState, type FormEvent } from "react";
import { Directorio } from "./Directorio";

export default function Acceso() {
  const [correo, setCorreo] = useState("");
  const [clave, setClave] = useState("");
  const [aviso, setAviso] = useState("");
  const [sesion, setSesion] = useState(() => localStorage.getItem("token"));
  const sesionVencida = useCallback(() => {
    localStorage.removeItem("token");
    setSesion(null);
    setAviso("Tu sesión venció");
  }, []);

  async function entrar(e: FormEvent) {
    e.preventDefault();
    setAviso("");
    try {
      const r = await fetch(`${import.meta.env.VITE_API_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: correo, password: clave }),
      });
      const d = await r.json();
      if (!r.ok) return setAviso(d.detail);
      localStorage.setItem("token", d.token);
      setSesion(d.token);
    } catch {
      setAviso("No se pudo conectar");
    }
  }

  if (sesion) {
    return (
      <div className="min-h-screen bg-[#edf1f5] font-[Arial,sans-serif] leading-[normal] text-[#263238]">
        <main className="mx-auto max-w-[980px] px-5 py-7">
          <button
            className="mb-5 ml-auto block cursor-pointer rounded-md bg-[#7a3e3e] px-[14px] py-[9px] text-white"
            onClick={() => {
              localStorage.removeItem("token");
              setSesion(null);
            }}
          >
            Salir
          </button>
          <Directorio token={sesion} vencida={sesionVencida} />
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#edf1f5] font-[Arial,sans-serif] leading-[normal] text-[#263238]">
      <main className="mx-auto grid min-h-screen max-w-[980px] place-items-center px-5 py-7">
        <form
          className="mb-[18px] grid w-[min(360px,100%)] gap-[14px] rounded-xl border border-[#dbe2e8] bg-white p-[22px]"
          onSubmit={entrar}
        >
          <h1 className="my-[0.67em] text-[2em] font-bold">Acceder</h1>
          <input
            className="min-w-0 rounded-md border border-[#bcc7d0] px-[10px] py-[9px]"
            type="email"
            placeholder="Correo"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            required
          />
          <input
            className="min-w-0 rounded-md border border-[#bcc7d0] px-[10px] py-[9px]"
            type="password"
            placeholder="Clave"
            value={clave}
            onChange={(e) => setClave(e.target.value)}
            required
          />
          <button className="cursor-pointer rounded-md bg-[#325f8c] px-[14px] py-[9px] text-white">
            Entrar
          </button>
          {aviso && <p className="my-4 font-bold text-[#b3261e]">{aviso}</p>}
        </form>
      </main>
    </div>
  );
}
