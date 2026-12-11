# Cliente · consultorio app — prototipo navegable

Prototipo navegable de la aplicación de gestión del consultorio de la Dra. María Isabel Saavedra
(medicina del deporte y nutrición). Es una maqueta de diseño: **todos los pacientes, documentos,
teléfonos y correos son ficticios** (teléfonos 555, dominio `correo.com`, cédulas de ejemplo).
Lo que se escribe en el prototipo se guarda solo en el navegador de quien lo usa.

**Ver en línea:** https://rsvproddev-46.github.io/Cliente-consultorio-app/

## Contenido

| Ruta | Qué es |
|---|---|
| `index.html` | El prototipo completo (una sola página) |
| `ent/` | Fuentes, imágenes y PDF de ejemplo de los entregables (historia clínica, informe, plan) |
| `manifest.webmanifest`, `sw.js`, `iconos/` | Lo que hace que se pueda instalar como app (PWA) y funcione sin conexión |
| `publicacion.js` | Pone en el menú la versión y la fecha/hora de publicación, y registra la PWA |
| `version.json`, `CHANGELOG.md` | Número de versión publicada, versión del artefacto de origen e historial |
| `herramientas/` | `publicar.py` (prepara cada iteración), plantilla del service worker y generador de iconos |
| `robots.txt` | Pide a los buscadores no indexar el sitio |
| `.nojekyll` | GitHub Pages sirve los archivos tal cual |

## Instalar en el celular o el computador

- **Android (Chrome):** abre el enlace → menú ⋮ → *Instalar app* (o *Agregar a la pantalla principal*).
- **iPhone (Safari):** abre el enlace → botón Compartir → *Agregar a pantalla de inicio*.
- **Computador (Chrome o Edge):** abre el enlace → icono de instalar en la barra de direcciones.

La app se actualiza sola: al abrirla con internet carga la última versión publicada.
Sin conexión abre la última versión que se descargó.

## Versiones

Cada publicación sube el número de versión. En el menú lateral de la app aparece
**Versión N · Publicada fecha y hora** (hora de Colombia). `version.json` y `CHANGELOG.md`
guardan qué versión del artefacto de claude.ai se publicó en cada una, y cada versión entra
por su propio pull request, así que el historial de git permite volver a cualquiera.

El procedimiento para publicar una nueva iteración está en [PUBLICAR.md](PUBLICAR.md).
