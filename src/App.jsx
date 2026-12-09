import { useEffect, useState } from "react";
import {
  obtenerPersonajes,
  obtenerArtefactos,
  obtenerDocumentos
} from "./services/api";
import { FichaPersonaje } from "./components/FichaPersonaje";
import { FormularioPersonaje } from "./components/FormularioPersonaje";
import "./App.css";

function App() {
  const [personajes, setPersonajes] = useState([]);
  const [artefactos, setArtefactos] = useState([]);
  const [documentos, setDocumentos] = useState([]);
  const [personajeActivo, setPersonajeActivo] = useState(null);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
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

  const manejarNuevoPersonaje = (personajeCreado) => {
    setPersonajes((prev) => [...prev, personajeCreado]);
    setMostrarFormulario(false);
  };

  return (
    <div className="app-container">
      <header className="navbar navbar-flex">
        <h1>Archivos del Vapor — Wiki Steampunk</h1>
        <button
          className="btn-steampunk"
          onClick={() => {
            setPersonajeActivo(null);
            setMostrarFormulario((prev) => !prev);
          }}
        >
          {mostrarFormulario ? "← Ver Catálogo" : "+ Registrar Personaje"}
        </button>
      </header>

      <main className="contenido">
        {error && <p className="error-alerta">{error}</p>}

        {mostrarFormulario ? (
          <FormularioPersonaje
            onPersonajeCreado={manejarNuevoPersonaje}
            onCancelar={() => setMostrarFormulario(false)}
          />
        ) : personajeActivo ? (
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