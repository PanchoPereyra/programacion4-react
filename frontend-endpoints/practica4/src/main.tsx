import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./estilos.css";
import Acceso from "./Acceso.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Acceso />
  </StrictMode>,
);
