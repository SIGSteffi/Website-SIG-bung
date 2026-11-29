import { createRoot } from "react-dom/client";
import AnfrageWizard from "../../app/anfrage/AnfrageWizard";

for (const host of document.querySelectorAll<HTMLElement>("[data-sig-anfrage]")) {
  const { endpoint, style, privacy, home } = host.dataset;
  if (host.shadowRoot || !endpoint || !style || !privacy || !home) continue;
  const shadow = host.attachShadow({ mode: "open" });
  const stylesheet = document.createElement("link");
  stylesheet.rel = "stylesheet";
  stylesheet.href = style;
  const mount = document.createElement("div");
  mount.className = "sig-formular";
  shadow.append(stylesheet, mount);
  const startart = new URLSearchParams(window.location.search).get("weg") === "miete" ? "miete" : "geruest";
  createRoot(mount).render(<AnfrageWizard startart={startart} wordpress={{ endpoint, datenschutz: privacy, startseite: home }} />);
}
