#!/usr/bin/env python3
"""Prepara una iteración del prototipo para publicarla en GitHub Pages.

Uso (desde la raíz del repo, después de copiar index.html y ent/ del artefacto):
    python3 herramientas/publicar.py --artefacto-version 1796948228-19b2 --nota "Qué cambió"

Hace:
  * sube el número de versión (version.json) y anota fecha y hora de Colombia;
  * inyecta en index.html el bloque de publicación (manifest PWA, iconos y publicacion.js);
  * regenera sw.js con un caché nuevo y la lista de archivos a guardar sin conexión;
  * añade una entrada a CHANGELOG.md.
Se puede volver a ejecutar sin duplicar nada: el bloque inyectado se reemplaza.
"""
import argparse, datetime, json, os, re, zoneinfo

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
INI, FIN = '<!-- PUBLICACION:inicio -->', '<!-- PUBLICACION:fin -->'
MESES = 'ene feb mar abr may jun jul ago sep oct nov dic'.split()


def ruta(*p):
    return os.path.join(RAIZ, *p)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--artefacto-version', required=True, help='id de versión del artefacto de claude.ai')
    ap.add_argument('--nota', default='', help='resumen de cambios de esta iteración')
    ap.add_argument('--misma-version', action='store_true', help='no sube el número (re-publicar la misma iteración)')
    a = ap.parse_args()

    vpath = ruta('version.json')
    prev = json.load(open(vpath)) if os.path.exists(vpath) else {'version': 0, 'historial': []}
    num = prev['version'] if a.misma_version else prev['version'] + 1

    ahora = datetime.datetime.now(zoneinfo.ZoneInfo('America/Bogota'))
    h12 = ahora.hour % 12 or 12
    fecha = f"{ahora.day} {MESES[ahora.month - 1]} {ahora.year}, {h12}:{ahora.minute:02d} {'a. m.' if ahora.hour < 12 else 'p. m.'}"

    hist = [h for h in prev.get('historial', []) if h['version'] != num]
    hist.append({'version': num, 'publicado': ahora.isoformat(timespec='minutes'),
                 'artefacto_version': a.artefacto_version, 'nota': a.nota})
    json.dump({'version': num, 'publicado': ahora.isoformat(timespec='minutes'), 'fecha_texto': fecha,
               'artefacto_version': a.artefacto_version, 'historial': hist},
              open(vpath, 'w'), ensure_ascii=False, indent=2)

    # 1) index.html: quitar bloque anterior e inyectar el nuevo antes del primer </head>
    html = open(ruta('index.html'), encoding='utf-8').read()
    html = re.sub(re.escape(INI) + r'.*?' + re.escape(FIN) + r'\n?', '', html, flags=re.S)
    pub = json.dumps({'version': num, 'fecha': fecha, 'artefacto': a.artefacto_version}, ensure_ascii=False)
    bloque = (f'{INI}\n<link rel="manifest" href="manifest.webmanifest">\n'
              '<meta name="theme-color" content="#1E3650">\n'
              '<meta name="apple-mobile-web-app-capable" content="yes">\n'
              '<meta name="mobile-web-app-capable" content="yes">\n'
              '<meta name="apple-mobile-web-app-title" content="Consultorio MI">\n'
              '<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">\n'
              '<link rel="apple-touch-icon" href="iconos/apple-touch-icon.png">\n'
              '<link rel="icon" type="image/png" href="iconos/icon-192.png">\n'
              f'<script>window.__PUB={pub}</script>\n'
              f'<script src="publicacion.js?v={num}" defer></script>\n{FIN}\n')
    i = html.find('</head>')
    if i < 0:
        raise SystemExit('No encontré </head> en index.html')
    html = html[:i] + bloque + html[i:]
    open(ruta('index.html'), 'w', encoding='utf-8').write(html)

    # 2) sw.js con la lista de archivos
    archivos = ['./', 'index.html', 'manifest.webmanifest', f'publicacion.js?v={num}']
    for carpeta in ('ent', 'iconos'):
        for d, _, fs in os.walk(ruta(carpeta)):
            for f in sorted(fs):
                archivos.append(os.path.relpath(os.path.join(d, f), RAIZ).replace(os.sep, '/'))
    sw = open(ruta('herramientas', 'sw.plantilla.js'), encoding='utf-8').read()
    sw = sw.replace('__VERSION__', str(num)).replace('__ARCHIVOS__', json.dumps(sorted(set(archivos)), indent=2))
    open(ruta('sw.js'), 'w', encoding='utf-8').write(sw)

    # 3) CHANGELOG
    cl = ruta('CHANGELOG.md')
    txt = open(cl, encoding='utf-8').read() if os.path.exists(cl) else '# Historial de versiones publicadas\n\n'
    txt = re.sub(rf'^## Versión {num} .*?(?=^## |\Z)', '', txt, flags=re.S | re.M)
    cab, _, resto = txt.partition('\n\n')
    entrada = (f'## Versión {num} · {fecha}\n\n'
               f'- Artefacto: versión `{a.artefacto_version}`\n'
               + (f'- {a.nota}\n' if a.nota else '') + '\n')
    open(cl, 'w', encoding='utf-8').write(cab + '\n\n' + entrada + resto)
    print(f'Versión {num} lista · {fecha} · artefacto {a.artefacto_version}')


if __name__ == '__main__':
    main()
