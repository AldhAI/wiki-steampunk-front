import { USAR_DATOS_PRUEBA } from "../services/api";
import { TituloSeccion } from "./TituloSeccion";

export function AcercaDe() {
  return (
    <section>
      <TituloSeccion
        titulo="Acerca de"
        subtitulo="Qué es esta wiki y cómo está construida."
      />

      <div className="tarjeta-steampunk texto-largo">
        <h3>¿Qué son los Archivos del Vapor?</h3>
        <p>
          Una wiki colaborativa para catalogar personajes, artefactos,
          documentos y ubicaciones de un mundo steampunk. Cada personaje tiene
          un expediente con su biografía, su base de operaciones, sus etiquetas
          y los objetos y registros que le pertenecen.
        </p>

        <h3>Tecnología</h3>
        <p>
          El frontend está hecho con React y Vite. El backend, desarrollado en
          Spring Boot con PostgreSQL, se encarga de guardar y servir la
          información. Ambas partes se desarrollan por separado.
        </p>

        <h3>Estado de los datos</h3>
        <p>
          {USAR_DATOS_PRUEBA
            ? "Esta versión funciona con datos de prueba incluidos en la aplicación, sin conexión al servidor."
            : "Esta versión obtiene sus datos del servidor."}
        </p>
        <span className="tag">
          {USAR_DATOS_PRUEBA ? "Modo: datos de prueba" : "Modo: servidor"}
        </span>
      </div>
    </section>
  );
}
