import {
  personajesMock,
  documentosMock,
  ubicacionesMock,
  artefactosMock,
  tagsMock
} from "../data/mockData";

const API_URL = "http://localhost:8080/api";

// Mantener en true mientras se diseña la interfaz sin backend.
// Cambiar a false en tu laptop cuando Spring Boot esté corriendo en el puerto 8080.
export const USAR_DATOS_PRUEBA = true;

export async function obtenerPersonajes() {
  if (USAR_DATOS_PRUEBA) return personajesMock;
  const res = await fetch(`${API_URL}/personajes`);
  if (!res.ok) throw new Error("Error al obtener personajes");
  return res.json();
}

export async function crearPersonaje(nuevoPersonaje) {
  if (USAR_DATOS_PRUEBA) {
    return { ...nuevoPersonaje, id: Date.now() };
  }
  const res = await fetch(`${API_URL}/personajes`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(nuevoPersonaje)
  });
  if (!res.ok) throw new Error("Error al crear personaje");
  return res.json();
}

export async function obtenerDocumentos() {
  if (USAR_DATOS_PRUEBA) return documentosMock;
  const res = await fetch(`${API_URL}/documentos`);
  if (!res.ok) throw new Error("Error al obtener documentos");
  return res.json();
}

export async function obtenerUbicaciones() {
  if (USAR_DATOS_PRUEBA) return ubicacionesMock;
  const res = await fetch(`${API_URL}/ubicaciones`);
  if (!res.ok) throw new Error("Error al obtener ubicaciones");
  return res.json();
}

export async function obtenerArtefactos() {
  if (USAR_DATOS_PRUEBA) return artefactosMock;
  const res = await fetch(`${API_URL}/artefactos`);
  if (!res.ok) throw new Error("Error al obtener artefactos");
  return res.json();
}

export async function obtenerTags() {
  if (USAR_DATOS_PRUEBA) return tagsMock;
  const res = await fetch(`${API_URL}/tags`);
  if (!res.ok) throw new Error("Error al obtener tags");
  return res.json();
}