# API Mundial 2026 — Evaluación 1 · Backend y APIs REST

API REST construida con Node.js y Express que administra las 16 selecciones del Mundial 2026, organizadas por grupos y continentes, y permite registrar los resultados de las semifinales y la final.

Toda la información vive **en memoria** (arrays dentro del programa): no hay base de datos. Si el servidor se reinicia, los resultados registrados se pierden — es el comportamiento esperado en esta evaluación.

## Requisitos

- [Node.js](https://nodejs.org) 18 o superior (desarrollado con Node 24)
- npm (viene con Node)

## Instalación

```bash
git clone https://github.com/fsantanderg/backend-felipe-1.git
cd backend-felipe-1
npm install
```

## Ejecución

```bash
npm run dev    # levanta el servidor con recarga automática (node --watch)
# o bien
npm start
```

El servidor queda escuchando en el puerto **3001** → `http://localhost:3001`

## Endpoints

| Método | Ruta | Qué hace | Códigos |
|--------|------|----------|---------|
| GET | `/api/selecciones` | Todas las selecciones | 200 |
| GET | `/api/selecciones?continente=Europa` | Selecciones de un continente (búsqueda anidada por nombre) | 200 · 404 |
| GET | `/api/selecciones?campeon=true` | Solo las selecciones que ganaron al menos una copa | 200 |
| GET | `/api/selecciones/:id` | Una selección por su id | 200 · 404 |
| GET | `/api/copas` | Listado plano de todas las copas del torneo, ordenado | 200 |
| GET | `/api/copas/:seleccion` | Las copas de una selección, buscada por nombre (no distingue mayúsculas) | 200 · 404 |
| GET | `/api/estadisticas` | Resumen del torneo: totales, selecciones por continente y ranking promedio | 200 |
| POST | `/api/worldcup/2026/semifinals/:n` | Registra el resultado de la semifinal n (1 a 4) | 201 · 400 |
| GET | `/api/worldcup/2026/semifinals/:n` | Resultado de la semifinal n | 200 · 400 · 404 |
| GET | `/api/worldcup/2026/semifinals` | Las cuatro semifinales, con resultado o pendientes | 200 |
| POST | `/api/worldcup/2026/final` | Registra el resultado de la final | 201 · 400 |
| GET | `/api/worldcup/2026/final` | La final: quién jugó, goles y ganador | 200 · 404 |
| GET | `/api/grupos/:nombre/tabla` | ⭐ Extra: selecciones del grupo ordenadas por ranking FIFA | 200 · 404 |
| GET | `/api/worldcup/2026/camino/:seleccionId` | ⭐ Extra: todos los partidos que jugó una selección | 200 · 404 |

Cuerpo esperado por los POST de partidos:

```json
{
  "local":  { "seleccionId": 2, "goles": 2 },
  "visita": { "seleccionId": 6, "goles": 1 }
}
```

## Desafíos extra implementados

1. **Tabla de posiciones** — `GET /api/grupos/:nombre/tabla` ordena las selecciones del grupo por su ranking FIFA usando `sort()`.
2. **Camino al título** — `GET /api/worldcup/2026/camino/:seleccionId` reúne todos los partidos que jugó una selección (semifinal y final) con su resultado.
3. **Al campeón, su copa** — al registrar la final, el ganador recibe automáticamente la copa **2026** en su array de `copas`. Se puede comprobar consultando `/api/copas/:seleccion` después de la final.

## Colección de Postman

El archivo [`Mundial2026.postman_collection.json`](Mundial2026.postman_collection.json) está en la raíz del repositorio.

1. En Postman: **Import** → arrastrar el archivo.
2. La colección usa la variable `base_url` (ya definida como `http://localhost:3001`).
3. Está pensada para ejecutarse **en orden, de arriba a abajo, con el servidor recién levantado**: cada request indica en su nombre el código de estado esperado, incluidos los casos de error (400/404).

## Decisiones de diseño

- **Un partido se registra una sola vez**: repetir el POST de una semifinal o de la final responde `400`. Modificar un resultado correspondería a un verbo PUT, que no es parte de esta evaluación. Esto además garantiza que la copa 2026 no pueda duplicarse.
- **No hay empates**: en eliminación directa el ganador se calcula comparando goles, por lo que un marcador igualado responde `400`.
- **Los goles deben ser enteros ≥ 0**: se valida con `Number.isInteger`, que rechaza de una vez textos, decimales y valores nulos.
- **400 vs 404**: el `404` se reserva para recursos que no existen en la URL (una selección, un grupo, una semifinal aún no jugada); los datos inválidos dentro del cuerpo de un POST (por ejemplo un `seleccionId` inexistente) responden `400`.
- **Una lista vacía no es un error**: `/api/copas/chile` responde `200` con `[]` porque Chile existe aunque no tenga copas; `/api/copas/narnia` responde `404` porque esa selección no existe.
- **Datos en memoria**: al reiniciar el servidor, semifinales y final vuelven a estar vacías.

## Video

📺 [Ver video de presentación](https://youtube.com/PLACEHOLDER)

## Autor

Felipe Araya — Diplomado, Módulo 3: Backend y APIs REST
