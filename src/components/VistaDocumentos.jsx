import { TituloSeccion } from "./TituloSeccion";

const MESES = [
  "enero", "febrero", "marzo", "abril", "mayo", "junio",
  "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"
];

// "1889-10-14" -> "14 de octubre de 1889". Se hace a mano para evitar
// el desfase de zona horaria que produce new Date("1889-10-14").
function formatearFecha(fecha) {
  if (!fecha) return "Sin fecha";
  const [anio, mes, dia] = fecha.split("-").map(Number);
  if (!anio || !mes || !dia) return fecha;
  return `${dia} de ${MESES[mes - 1]} de ${anio}`;
}

export function VistaDocumentos({ documentos, personajes, onAbrirPersonaje }) {
  const ordenados = [...documentos].sort((a, b) =>
    (a.fechaRegistro ?? "").localeCompare(b.fechaRegistro ?? "")
  );

  return (
    <section>
      <TituloSeccion
        titulo="Documentos y Bitácoras"
        subtitulo="Registros históricos ordenados del más antiguo al más reciente."
      />

      {ordenados.length === 0 ? (
        <p className="texto-tenue">No hay documentos registrados.</p>
      ) : (
        <div className="grid-tarjetas">
          {ordenados.map((d) => {
            const autor = personajes.find((p) => p.id === d.personajeId);
            return (
              <article key={d.id} className="documento-pergamino">
                <span className="documento-fecha">
                  {formatearFecha(d.fechaRegistro)}
                </span>
                <h3>{d.titulo}</h3>
                <p>{d.contenido}</p>
                {autor && (
                  <button
                    type="button"
                    className="enlace-personaje enlace-tinta"
                    onClick={() => onAbrirPersonaje(autor)}
                  >
                    Registrado por {autor.nombre} →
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
