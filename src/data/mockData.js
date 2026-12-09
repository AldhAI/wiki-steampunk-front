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
  },
  {
    id: 3,
    nombre: "Puerto Aeronáutico de Brassgate",
    region: "Costa de Latón",
    descripcion: "Gran dársena de dirigibles donde se amarran flotas mercantes, exploradoras y de carga pesada."
  },
  {
    id: 4,
    nombre: "Minas de Ferrum",
    region: "Cordillera Hollín",
    descripcion: "Complejo subterráneo de extracción de carbón y mineral, ventilado por turbinas que nunca descansan."
  },
  {
    id: 5,
    nombre: "Academia de Autómatas Halloway",
    region: "Colinas del Reloj",
    descripcion: "Instituto donde se diseñan, calibran y enseñan a razonar los autómatas más sofisticados del reino."
  },
  {
    id: 6,
    nombre: "Mercado de las Chimeneas",
    region: "Barrio Humeante",
    descripcion: "Laberinto de puestos entre ductos de vapor donde se comercian piezas, planos y secretos."
  }
];

export const tagsMock = [
  { id: 1, nombre: "Ingeniería" },
  { id: 2, nombre: "Gremio del Vapor" },
  { id: 3, nombre: "Reliquia" },
  { id: 4, nombre: "Aeronáutica" },
  { id: 5, nombre: "Autómatas" },
  { id: 6, nombre: "Alquimia" },
  { id: 7, nombre: "Exploración" },
  { id: 8, nombre: "Espionaje" }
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
  },
  {
    id: 3,
    nombre: "Isadora Brass",
    titulo: "Capitana de Dirigibles",
    biografia: "Veterana de las rutas del Canal Alto, al mando del dirigible Aurora. Conoce cada corriente de aire entre Brassgate y las islas flotantes.",
    ubicacion: ubicacionesMock[2],
    tags: [tagsMock[3], tagsMock[6]]
  },
  {
    id: 4,
    nombre: "Bartolomé Ferro",
    titulo: "Capataz Minero",
    biografia: "Dirige a más de trescientos mineros en el Pozo Siete. Impuso el uso obligatorio de lámparas selladas tras el derrumbe de 1890.",
    ubicacion: ubicacionesMock[3],
    tags: [tagsMock[1], tagsMock[0]]
  },
  {
    id: 5,
    nombre: "Eleonora Halloway",
    titulo: "Maestra de Autómatas",
    biografia: "Fundadora de la Academia que lleva su apellido. Defiende que un autómata bien calibrado puede aprender de sus propios errores.",
    ubicacion: ubicacionesMock[4],
    tags: [tagsMock[4], tagsMock[0]]
  },
  {
    id: 6,
    nombre: "Cornelius Quill",
    titulo: "Alquimista del Éter",
    biografia: "Experto en destilar éter y estabilizarlo en frascos de cristal reforzado. Sus métodos son brillantes y poco ortodoxos.",
    ubicacion: ubicacionesMock[1],
    tags: [tagsMock[5], tagsMock[2]]
  },
  {
    id: 7,
    nombre: "Mara Sootfield",
    titulo: "Informante del Gremio",
    biografia: "Se mueve entre los puestos del Mercado de las Chimeneas recogiendo rumores, cartas cifradas y favores que nadie admite deber.",
    ubicacion: ubicacionesMock[5],
    tags: [tagsMock[7], tagsMock[1]]
  },
  {
    id: 8,
    nombre: "Teodoro Marsh",
    titulo: "Cartógrafo Errante",
    biografia: "Viajero sin base fija que traza mapas de territorios que aún no figuran en ningún atlas oficial.",
    ubicacion: null,
    tags: []
  }
];

export const artefactosMock = [
  {
    id: 1,
    nombre: "Forjador de Bolsillo",
    tipo: "Herramienta de Creación",
    descripcion: "Guantelete mecánico capaz de ensamblar piezas metálicas en segundos antes de requerir enfriamiento.",
    personajeId: 1
  },
  {
    id: 2,
    nombre: "Brújula de Éter",
    tipo: "Instrumento de Navegación",
    descripcion: "Aguja suspendida en éter que señala las corrientes de aire más estables, incluso dentro de tormentas.",
    personajeId: 3
  },
  {
    id: 3,
    nombre: "Pistón, el Centinela",
    tipo: "Autómata",
    descripcion: "Autómata de vigilancia con ojos de cristal ámbar y un vocabulario de apenas cuarenta palabras.",
    personajeId: 5
  },
  {
    id: 4,
    nombre: "Lámpara de Presión Perpetua",
    tipo: "Reliquia",
    descripcion: "Lámpara que brilla sin combustible visible. Su mecanismo interno aún no ha sido desmontado con éxito.",
    personajeId: 6
  },
  {
    id: 5,
    nombre: "Monóculo de Lentes Cromáticas",
    tipo: "Accesorio",
    descripcion: "Monóculo con lentes intercambiables que revelan tintas invisibles y marcas de desgaste en metales.",
    personajeId: 7
  },
  {
    id: 6,
    nombre: "Taladro Neumático Ferrum-9",
    tipo: "Herramienta Pesada",
    descripcion: "Taladro de aire comprimido capaz de perforar roca viva sin sobrecalentarse durante un turno completo.",
    personajeId: 4
  },
  {
    id: 7,
    nombre: "Reloj Cronométrico de Bolsillo",
    tipo: "Accesorio",
    descripcion: "Reloj de precisión usado para sincronizar las bitácoras de las expediciones aéreas.",
    personajeId: 2
  },
  {
    id: 8,
    nombre: "Ala Planeadora Plegable",
    tipo: "Vehículo",
    descripcion: "Armazón de latón y lona que se pliega en una mochila y permite planear desde la cubierta de un dirigible.",
    personajeId: 3
  },
  {
    id: 9,
    nombre: "Frasco de Éter Condensado",
    tipo: "Reliquia",
    descripcion: "Frasco de cristal reforzado con éter en estado líquido. Se recomienda no agitarlo.",
    personajeId: 6
  },
  {
    id: 10,
    nombre: "Guantelete Regulador",
    tipo: "Herramienta de Creación",
    descripcion: "Pieza complementaria del Forjador que enfría y estabiliza el metal recién ensamblado.",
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
  },
  {
    id: 2,
    titulo: "Bitácora del Aurora",
    fechaRegistro: "1891-03-02",
    contenido: "Registro de vuelo de la travesía hacia las islas flotantes: vientos, altitudes y un incidente con una tormenta eléctrica.",
    personajeId: 3
  },
  {
    id: 3,
    titulo: "Planos del Autómata Centinela",
    fechaRegistro: "1893-07-21",
    contenido: "Esquemas de engranajes, tensores y el sistema de memoria por tarjetas perforadas del modelo Pistón.",
    personajeId: 5
  },
  {
    id: 4,
    titulo: "Informe del Derrumbe en el Pozo Siete",
    fechaRegistro: "1890-11-30",
    contenido: "Cronología del accidente, causas estructurales y las nuevas normas de seguridad adoptadas en las Minas de Ferrum.",
    personajeId: 4
  },
  {
    id: 5,
    titulo: "Cartas Cifradas del Gremio",
    fechaRegistro: "1892-05-09",
    contenido: "Colección de mensajes interceptados en el Mercado de las Chimeneas. El cifrado usa una tabla de engranajes rotatoria.",
    personajeId: 7
  },
  {
    id: 6,
    titulo: "Catálogo de Planos Antiguos",
    fechaRegistro: "1888-01-15",
    contenido: "Inventario de los planos recuperados de la antigua biblioteca cronométrica, ordenados por época y estado de conservación.",
    personajeId: 2
  },
  {
    id: 7,
    titulo: "Memorias sobre la Destilación de Éter",
    fechaRegistro: "1894-09-12",
    contenido: "Procedimientos de destilación, riesgos de inestabilidad y notas personales sobre experimentos fallidos.",
    personajeId: 6
  },
  {
    id: 8,
    titulo: "Diario de Pruebas del Forjador",
    fechaRegistro: "1889-12-03",
    contenido: "Anotaciones sobre treinta y dos pruebas del Forjador de Bolsillo, con tiempos de ensamblaje y de enfriamiento.",
    personajeId: 1
  }
];
