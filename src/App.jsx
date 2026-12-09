import { useEffect, useState } from "react";
import { obtenerPersonajes } from "./services/api";
import "./App.css";

function App() {
  const [personajes, setPersonajes] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    obtenerPersonajes()
      .then((datos) => setPersonajes(datos))
      .catch((err) => setError(err.message));
  }, []);

  return (
    <div className="app-container">
      <header className="navbar">
        <h1>Archivos del Vapor — Wiki Steampunk</h1>
      </header>

      <main className="contenido">
        {error && <p className="error">{error}</p>}

        <section className="grid-personajes">
          {personajes.map((p) => (
            <article key={p.id} className="tarjeta-steampunk">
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
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}

export default App;