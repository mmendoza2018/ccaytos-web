# Traza el logo (PNG de color plano) a SVG vectorial.
#
# No hay potrace ni autotrace en el entorno, así que el trazado se hace a mano:
#   1. se cuantiza la imagen a los TRES colores reales de la marca, medidos en la
#      Fase 4 — así se eliminan los artefactos del JPEG original;
#   2. se extraen los contornos con seguimiento de Moore (vecindad de 8);
#   3. se simplifican con Ramer–Douglas–Peucker.
#
# El resultado es un SVG de color plano, no una traza con ruido. Como el logo son
# tres colores sólidos, el vector es fiel.
#
#   python scripts/trazar-logo.py

import numpy as np
from PIL import Image

ORIGEN = 'public/marca.png'
LADO = 512  # resolución a la que se traza; el SVG luego escala a cualquier tamaño

# Los colores de marca, de docs/04-design-system.md.
PALETA = [
    ('granate', (158, 32, 36)),
    ('oro', (180, 131, 64)),
    ('blanco', (255, 255, 255)),
]

# Vecinos en sentido horario, empezando por el oeste.
VECINOS = [(-1, 0), (-1, -1), (0, -1), (1, -1), (1, 0), (1, 1), (0, 1), (-1, 1)]


def contornos(mascara):
    """Seguimiento de Moore. Devuelve una lista de polígonos en píxeles."""
    h, w = mascara.shape
    visto = np.zeros_like(mascara, dtype=bool)
    salida = []

    for y in range(h):
        for x in range(w):
            if not mascara[y, x] or visto[y, x]:
                continue
            # ¿es un píxel de borde? (tiene al menos un vecino vacío)
            if all(
                0 <= y + dy < h and 0 <= x + dx < w and mascara[y + dy, x + dx]
                for dx, dy in [(-1, 0), (1, 0), (0, -1), (0, 1)]
            ):
                continue

            inicio = (x, y)
            poli = [inicio]
            actual = inicio
            dir_entrada = 0
            for _ in range(200000):
                encontrado = False
                for k in range(8):
                    i = (dir_entrada + k) % 8
                    dx, dy = VECINOS[i]
                    nx, ny = actual[0] + dx, actual[1] + dy
                    if 0 <= nx < w and 0 <= ny < h and mascara[ny, nx]:
                        actual = (nx, ny)
                        poli.append(actual)
                        visto[ny, nx] = True
                        dir_entrada = (i + 5) % 8  # retroceder y seguir girando
                        encontrado = True
                        break
                if not encontrado or (len(poli) > 2 and actual == inicio):
                    break

            if len(poli) > 24:  # descartar motas
                salida.append(poli)
            for px, py in poli:
                visto[py, px] = True
    return salida


def simplificar(puntos, eps):
    """Ramer–Douglas–Peucker."""
    if len(puntos) < 3:
        return puntos
    p0 = np.array(puntos[0], dtype=float)
    p1 = np.array(puntos[-1], dtype=float)
    pts = np.array(puntos, dtype=float)
    v = p1 - p0
    n = np.hypot(*v)
    if n == 0:
        d = np.hypot(*(pts - p0).T)
    else:
        d = np.abs(np.cross(v, pts - p0)) / n
    i = int(np.argmax(d))
    if d[i] > eps:
        izq = simplificar(puntos[: i + 1], eps)
        der = simplificar(puntos[i:], eps)
        return izq[:-1] + der
    return [puntos[0], puntos[-1]]


def area(puntos):
    p = np.array(puntos, dtype=float)
    x, y = p[:, 0], p[:, 1]
    return 0.5 * abs(np.dot(x, np.roll(y, 1)) - np.dot(y, np.roll(x, 1)))


def main():
    im = Image.open(ORIGEN).convert('RGBA').resize((LADO, LADO), Image.LANCZOS)
    a = np.array(im).astype(int)
    rgb, alpha = a[:, :, :3], a[:, :, 3]

    dist = np.stack([((rgb - np.array(c)) ** 2).sum(axis=2) for _, c in PALETA])
    idx = np.argmin(dist, axis=0)
    opaco = alpha > 128

    piezas = []
    for i, (nombre, color) in enumerate(PALETA):
        mascara = (idx == i) & opaco
        if mascara.sum() < 60:
            continue
        polis = contornos(mascara)
        polis = [simplificar(p, 0.9) for p in polis]
        polis = [p for p in polis if len(p) >= 3 and area(p) > 40]
        polis.sort(key=area, reverse=True)
        if polis:
            piezas.append((nombre, color, polis))
            print(f'  {nombre:8} {len(polis)} contorno(s), '
                  f'{sum(len(p) for p in polis)} puntos')

    partes = [
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {LADO} {LADO}" '
        f'role="img" aria-label="Ccaytos AQP">',
        '<title>Ccaytos AQP</title>',
    ]
    for nombre, color, polis in piezas:
        hexa = '#%02X%02X%02X' % color
        d = ' '.join(
            'M' + ' L'.join(f'{x} {y}' for x, y in p) + ' Z' for p in polis
        )
        partes.append(f'<path fill="{hexa}" fill-rule="evenodd" d="{d}"/>')
    partes.append('</svg>')

    svg = '\n'.join(partes)
    with open('public/marca.svg', 'w', encoding='utf-8') as f:
        f.write(svg)
    print(f'\npublic/marca.svg · {len(svg) // 1024} KB')


if __name__ == '__main__':
    main()
