import express from 'express'
import cors from 'cors'
import { continentes, grupos, selecciones, partidos } from './datos-mundial.js'

// ---------------------------------------------------------------------------
// 1. Configuración
// ---------------------------------------------------------------------------

const PORT = 3001

// La dejo como constante nombrada para tener la configuración de CORS en un
// solo lugar: origin '*' acepta peticiones desde cualquier origen, y methods
// es la lista de verbos que el navegador tiene permitido usar contra la API.
const OPCIONES_CORS = {
  origin: '*',
  methods: ['GET', 'POST', 'DELETE'],
}

const app = express()

// ---------------------------------------------------------------------------
// 2. Middlewares
// ---------------------------------------------------------------------------

app.use(cors(OPCIONES_CORS))
app.use(express.json()) // transformar el cuerpo de las peticiones en JSON

// ---------------------------------------------------------------------------
// 3. Funciones helper
// ---------------------------------------------------------------------------

// Busco UNA selección por id: find devuelve el primer match o undefined.
// El id llega como texto desde la URL, por eso lo convierto con Number.
const buscarSeleccionPorId = (id) => selecciones.find((s) => s.id === Number(id))

// El usuario escribe /api/copas/argentina, /Argentina o /ARGENTINA: comparo
// ambos lados en minúsculas para que la búsqueda no dependa del formato.
const buscarSeleccionPorNombre = (nombre) =>
  selecciones.find((s) => s.nombre.toLowerCase() === nombre.toLowerCase())

const buscarContinentePorNombre = (nombre) =>
  continentes.find((c) => c.nombre.toLowerCase() === nombre.toLowerCase())

// ---------------------------------------------------------------------------
// 4. Rutas de selecciones
// ---------------------------------------------------------------------------

// Una sola ruta atiende /api/selecciones con y sin query params:
// los filtros se encadenan, así ?continente=Europa&campeon=true también funciona.
app.get('/api/selecciones', (req, res) => {
  const { continente, campeon } = req.query

  let resultado = selecciones

  if (continente) {
    // Búsqueda anidada: la selección solo guarda continenteId, no el nombre.
    // Primero resuelvo el continente (find, una pasada sobre 5 elementos) y
    // recién después filtro las selecciones por su id.
    const continenteEncontrado = buscarContinentePorNombre(continente)

    if (!continenteEncontrado) {
      return res.status(404).json({ error: `No existe el continente ${continente}` })
    }

    resultado = resultado.filter((s) => s.continenteId === continenteEncontrado.id)
  }

  if (campeon === 'true') {
    // Una selección es campeona si ganó al menos una copa: el dato es un
    // array de años, así que basta con mirar su largo.
    resultado = resultado.filter((s) => s.copas.length > 0)
  }

  res.status(200).json(resultado)
})

app.get('/api/selecciones/:id', (req, res) => {
  const seleccion = buscarSeleccionPorId(req.params.id)

  if (!seleccion) {
    return res.status(404).json({ error: `No existe la selección ${req.params.id}` })
  }

  res.status(200).json(seleccion)
})

// ---------------------------------------------------------------------------
// 5. Rutas de copas
// ---------------------------------------------------------------------------

// Cada selección tiene su propio array de copas: con map quedarían 16 arrays
// anidados dentro de otro array. flatMap hace la misma transformación y
// aplana el resultado en una sola lista, que es justo lo que quiero devolver.
// Como flatMap ya devolvió un array nuevo, ordenarlo con sort no toca los datos.
app.get('/api/copas', (req, res) => {
  const copas = selecciones.flatMap((s) => s.copas).sort((a, b) => a - b)

  res.status(200).json(copas)
})

app.get('/api/copas/:seleccion', (req, res) => {
  const seleccion = buscarSeleccionPorNombre(req.params.seleccion)

  // "No existe" y "no tiene" son cosas distintas: si la selección no está,
  // es 404; si existe pero nunca ganó, la respuesta correcta es 200 con [].
  if (!seleccion) {
    return res.status(404).json({ error: `No existe la selección ${req.params.seleccion}` })
  }

  res.status(200).json(seleccion.copas)
})

// ---------------------------------------------------------------------------
// 6. Estadísticas
// ---------------------------------------------------------------------------

// reduce recorre el array acumulando: con un número de partida sirve para
// sumar, y con un objeto de partida sirve para contar por categoría.
app.get('/api/estadisticas', (req, res) => {
  // Acumulador número: sumo el largo del array de copas de cada selección.
  const totalCopasRepartidas = selecciones.reduce((acc, s) => acc + s.copas.length, 0)

  // Acumulador objeto: por cada selección resuelvo el nombre de su continente
  // (búsqueda anidada dentro del reduce) y sumo 1 a esa clave.
  const seleccionesPorContinente = selecciones.reduce((acc, s) => {
    const continente = continentes.find((c) => c.id === s.continenteId)
    acc[continente.nombre] = (acc[continente.nombre] || 0) + 1
    return acc
  }, {})

  const sumaRankings = selecciones.reduce((acc, s) => acc + s.fifaRanking, 0)

  res.status(200).json({
    totalSelecciones: selecciones.length,
    totalCopasRepartidas,
    seleccionesPorContinente,
    rankingFifaPromedio: sumaRankings / selecciones.length,
  })
})

// ---------------------------------------------------------------------------
// 9. Ruta no encontrada y arranque
// ---------------------------------------------------------------------------

// Si ninguna ruta de arriba respondió, la petición cae aquí: 404 con mensaje
// claro en vez de la página de error por defecto de Express.
app.use((req, res) => {
  res.status(404).json({ error: `La ruta ${req.originalUrl} no existe` })
})

// Manejador de errores (4 argumentos): atrapa, por ejemplo, un body con JSON
// malformado. Sin esto el servidor respondería un error en HTML; con esto
// responde 400 en JSON y nunca se cae.
app.use((error, req, res, next) => {
  res.status(400).json({ error: 'JSON inválido en el cuerpo de la petición' })
})

app.listen(PORT, () => {
  console.log(`✅ API Mundial 2026 corriendo → http://localhost:${PORT}`)
})
