export const ubicacionesMock = [
  {
    id: 1,
    nombre: "Nueva Londres",
    region: "Distrito Industrial Norte",
    descripcion: "Metrópoli impulsada por calderas de alta presión y acueductos de vapor."
  },
  {
    id: 2,
    nombre: "Observatorio de Cobre",
    region: "Cumbre de los Engranajes",
    descripcion: "Torre de investigación dedicada al estudio del éter y la mecánica de precisión."
  }
];

export const tagsMock = [
  { id: 1, nombre: "Ingeniería" },
  { id: 2, nombre: "Gremio del Vapor" },
  { id: 3, nombre: "Reliquia" }
];

export const personajesMock = [
  {
    id: 1,
    nombre: "Aurelio Vance",
    titulo: "Ingeniero de Calderas",
    biografia: "Inventor especializado en mecanismos de ensamblaje rápido y sistemas de enfriamiento por vapor.",
    ubicacion: ubicacionesMock[0],
    tags: [tagsMock[0], tagsMock[1]]
  },
  {
    id: 2,
    nombre: "Clara Valdés",
    titulo: "Archivista Cronométrica",
    biografia: "Investigadora encargada de catalogar planos antiguos y bitácoras de expediciones aéreas.",
    ubicacion: ubicacionesMock[1],
    tags: [tagsMock[1], tagsMock[2]]
  }
];

export const artefactosMock = [
  {
    id: 1,
    nombre: "Forjador de Bolsillo",
    tipo: "Herramienta de Creación",
    descripcion: "Guantelete mecánico capaz de ensamblar piezas metálicas en segundos antes de requerir enfriamiento.",
    personajeId: 1
  }
];

export const documentosMock = [
  {
    id: 1,
    titulo: "Tratado de Presión y Éter",
    fechaRegistro: "1889-10-14",
    contenido: "Manual técnico sobre la regulación térmica en motores de vapor portátiles.",
    personajeId: 1
  }
];