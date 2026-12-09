import { useState } from "react";
import { TituloSeccion } from "./TituloSeccion";

export function VistaArtefactos({ artefactos, personajes, onAbrirPersonaje }) {
  const [tipoActivo, setTipoActivo] = useState("todos");

  const tipos = [...new Set(artefactos.map((a) => a.tipo).filter(Boolean))];
  const visibles =
    tipoActivo === "todos"
      ? artefactos
      : artefactos.filter((a) => a.tipo === tipoActivo);

  return (
    <section>
      <TituloSeccion
        titulo="Artefactos"
        subtitulo="Inventos, reliquias y herramientas registrados en los archivos."
      />

      {tipos.length > 1 && (
        <div className="filtros" role="group" aria-label="Filtrar por tipo">
          {["todos", ...tipos].map((tipo) => (
            <button
              key={tipo}
              type="button"
              className={`filtro ${tipoActivo === tipo ? "activo" : ""}`.trim()}
              aria-pressed={tipoActivo === tipo}
              onClick={() => setTipoActivo(tipo)}
            >
              {tipo === "todos" ? "Todos" : tipo}
            </button>
          ))}
        </div>
      )}

      {visibles.length === 0 ? (
        <p className="texto-tenue">No hay artefactos registrados.</p>
      ) : (
        <div className="grid-tarjetas">
          {visibles.map((a) => {
            const dueno = personajes.find((p) => p.id === a.personajeId);
            return (
              <article key={a.id} className="tarjeta-steampunk">
                <span className="etiqueta-expediente">ARTEFACTO #{a.id}</span>
                <h3>{a.nombre}</h3>
                <span className="subtitulo">{a.tipo}</span>
                <p>{a.descripcion}</p>
                {dueno && (
                  <button
                    type="button"
                    className="enlace-personaje"
                    onClick={() => onAbrirPersonaje(dueno)}
                  >
                    Asignado a {dueno.nombre} →
                  </button>
                )}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
