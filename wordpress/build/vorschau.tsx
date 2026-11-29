import { createRoot } from "react-dom/client";
import AnfrageWizard from "../../app/anfrage/AnfrageWizard";

const startart = new URLSearchParams(window.location.search).get("weg") === "miete" ? "miete" : "geruest";
const mount = document.getElementById("formular");
if (mount) createRoot(mount).render(<AnfrageWizard vorschau startart={startart} />);
