# Ejercicio de Repaso: API REST de Películas y Usuarios para CineFX

**Objetivo:** Repaso corto antes del examen. Cada cosa sale **una sola vez**:
- **Películas** (por **código de texto** `P001`): listar, buscar una y crear con `409`.
- **Usuarios** (por **id numérico**): buscar uno, actualizar con `409` y borrar.

Tienes que crear tú: `package.json` (con `express` y `picocolors`), la carpeta `DATOS_API` con los dos JSON y el archivo `api.js`.

---

## 📁 Archivos de Datos Iniciales (`DATOS_API/`)

### 1. `DATOS_API/peliculas.json`
```json
[
  {
    "codigo": "P001",
    "titulo": "Handia",
    "director": "Aitor Arregi",
    "estreno": "2017-09-22T00:00:00",
    "estado": "En cartelera"
  },
  {
    "codigo": "P002",
    "titulo": "Loreak",
    "director": "Jon Garaño",
    "estreno": "2014-10-31T00:00:00",
    "estado": "Retirada"
  }
]
```

### 2. `DATOS_API/usuarios.json`
```json
[
  {
    "id": 1,
    "nombre": "Irati Goñi",
    "email": "irati@cine.com"
  },
  {
    "id": 2,
    "nombre": "Ander Urkiza",
    "email": "ander@cine.com"
  },
  {
    "id": 3,
    "nombre": "Leire Mujika",
    "email": "leire@cine.com"
  }
]
```

> 💡 Haz también una copia de los dos archivos en una carpeta `DATOS_ORIGINALES`.

---

## 📋 Requisitos de la API

1. **Servidor y Logger:**
   * Puerto **`5110`** (`http://127.0.0.1:5110/`).
   * `express.json()`.
   * Middleware con `picocolors`: método, URL y código de estado (verde `2xx`, rojo `4xx`).
   * Cualquier ruta que no exista → `404` con un JSON de error.

2. **Películas (por código):**
   * `GET /api/peliculas`: lista todas (`200`).
   * `GET /api/peliculas/:codigo`: devuelve una por su código. `404` si no existe.
   * `POST /api/peliculas`: el cliente envía `titulo`, `director` y `estreno`.
     * **`409`** si ya existe una película con ese `titulo`. No se crea ni se guarda nada.
     * Si no está repetida, el servidor asigna `codigo` (`P` + 3 cifras: la primera nueva es `P003`) y `estado` siempre `"En cartelera"`.
     * La fecha `estreno` se guarda **tal cual llega**.
     * Guarda en `peliculas.json` y devuelve `201` con la película, en el orden `codigo`, `titulo`, `director`, `estreno`, `estado`.

3. **Usuarios (por id):**
   * `GET /api/usuarios/:id`: devuelve un usuario por su id. `404` si no existe.
   * `PUT /api/usuarios/:id`: actualiza `nombre` y/o `email`. El `id` no cambia y lo que no se envía se conserva.
     * `404` si el usuario no existe.
     * **`409`** si el `email` que se envía ya lo tiene **otro** usuario. Mandar su propio email **no** es conflicto.
     * Guarda en `usuarios.json` y devuelve `200` con el usuario actualizado.
   * `DELETE /api/usuarios/:id`: lo elimina, guarda en `usuarios.json` y devuelve `200`. `404` si no existe.

4. **Fuera del alcance:** no se validan campos (no se usa el `400`).

> 🔄 **Para reiniciar los datos:** restaura los dos JSON desde `DATOS_ORIGINALES` y reinicia el servidor.
