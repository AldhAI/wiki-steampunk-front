import { Engranaje } from "./Engranaje";

export function TituloSeccion({ titulo, subtitulo }) {
  return (
    <div className="titulo-seccion">
      <Engranaje tamano={38} className="engranaje-titulo" />
      <div>
        <h2>{titulo}</h2>
        {subtitulo && <p>{subtitulo}</p>}
      </div>
    </div>
  );
}
