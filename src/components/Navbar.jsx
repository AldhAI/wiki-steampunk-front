import { Engranaje } from "./Engranaje";

const SECCIONES = [
  { id: "inicio", etiqueta: "Inicio" },
  { id: "personajes", etiqueta: "Personajes" },
  { id: "artefactos", etiqueta: "Artefactos" },
  { id: "documentos", etiqueta: "Documentos" },
  { id: "ubicaciones", etiqueta: "Ubicaciones" },
  { id: "acerca", etiqueta: "Acerca de" }
];

export function Navbar({ seccionActiva, onCambiar }) {
  return (
    <header className="navbar">
      <div className="navbar-marca">
        <Engranaje tamano={46} className="engranaje-marca" />
        <div>
          <h1>Archivos del Vapor</h1>
          <span className="navbar-lema">Wiki Steampunk</span>
        </div>
      </div>

      <nav aria-label="Secciones de la wiki">
        <ul className="navbar-enlaces">
          {SECCIONES.map((s) => (
            <li key={s.id}>
              <button
                type="button"
                className={`navbar-enlace ${
                  seccionActiva === s.id ? "activo" : ""
                }`.trim()}
                aria-current={seccionActiva === s.id ? "page" : undefined}
                onClick={() => onCambiar(s.id)}
              >
                {s.etiqueta}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
