import { useEffect, useState } from "react";
import {
  crearPersonaje,
  obtenerUbicaciones,
  obtenerTags
} from "../services/api";

export function FormularioPersonaje({ onPersonajeCreado, onCancelar }) {
  const [nombre, setNombre] = useState("");
  const [titulo, setTitulo] = useState("");
  const [biografia, setBiografia] = useState("");
  const [imagenUrl, setImagenUrl] = useState("");
  const [ubicacionId, setUbicacionId] = useState("");
  const [tagsSeleccionados, setTagsSeleccionados] = useState([]);

  const [ubicaciones, setUbicaciones] = useState([]);
  const [tagsDisponibles, setTagsDisponibles] = useState([]);
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    Promise.all([obtenerUbicaciones(), obtenerTags()])
      .then(([listaUbicaciones, listaTags]) => {
        setUbicaciones(listaUbicaciones);
        setTagsDisponibles(listaTags);
      })
      .catch((err) => setError(err.message));
  }, []);

  const alternarTag = (tag) => {
    setTagsSeleccionados((prev) => {
      const yaEsta = prev.some((t) => t.id === tag.id);
      return yaEsta ? prev.filter((t) => t.id !== tag.id) : [...prev, tag];
    });
  };

  const manejarEnvio = async (e) => {
    e.preventDefault();
    if (!nombre.trim() || !titulo.trim() || !biografia.trim()) {
      setError("Completa nombre, título y biografía antes de registrar.");
      return;
    }

    setEnviando(true);
    setError(null);

    const ubicacionEncontrada =
      ubicaciones.find((u) => u.id === Number(ubicacionId)) || null;

    const nuevoPersonaje = {
      nombre: nombre.trim(),
      titulo: titulo.trim(),
      biografia: biografia.trim(),
      imagenUrl: imagenUrl.trim() || null,
      ubicacion: ubicacionEncontrada,
      tags: tagsSeleccionados
    };

    try {
      const personajeGuardado = await crearPersonaje(nuevoPersonaje);
      onPersonajeCreado(personajeGuardado);
    } catch (err) {
      setError(err.message);
    } finally {
      setEnviando(false);
    }
  };

  return (
    <section className="ficha-expediente">
      <div className="ficha-encabezado">
        <div>
          <span className="etiqueta-expediente">NUEVO REGISTRO</span>
          <h2>Registrar Expediente de Personaje</h2>
        </div>
        <button type="button" className="btn-steampunk" onClick={onCancelar}>
          ✕ Cancelar
        </button>
      </div>

      {error && <p className="error-alerta">{error}</p>}

      <form className="formulario-steampunk" onSubmit={manejarEnvio}>
        <div className="campo-grupo">
          <label htmlFor="nombre">Nombre completo *</label>
          <input
            id="nombre"
            type="text"
            placeholder="Ej. Dr. Mateo Alarcón"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
          />
        </div>

        <div className="campo-grupo">
          <label htmlFor="titulo">Título o especialidad *</label>
          <input
            id="titulo"
            type="text"
            placeholder="Ej. Arquitecto de Autómatas"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            required
          />
        </div>

        <div className="campo-grupo">
          <label htmlFor="ubicacion">Base de operaciones (Ubicación)</label>
          <select
            id="ubicacion"
            value={ubicacionId}
            onChange={(e) => setUbicacionId(e.target.value)}
          >
            <option value="">-- Sin ubicación asignada --</option>
            {ubicaciones.map((u) => (
              <option key={u.id} value={u.id}>
                {u.nombre} ({u.region})
              </option>
            ))}
          </select>
        </div>

        <div className="campo-grupo">
          <label htmlFor="imagenUrl">URL de retrato (opcional)</label>
          <input
            id="imagenUrl"
            type="url"
            placeholder="https://ejemplo.com/retrato.jpg"
            value={imagenUrl}
            onChange={(e) => setImagenUrl(e.target.value)}
          />
        </div>

        <div className="campo-grupo">
          <label>Etiquetas del gremio</label>
          <div className="selector-tags">
            {tagsDisponibles.map((tag) => {
              const activo = tagsSeleccionados.some((t) => t.id === tag.id);
              return (
                <button
                  key={tag.id}
                  type="button"
                  className={`tag-boton ${activo ? "tag-activo" : ""}`}
                  onClick={() => alternarTag(tag)}
                >
                  {activo ? "✓ " : "+ "}
                  {tag.nombre}
                </button>
              );
            })}
          </div>
        </div>

        <div className="campo-grupo">
          <label htmlFor="biografia">Registro biográfico *</label>
          <textarea
            id="biografia"
            rows="4"
            placeholder="Describe su historia, habilidades e invenciones..."
            value={biografia}
            onChange={(e) => setBiografia(e.target.value)}
            required
          />
        </div>

        <div className="acciones-formulario">
          <button
            type="submit"
            className="btn-steampunk btn-primario"
            disabled={enviando}
          >
            {enviando ? "Archivando..." : "Guardar en el Archivo"}
          </button>
        </div>
      </form>
    </section>
  );
}