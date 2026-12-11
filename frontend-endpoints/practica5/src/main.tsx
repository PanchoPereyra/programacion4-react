import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./tema.css";
import Acceso from "./Acceso.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Acceso />
  </StrictMode>,
);
