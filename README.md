# 🏟️ Ejercicio — Football Manager Squad CRUD

**Taller:** Desarrollo Frontend con React  
**Tema:** Integración React + API REST (Express)  
**Dificultad:** Intermedia  

---

## 🎯 Objetivos de aprendizaje

Al completar este ejercicio serás capaz de:

- Estructurar una aplicación React con separación de responsabilidades por componentes
- Consumir una API REST desde React usando `fetch` y `useEffect`
- Gestionar estado global de manera local con `useState`
- Construir y exponer endpoints RESTful con Express.js
- Manejar datos en memoria en el servidor (sin base de datos)
- Implementar las operaciones **Crear, Leer, Actualizar y Eliminar (CRUD)** de punta a punta

---

## 📋 Descripción del proyecto

Debes construir una aplicación web para gestionar la plantilla de jugadores de un equipo en **Football Manager**. La aplicación tiene dos partes:

- **Frontend:** una SPA (Single Page Application) desarrollada en React que permite ver, registrar, editar y eliminar jugadores a través de una interfaz visual.
- **Backend:** un servidor Express.js que expone una API REST y mantiene los jugadores en memoria (un array de objetos).

Se te entrega como referencia el diseño HTML + Tailwind del proyecto. Tu trabajo es **implementarlo en React** conectado al backend.

---

## 🧩 Modelo de datos

Cada jugador tiene la siguiente estructura:

```json
{
  "id": 1,
  "name": "Lionel Messi",
  "age": 37,
  "nat": "ARG",
  "position": "Delantero",
  "height": 169,
  "weight": 67,
  "pac": 14,
  "tec": 20,
  "dri": 20,
  "fin": 19,
  "pas": 20
}
```

### Campos

| Campo      | Tipo     | Descripción                                              |
|------------|----------|----------------------------------------------------------|
| `id`       | number   | Identificador único, autogenerado en el servidor         |
| `name`     | string   | Nombre completo del jugador                              |
| `age`      | number   | Edad (15 – 45)                                           |
| `nat`      | string   | Nacionalidad — código de 3 letras, ej. `ARG`             |
| `position` | string   | `Arquero`, `Defensa`, `Mediocampista` o `Delantero`      |
| `height`   | number   | Altura en centímetros                                    |
| `weight`   | number   | Peso en kilogramos                                       |
| `pac`      | number   | Velocidad — valor entre 0 y 20                           |
| `tec`      | number   | Técnica — valor entre 0 y 20                             |
| `dri`      | number   | Regate — valor entre 0 y 20                              |
| `fin`      | number   | Finalización — valor entre 0 y 20                        |
| `pas`      | number   | Pase — valor entre 0 y 20                                |

---

## 🖥️ Backend — Express.js

### Configuración inicial

```
backend/
├── index.js
└── package.json
```

Instala las dependencias necesarias:

```bash
npm init -y
npm install express cors
```

El servidor debe iniciar en el puerto `3001`.  
Habilita CORS para que el frontend en `localhost:5173` (Vite) pueda comunicarse.

### Datos en memoria

Define un array inicial con **al menos 4 jugadores de ejemplo** para que la aplicación tenga datos al arrancar:

```js
let players = [
  { id: 1, name: "Emiliano Martínez", age: 31, nat: "ARG", position: "Arquero", height: 195, weight: 87, pac: 9,  tec: 11, dri: 7,  fin: 6,  pas: 12 },
  // ... más jugadores
];
let nextId = 5;
```

---

### 📡 Endpoints de la API

#### `GET /api/players`

Retorna la lista completa de jugadores.

- **Parámetros de query opcionales:**
  - `name` — filtra por nombre (búsqueda parcial, case-insensitive)
  - `position` — filtra por posición exacta

- **Respuesta exitosa — 200 OK:**

```json
[
  {
    "id": 1,
    "name": "Emiliano Martínez",
    "age": 31,
    "nat": "ARG",
    "position": "Arquero",
    "height": 195,
    "weight": 87,
    "pac": 9,
    "tec": 11,
    "dri": 7,
    "fin": 6,
    "pas": 12
  }
]
```

---

#### `GET /api/players/:id`

Retorna un jugador específico por su `id`.

- **Respuesta exitosa — 200 OK:** objeto del jugador
- **Error — 404 Not Found:**

```json
{ "error": "Jugador no encontrado" }
```

---

#### `POST /api/players`

Crea un nuevo jugador. El `id` es generado automáticamente en el servidor.

- **Body (JSON):**

```json
{
  "name": "Rodrigo De Paul",
  "age": 30,
  "nat": "ARG",
  "position": "Mediocampista",
  "height": 181,
  "weight": 76,
  "pac": 14,
  "tec": 16,
  "dri": 15,
  "fin": 12,
  "pas": 17
}
```

- **Validaciones requeridas:**
  - Todos los campos son obligatorios
  - `position` debe ser uno de: `Arquero`, `Defensa`, `Mediocampista`, `Delantero`
  - Los atributos `pac`, `tec`, `dri`, `fin`, `pas` deben estar entre 0 y 20

- **Respuesta exitosa — 201 Created:** objeto del jugador creado (con su `id`)
- **Error — 400 Bad Request:**

```json
{ "error": "Todos los campos son requeridos" }
```

---

#### `PUT /api/players/:id`

Actualiza todos los datos de un jugador existente.

- **Body (JSON):** misma estructura que `POST`, con todos los campos

- **Respuesta exitosa — 200 OK:** objeto del jugador actualizado
- **Error — 404 Not Found:**

```json
{ "error": "Jugador no encontrado" }
```

---

#### `DELETE /api/players/:id`

Elimina un jugador por su `id`.

- **Respuesta exitosa — 200 OK:**

```json
{ "message": "Jugador eliminado correctamente" }
```

- **Error — 404 Not Found:**

```json
{ "error": "Jugador no encontrado" }
```

---

### Resumen de endpoints

| Método   | Ruta                  | Descripción                       |
|----------|-----------------------|-----------------------------------|
| `GET`    | `/api/players`        | Listar todos los jugadores        |
| `GET`    | `/api/players/:id`    | Obtener un jugador por ID         |
| `POST`   | `/api/players`        | Crear un nuevo jugador            |
| `PUT`    | `/api/players/:id`    | Actualizar un jugador existente   |
| `DELETE` | `/api/players/:id`    | Eliminar un jugador               |

---

## ⚛️ Frontend — React

### Estructura de carpetas sugerida

```
frontend/
├── public/
└── src/
    ├── components/
    │   ├── PlayerTable.jsx      ← tabla con la lista de jugadores
    │   ├── PlayerRow.jsx        ← fila individual de la tabla
    │   ├── PlayerModal.jsx      ← modal compartido para crear y editar
    │   ├── DeleteModal.jsx      ← modal de confirmación de eliminación
    │   ├── StatBar.jsx          ← barra visual de atributo (0–20)
    │   └── Filters.jsx          ← buscador y filtro de posición
    ├── hooks/
    │   └── usePlayers.js        ← lógica de estado y llamadas a la API
    ├── services/
    │   └── playerService.js     ← funciones fetch hacia la API
    ├── App.jsx
    └── main.jsx
```

### Checklist de funcionalidades

**Visualización**
- [ ] Tabla con todos los atributos del jugador
- [ ] Barras de progreso para `pac`, `tec`, `dri`, `fin`, `pas` con color dinámico
- [ ] Badge de posición con color diferenciado por rol
- [ ] Avatar con iniciales del jugador

**Filtros**
- [ ] Búsqueda en tiempo real por nombre
- [ ] Filtro por posición
- [ ] Contador de jugadores mostrados

**Crear jugador**
- [ ] Botón "Registrar jugador" en el header
- [ ] Modal con formulario completo
- [ ] Sliders para los atributos (0–20) con valor coloreado en tiempo real
- [ ] Validación en cliente antes de enviar
- [ ] Llamada `POST /api/players` y actualización de la lista

**Editar jugador**
- [ ] Botón de edición por fila
- [ ] Mismo modal pre-cargado con datos del jugador
- [ ] Llamada `PUT /api/players/:id` y actualización de la lista

**Eliminar jugador**
- [ ] Botón de eliminación por fila
- [ ] Modal de confirmación con el nombre del jugador
- [ ] Llamada `DELETE /api/players/:id` y actualización de la lista

**UX**
- [ ] Toast de notificación tras cada operación exitosa
- [ ] Manejo de errores de la API (mostrar mensaje si falla)
- [ ] Estado vacío cuando no hay jugadores o no hay resultados

---

### Cómo consumir la API desde React

Crea un archivo `src/services/playerService.js` con funciones para cada operación:

```js
const BASE_URL = 'http://localhost:3001/api';

export async function getPlayers(filters = {}) {
  const params = new URLSearchParams(filters);
  const res = await fetch(`${BASE_URL}/players?${params}`);
  if (!res.ok) throw new Error('Error al obtener jugadores');
  return res.json();
}

export async function createPlayer(data) {
  const res = await fetch(`${BASE_URL}/players`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Error al crear jugador');
  return res.json();
}

export async function updatePlayer(id, data) {
  // TODO: implementar
}

export async function deletePlayer(id) {
  // TODO: implementar
}
```

---

## 🚀 Pasos de implementación sugeridos

1. **Inicializa el servidor Express** — configura CORS, el array en memoria y el `nextId`
2. **Implementa `GET /api/players`** — responde con el array completo
3. **Levanta el frontend con Vite** — `npm create vite@latest frontend -- --template react`
4. **Crea el servicio `getPlayers`** y carga los jugadores en `App.jsx` con `useEffect`
5. **Construye `PlayerTable` y `PlayerRow`** para mostrar los datos
6. **Agrega `StatBar`** con barra de progreso y color dinámico
7. **Implementa `POST /api/players`** y el modal de creación en el frontend
8. **Implementa `PUT /api/players/:id`** y reutiliza el modal para edición
9. **Implementa `DELETE /api/players/:id`** y el modal de confirmación
10. **Agrega los filtros** — búsqueda por nombre y filtro por posición

---

## 🏆 Extensiones opcionales

Estos puntos no son obligatorios, pero suman al aprendizaje:

- **Ordenamiento** — permite ordenar la tabla por cualquier columna (nombre, edad, atributo)
- **Paginación** — muestra 10 jugadores por página con controles de navegación
- **Estadística de equipo** — calcula y muestra el promedio de cada atributo de toda la plantilla
- **Exportar plantilla** — botón que descarga los jugadores como `plantilla.json`
- **Filtro por rango de atributo** — slider doble para filtrar jugadores con PAC entre X e Y

---

## ✅ Criterios de evaluación

| Criterio                                     | Peso |
|----------------------------------------------|------|
| API Express funcional con los 5 endpoints     | 30 % |
| Listado y filtros en React                    | 20 % |
| Modal de creación con validación              | 20 % |
| Modal de edición con datos pre-cargados       | 15 % |
| Modal de confirmación y eliminación           | 10 % |
| Manejo de errores y feedback al usuario       | 5 %  |

---

> 💡 **Tip:** Los datos en el servidor viven en memoria, por lo que al reiniciar el servidor se restablecen al estado inicial. Esto es intencional para este ejercicio.