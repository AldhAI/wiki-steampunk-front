import { useState } from "react";
import { Engranaje } from "./Engranaje";

export function Inicio({
  personajes,
  artefactos,
  documentos,
  ubicaciones,
  onNavegar,
  onAbrirPersonaje
}) {
  const estadisticas = [
    { id: "personajes", etiqueta: "Personajes", total: personajes.length },
    { id: "artefactos", etiqueta: "Artefactos", total: artefactos.length },
    { id: "documentos", etiqueta: "Documentos", total: documentos.length },
    { id: "ubicaciones", etiqueta: "Ubicaciones", total: ubicaciones.length }
  ];

  // Un expediente distinto cada día del mes (se fija al montar el componente).
  const [diaDelMes] = useState(() => new Date().getDate());
  const destacado = personajes.length
    ? personajes[diaDelMes % personajes.length]
    : null;

  return (
    <section className="inicio">
      <div className="inicio-hero">
        <Engranaje
          tamano={180}
          dientes={14}
          className="engranaje-decor engranaje-giratorio decor-izquierda"
        />
        <Engranaje
          tamano={120}
          dientes={10}
          className="engranaje-decor engranaje-giratorio-inverso decor-derecha"
        />
        <span className="etiqueta-expediente">ARCHIVO GENERAL</span>
        <h2>Bienvenido a los Archivos del Vapor</h2>
        <p>
          Un catálogo de ingenieros, artefactos, bitácoras y lugares del mundo
          steampunk. Abre un expediente, revisa un plano antiguo o recorre los
          distritos donde todo comenzó.
        </p>
        <button
          type="button"
          className="btn-steampunk"
          onClick={() => onNavegar("personajes")}
        >
          Explorar el catálogo →
        </button>
      </div>

      <ul className="estadisticas">
        {estadisticas.map((e) => (
          <li key={e.id}>
            <button
              type="button"
              className="estadistica"
              onClick={() => onNavegar(e.id)}
            >
              <span className="estadistica-numero">{e.total}</span>
              <span className="estadistica-etiqueta">{e.etiqueta}</span>
            </button>
          </li>
        ))}
      </ul>

      {destacado && (
        <article className="tarjeta-steampunk destacado">
          <span className="etiqueta-expediente">EXPEDIENTE DEL DÍA</span>
          <h3>{destacado.nombre}</h3>
          <span className="subtitulo">{destacado.titulo}</span>
          <p>{destacado.biografia}</p>
          <button
            type="button"
            className="btn-steampunk"
            onClick={() => onAbrirPersonaje(destacado)}
          >
            Abrir expediente →
          </button>
        </article>
      )}
    </section>
  );
}
