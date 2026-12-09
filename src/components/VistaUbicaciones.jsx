import { TituloSeccion } from "./TituloSeccion";

export function VistaUbicaciones({ ubicaciones, personajes, onAbrirPersonaje }) {
  return (
    <section>
      <TituloSeccion
        titulo="Ubicaciones"
        subtitulo="Ciudades, puertos y torres donde transcurre la historia."
      />

      {ubicaciones.length === 0 ? (
        <p className="texto-tenue">No hay ubicaciones registradas.</p>
      ) : (
        <div className="grid-tarjetas">
          {ubicaciones.map((u) => {
            const residentes = personajes.filter(
              (p) => p.ubicacion?.id === u.id
            );
            return (
              <article key={u.id} className="tarjeta-steampunk">
                <span className="etiqueta-expediente">LUGAR #{u.id}</span>
                <h3>{u.nombre}</h3>
                <span className="subtitulo">{u.region}</span>
                <p>{u.descripcion}</p>

                <h4 className="subtitulo-lista">
                  Residentes ({residentes.length})
                </h4>
                {residentes.length > 0 ? (
                  <ul className="lista-enlaces">
                    {residentes.map((p) => (
                      <li key={p.id}>
                        <button
                          type="button"
                          className="enlace-personaje"
                          onClick={() => onAbrirPersonaje(p)}
                        >
                          {p.nombre} — {p.titulo}
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="texto-tenue">Nadie registrado en este lugar.</p>
                )}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
