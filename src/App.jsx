import { useEffect, useState } from "react";
import {
  obtenerPersonajes,
  obtenerArtefactos,
  obtenerDocumentos
} from "./services/api";
import { FichaPersonaje } from "./components/FichaPersonaje";
import "./App.css";

function App() {
  const [personajes, setPersonajes] = useState([]);
  const [artefactos, setArtefactos] = useState([]);
  const [documentos, setDocumentos] = useState([]);
  const [personajeActivo, setPersonajeActivo] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    Promise.all([
      obtenerPersonajes(),
      obtenerArtefactos(),
      obtenerDocumentos()
    ])
      .then(([listaPersonajes, listaArtefactos, listaDocumentos]) => {
        setPersonajes(listaPersonajes);
        setArtefactos(listaArtefactos);
        setDocumentos(listaDocumentos);
      })
      .catch((err) => setError(err.message));
  }, []);

  return (
    <div className="app-container">
      <header className="navbar">
        <h1>Archivos del Vapor — Wiki Steampunk</h1>
      </header>

      <main className="contenido">
        {error && <p className="error">{error}</p>}

        {personajeActivo ? (
          <FichaPersonaje
            personaje={personajeActivo}
            artefactos={artefactos}
            documentos={documentos}
            onCerrar={() => setPersonajeActivo(null)}
          />
        ) : (
          <section className="grid-personajes">
            {personajes.map((p) => (
              <article
                key={p.id}
                className="tarjeta-steampunk tarjeta-interactiva"
                onClick={() => setPersonajeActivo(p)}
              >
                <h2>{p.nombre}</h2>
                <span className="subtitulo">{p.titulo}</span>
                <p>{p.biografia}</p>
                {p.ubicacion && (
                  <small>Ubicación: {p.ubicacion.nombre}</small>
                )}
                <div className="tags">
                  {p.tags?.map((tag) => (
                    <span key={tag.id} className="tag">
                      {tag.nombre}
                    </span>
                  ))}
                </div>
                <span className="ver-ficha">Abrir expediente →</span>
              </article>
            ))}
          </section>
        )}
      </main>
    </div>
  );
}

export default App;