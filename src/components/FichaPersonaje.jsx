export function FichaPersonaje({ personaje, artefactos, documentos, onCerrar }) {
  if (!personaje) return null;

  const artefactosDelPersonaje = artefactos.filter(
    (a) => a.personajeId === personaje.id
  );
  const documentosDelPersonaje = documentos.filter(
    (d) => d.personajeId === personaje.id
  );

  return (
    <section className="ficha-expediente">
      <div className="ficha-encabezado">
        <div>
          <span className="etiqueta-expediente">EXPEDIENTE #{personaje.id}</span>
          <h2>{personaje.nombre}</h2>
          <p className="subtitulo">{personaje.titulo}</p>
        </div>
        <button className="btn-steampunk" onClick={onCerrar}>
          ← Volver al catálogo
        </button>
      </div>

      <div className="ficha-cuerpo">
        <div className="ficha-avatar">
          {personaje.imagenUrl ? (
            <img src={personaje.imagenUrl} alt={personaje.nombre} />
          ) : (
            <div className="avatar-iniciales">
              {personaje.nombre.slice(0, 2).toUpperCase()}
            </div>
          )}
          {personaje.ubicacion && (
            <p className="dato-clave">
              <strong>Base de operaciones:</strong> {personaje.ubicacion.nombre}
            </p>
          )}
          <div className="tags">
            {personaje.tags?.map((tag) => (
              <span key={tag.id} className="tag">
                {tag.nombre}
              </span>
            ))}
          </div>
        </div>

        <div className="ficha-detalles">
          <h3>Registro Biográfico</h3>
          <p>{personaje.biografia}</p>

          <h3>Artefactos Asignados ({artefactosDelPersonaje.length})</h3>
          {artefactosDelPersonaje.length > 0 ? (
            <ul className="lista-expediente">
              {artefactosDelPersonaje.map((art) => (
                <li key={art.id}>
                  <strong>{art.nombre}</strong> ({art.tipo}): {art.descripcion}
                </li>
              ))}
            </ul>
          ) : (
            <p className="texto-tenue">Sin artefactos registrados.</p>
          )}

          <h3>Documentos y Bitácoras ({documentosDelPersonaje.length})</h3>
          {documentosDelPersonaje.length > 0 ? (
            <ul className="lista-expediente">
              {documentosDelPersonaje.map((doc) => (
                <li key={doc.id}>
                  <strong>{doc.titulo}</strong> [{doc.fechaRegistro}]: {doc.contenido}
                </li>
              ))}
            </ul>
          ) : (
            <p className="texto-tenue">Sin documentos asociados.</p>
          )}
        </div>
      </div>
    </section>
  );
}