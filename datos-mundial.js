// ---------------------------------------------------------------------------
// Datos del Mundial 2026
// Toda la información vive en memoria: si el servidor se reinicia, los
// resultados registrados se pierden (es lo esperado, no hay base de datos).
// ---------------------------------------------------------------------------

// Un continente agrupa selecciones
export const continentes = [
  { id: 1, nombre: 'Sudamérica', confederacion: 'CONMEBOL' },
  { id: 2, nombre: 'Europa', confederacion: 'UEFA' },
  { id: 3, nombre: 'Norteamérica', confederacion: 'CONCACAF' },
  { id: 4, nombre: 'África', confederacion: 'CAF' },
  { id: 5, nombre: 'Asia', confederacion: 'AFC' },
]

// Los grupos del torneo
export const grupos = [
  { id: 1, nombre: 'A' },
  { id: 2, nombre: 'B' },
  { id: 3, nombre: 'C' },
  { id: 4, nombre: 'D' },
]

// Cada selección pertenece a UN grupo y a UN continente (por su id).
// `copas` = los años de los mundiales que ganó.
export const selecciones = [
  { id: 1, nombre: 'Brasil', grupoId: 1, continenteId: 1, fifaRanking: 5, copas: [1958, 1962, 1970, 1994, 2002] },
  { id: 2, nombre: 'Chile', grupoId: 1, continenteId: 1, fifaRanking: 45, copas: [] },
  { id: 3, nombre: 'Italia', grupoId: 1, continenteId: 2, fifaRanking: 9, copas: [1934, 1938, 1982, 2006] },
  { id: 4, nombre: 'Japón', grupoId: 1, continenteId: 5, fifaRanking: 17, copas: [] },
  { id: 5, nombre: 'Argentina', grupoId: 2, continenteId: 1, fifaRanking: 1, copas: [1978, 1986, 2022] },
  { id: 6, nombre: 'Alemania', grupoId: 2, continenteId: 2, fifaRanking: 10, copas: [1954, 1974, 1990, 2014] },
  { id: 7, nombre: 'México', grupoId: 2, continenteId: 3, fifaRanking: 13, copas: [] },
  { id: 8, nombre: 'Senegal', grupoId: 2, continenteId: 4, fifaRanking: 19, copas: [] },
  { id: 9, nombre: 'Francia', grupoId: 3, continenteId: 2, fifaRanking: 3, copas: [1998, 2018] },
  { id: 10, nombre: 'Uruguay', grupoId: 3, continenteId: 1, fifaRanking: 15, copas: [1930, 1950] },
  { id: 11, nombre: 'Estados Unidos', grupoId: 3, continenteId: 3, fifaRanking: 16, copas: [] },
  { id: 12, nombre: 'Portugal', grupoId: 3, continenteId: 2, fifaRanking: 6, copas: [] },
  { id: 13, nombre: 'España', grupoId: 4, continenteId: 2, fifaRanking: 2, copas: [2010] },
  { id: 14, nombre: 'Inglaterra', grupoId: 4, continenteId: 2, fifaRanking: 4, copas: [1966] },
  { id: 15, nombre: 'Marruecos', grupoId: 4, continenteId: 4, fifaRanking: 12, copas: [] },
  { id: 16, nombre: 'Corea del Sur', grupoId: 4, continenteId: 5, fifaRanking: 23, copas: [] },
]

// Aquí se guardan los resultados que registres. Empiezan vacíos:
// los llenan las rutas POST.
// semifinales guarda objetos { numero: 1..4, local: {...}, visita: {...} }
export const partidos = {
  semifinales: [],
  final: null,
}
