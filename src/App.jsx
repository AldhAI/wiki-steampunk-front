import { useEffect, useState } from "react";
import {
  obtenerPersonajes,
  obtenerArtefactos,
  obtenerDocumentos,
  obtenerUbicaciones
} from "./services/api";
import { Navbar } from "./components/Navbar";
import { Inicio } from "./components/Inicio";
import { FichaPersonaje } from "./components/FichaPersonaje";
import { FormularioPersonaje } from "./components/FormularioPersonaje";
import { TituloSeccion } from "./components/TituloSeccion";
import { VistaArtefactos } from "./components/VistaArtefactos";
import { VistaDocumentos } from "./components/VistaDocumentos";
import { VistaUbicaciones } from "./components/VistaUbicaciones";
import { AcercaDe } from "./components/AcercaDe";
import "./App.css";

function App() {
  const [seccion, setSeccion] = useState("inicio");
  const [personajes, setPersonajes] = useState([]);
  const [artefactos, setArtefactos] = useState([]);
  const [documentos, setDocumentos] = useState([]);
  const [ubicaciones, setUbicaciones] = useState([]);
  const [personajeActivo, setPersonajeActivo] = useState(null);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    Promise.all([
      obtenerPersonajes(),
      obtenerArtefactos(),
      obtenerDocumentos(),
      obtenerUbicaciones()
    ])
      .then(
        ([listaPersonajes, listaArtefactos, listaDocumentos, listaUbicaciones]) => {
          setPersonajes(listaPersonajes);
          setArtefactos(listaArtefactos);
          setDocumentos(listaDocumentos);
          setUbicaciones(listaUbicaciones);
        }
      )
      .catch((err) => setError(err.message))
      .finally(() => setCargando(false));
  }, []);

  const irArriba = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const cambiarSeccion = (id) => {
    setPersonajeActivo(null);
    setMostrarFormulario(false);
    setSeccion(id);
    irArriba();
  };

  const abrirPersonaje = (personaje) => {
    setMostrarFormulario(false);
    setPersonajeActivo(personaje);
    setSeccion("personajes");
    irArriba();
  };

  const manejarPersonajeCreado = (nuevoPersonaje) => {
    setPersonajes((prev) => [...prev, nuevoPersonaje]);
    setMostrarFormulario(false);
    irArriba();
  };

  const abrirConTeclado = (evento, personaje) => {
    if (evento.key === "Enter" || evento.key === " ") {
      evento.preventDefault();
      abrirPersonaje(personaje);
    }
  };

  const renderSeccion = () => {
    switch (seccion) {
      case "personajes":
        if (mostrarFormulario) {
          return (
            <FormularioPersonaje
              onPersonajeCreado={manejarPersonajeCreado}
              onCancelar={() => setMostrarFormulario(false)}
            />
          );
        }

        return personajeActivo ? (
          <FichaPersonaje
            personaje={personajeActivo}
            artefactos={artefactos}
            documentos={documentos}
            onCerrar={() => setPersonajeActivo(null)}
          />
        ) : (
          <section>
            <TituloSeccion
              titulo="Personajes"
              subtitulo="Selecciona un expediente para ver su ficha completa."
            />
            <div className="barra-accion-seccion">
              <button
                type="button"
                className="btn-steampunk"
                onClick={() => setMostrarFormulario(true)}
              >
                + Registrar Personaje
              </button>
            </div>
            <div className="grid-tarjetas">
              {personajes.map((p) => (
                <article
                  key={p.id}
                  className="tarjeta-steampunk tarjeta-interactiva"
                  role="button"
                  tabIndex={0}
                  onClick={() => abrirPersonaje(p)}
                  onKeyDown={(e) => abrirConTeclado(e, p)}
                >
                  <h3>{p.nombre}</h3>
                  <span className="subtitulo">{p.titulo}</span>
                  <p>{p.biografia}</p>
                  {p.ubicacion && <small>Ubicación: {p.ubicacion.nombre}</small>}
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
            </div>
          </section>
        );
      case "artefactos":
        return (
          <VistaArtefactos
            artefactos={artefactos}
            personajes={personajes}
            onAbrirPersonaje={abrirPersonaje}
          />
        );
      case "documentos":
        return (
          <VistaDocumentos
            documentos={documentos}
            personajes={personajes}
            onAbrirPersonaje={abrirPersonaje}
          />
        );
      case "ubicaciones":
        return (
          <VistaUbicaciones
            ubicaciones={ubicaciones}
            personajes={personajes}
            onAbrirPersonaje={abrirPersonaje}
          />
        );
      case "acerca":
        return <AcercaDe />;
      default:
        return (
          <Inicio
            personajes={personajes}
            artefactos={artefactos}
            documentos={documentos}
            ubicaciones={ubicaciones}
            onNavegar={cambiarSeccion}
            onAbrirPersonaje={abrirPersonaje}
          />
        );
    }
  };

  return (
    <div className="app-container">
      <Navbar seccionActiva={seccion} onCambiar={cambiarSeccion} />

      <main className="contenido">
        {error && <p className="error">{error}</p>}
        {cargando ? (
          <p className="cargando">Cargando archivos…</p>
        ) : (
          renderSeccion()
        )}
      </main>

      <footer className="pie">
        Archivos del Vapor · Wiki Steampunk
      </footer>
    </div>
  );
}

export default App;