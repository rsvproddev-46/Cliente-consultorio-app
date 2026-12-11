# Cómo publicar una nueva iteración

El prototipo se diseña como artefacto de Claude ("Consultorio · prototipo navegable").
Cuando una iteración está lista, se copia aquí y GitHub Pages la publica sola.

## Pedírselo a Claude (lo normal)

En el proyecto, escribe algo como *"publica la nueva iteración del prototipo"*. Claude:

1. Descarga del artefacto `index.html` y todos los archivos de `ent/`.
2. Revisa que no haya datos reales de pacientes (correos, teléfonos, cédulas, nombres
   que aparezcan en los archivos reales de la doctora).
3. Reemplaza `index.html` y `ent/` en una rama `claude/...` y ejecuta
   `python3 herramientas/publicar.py --artefacto-version <id> --nota "<qué cambió>"`, que sube la
   versión, pone la fecha y hora en el menú, actualiza la PWA (`sw.js`) y el `CHANGELOG.md`.
4. Hace commit `Versión N` y abre un pull request hacia `main` (Claude no puede escribir directo en `main`).
5. Tú revisas el PR y le das **Merge**. En 1–2 minutos queda en
   https://rsvproddev-46.github.io/Cliente-consultorio-app/ y las apps instaladas se actualizan
   la próxima vez que se abran con internet.

## Hacerlo a mano

1. Descarga el artefacto (índice + carpeta `ent/`) y descomprímelo.
2. Copia `index.html` y `ent/` sobre la raíz de este repo (no toques los demás archivos).
3. ```bash
   python3 herramientas/publicar.py --artefacto-version <id> --nota "Qué cambió"
   git add -A
   git commit -m "Versión N"
   git push origin main
   ```
   La fecha y hora del menú es la del momento en que corre `publicar.py`.

## Lista de revisión antes de publicar (repo público)

- [ ] Solo pacientes de ejemplo; nada copiado de las historias clínicas reales.
- [ ] Teléfonos `555`, correos `@correo.com`, cédulas enmascaradas o de ejemplo.
- [ ] Ningún PDF o imagen del material del cliente (`contexto-cliente/`) que tenga datos reales.
- [ ] Sin claves, tokens ni enlaces privados.

## Configuración única (se hace una sola vez)

1. Crear la rama `main` a partir de la primera rama publicada y ponerla como rama por defecto
   (Settings → General → Default branch).
2. Settings → Pages → *Deploy from a branch* → `main` / `/ (root)`.
