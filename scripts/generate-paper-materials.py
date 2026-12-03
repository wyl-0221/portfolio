"""Build replaceable, deterministic paper assets. Requires Pillow and NumPy."""
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter


ROOT = Path(__file__).resolve().parents[1] / 'public' / 'textures' / 'paper'
EDGE = ROOT / 'edges'
SURFACE = ROOT / 'surfaces'
LIGHT = ROOT / 'relief'
for directory in (EDGE, SURFACE, LIGHT):
    directory.mkdir(parents=True, exist_ok=True)

# Width, height, and edge amplitude in pixels for each side of the mask canvas.
VARIANTS = {
    'print-trim': (880, 620, (0.7, 0.8, 1.05, 0.8), 13, False),
    'torn-slip': (720, 220, (2.2, 4.0, 12.5, 5.5), 61, False),
    'vellum-deckle': (620, 650, (6.0, 5.0, 12.0, 8.0), 103, False),
    'study-curl': (560, 880, (1.3, 2.1, 2.4, 1.7), 233, True),
    'folded-label': (700, 250, (6.4, 4.8, 6.5, 6.0), 375, False),
    'draft-tear': (680, 670, (5.7, 13.0, 16.2, 11.5), 812, False),
}


def smooth_noise(rng, positions, frequency):
    values = rng.uniform(-1, 1, frequency + 1)
    sample = positions * frequency
    i = np.minimum(sample.astype(int), frequency - 1)
    mix = sample - i
    mix = mix * mix * (3 - 2 * mix)
    return values[i] * (1 - mix) + values[i + 1] * mix


def outline(t, amplitude, rng):
    slow = smooth_noise(rng, t, 8)
    medium = smooth_noise(rng, t, 33)
    fine = smooth_noise(rng, t, 110)
    grit = smooth_noise(rng, t, 380)
    tear = 0.7 * slow + 0.40 * medium + 0.23 * fine + 0.12 * grit
    taper = np.clip(np.minimum(t, 1 - t) * 26, 0, 1)
    return (1.2 + amplitude * 0.68) + amplitude * tear * taper


def paper_outline(w, h, amplitudes, seed, curl):
    rng = np.random.default_rng(seed)
    points, fibers = [], []
    for side, amplitude in enumerate(amplitudes):
        length = w if side % 2 == 0 else h
        t = np.linspace(0, 1, int(length * 2))
        d = outline(t, amplitude, rng)
        if curl and side == 1:
            d += w * 0.056 * np.maximum(0, (t - 0.76) / 0.24) ** 1.8
        if curl and side == 2:
            d += h * 0.046 * np.maximum(0, (0.27 - t) / 0.27) ** 2.1
        start_inset = 0.7 + amplitudes[(side - 1) % 4] * 0.70
        end_inset = 0.7 + amplitudes[(side + 1) % 4] * 0.70
        if curl and side == 1:
            end_inset += h * 0.046
        if curl and side == 2:
            start_inset += w * 0.056
        along = start_inset + t * (length - start_inset - end_inset)
        if side == 0:
            coordinates, normal, tangent = np.column_stack((along, d)), (0, -1), (1, 0)
        elif side == 1:
            coordinates, normal, tangent = np.column_stack((w - d, along)), (1, 0), (0, 1)
        elif side == 2:
            coordinates, normal, tangent = np.column_stack((w - along, h - d)), (0, 1), (-1, 0)
        else:
            coordinates, normal, tangent = np.column_stack((d, h - along)), (-1, 0), (0, -1)
        points.extend(coordinates)
        if amplitude < 3:
            continue

        normal, tangent = np.array(normal), np.array(tangent)
        for index in rng.integers(30, len(t) - 30, size=round(length * amplitude * 0.07)):
            edge = coordinates[index]
            reach = rng.uniform(0.6, min(7.5, amplitude * 0.51))
            shift = rng.normal(0, 1.85)
            fibers.append((
                edge - normal * 0.8,
                edge + normal * reach * 0.48 + tangent * shift * 0.28,
                edge + normal * reach + tangent * shift,
                int(rng.integers(51, 202)),
                int(rng.choice((1, 1, 1, 2))),
            ))
    return points, fibers


def rgba(color, alpha):
    result = Image.new('RGBA', alpha.size, (*color, 0))
    result.putalpha(alpha)
    return result


def shadow_alpha(mask, curl):
    w, h = mask.size
    px, py = round(w * 0.09), round(h * 0.09)
    size = (w + 2 * px, h + 2 * py)

    def exposure(dx, dy, blur):
        layer = Image.new('L', size)
        layer.paste(mask, (px + dx, py + dy))
        return np.asarray(layer.filter(ImageFilter.GaussianBlur(blur)), dtype=np.float32)

    contact = exposure(1, max(1, round(h * 0.005)), max(1, w * 0.0036)) * 0.23
    ambient = exposure(round(w * 0.007), round(h * 0.025), w * 0.0135) * 0.19
    alpha = contact + ambient
    if curl:
        y, x = np.mgrid[:size[1], :size[0]]
        corner = np.exp(-(((x - px) / w - 0.91) / 0.13) ** 2 - (((y - py) / h - 0.94) / 0.11) ** 2)
        alpha = alpha * (1 - corner * 0.75)
        alpha += exposure(round(w * 0.038), round(h * 0.054), w * 0.027) * corner * 0.40
    return Image.fromarray(np.uint8(np.clip(alpha, 0, 255)))


def render_edge(name, variant):
    w, h, amplitudes, seed, curl = variant
    points, fibers = paper_outline(w, h, amplitudes, seed, curl)
    mask = Image.new('L', (w * 2, h * 2))
    pen = ImageDraw.Draw(mask)

    def pixel(point):
        return tuple(np.rint(np.asarray(point) * 2).astype(int))

    pen.polygon([pixel(point) for point in points], fill=255)
    fiber_layer = Image.new('L', mask.size)
    pen_fibers = ImageDraw.Draw(fiber_layer)
    for start, middle, end, alpha, width in fibers:
        pen_fibers.line([pixel(start), pixel(middle), pixel(end)], fill=alpha, width=width)
    mask = Image.fromarray(np.maximum(np.asarray(mask), np.asarray(fiber_layer)))
    mask = mask.resize((w, h), Image.Resampling.LANCZOS)
    rgba((18, 18, 18), mask).save(EDGE / (name + '.png'), optimize=True)
    rgba((55, 43, 26), shadow_alpha(mask, curl)).save(EDGE / (name + '-shadow.webp'), 'WEBP', quality=79, method=6)
    return mask


def cloud(rng, size, density):
    values = rng.normal(128, 20, (density, density))
    return np.asarray(Image.fromarray(np.uint8(np.clip(values, 0, 255))).resize(size, Image.Resampling.BICUBIC), dtype=np.float32)


def render_surface(name, size, seed, grain, haze, fibers):
    w, h = size
    rng = np.random.default_rng(seed)
    field = 228 + rng.normal(0, grain, (h, w)) + (cloud(rng, size, 12) - 128) * haze
    layer = Image.new('L', size, 128)
    draw = ImageDraw.Draw(layer)
    for _ in range(fibers):
        x, y = int(rng.integers(w)), int(rng.integers(h))
        angle = rng.normal(-0.2, 0.95)
        reach = rng.uniform(1.2, 8.4)
        draw.line((x, y, x + reach * np.cos(angle), y + reach * np.sin(angle)),
                  fill=int(rng.integers(87, 171)), width=1)
    field += (np.asarray(layer.filter(ImageFilter.GaussianBlur(0.35)), dtype=np.float32) - 128) * 0.48
    Image.fromarray(np.uint8(np.clip(field, 0, 255))).save(SURFACE / (name + '.webp'), 'WEBP', quality=83, method=6)


def crease_field(x, y, path, scope, strength, width, angle, tone):
    # A compressed dark side and a broader light shoulder, modulated along the fold.
    along = x * np.cos(angle) + y * np.sin(angle)
    across = -x * np.sin(angle) + y * np.cos(angle)
    center = path(along)
    t = (along - scope[0]) / (scope[1] - scope[0])
    taper = np.sin(np.pi * np.clip(t, 0, 1)) ** 0.64
    local_width = width * (0.62 + 0.38 * taper + 0.18 * np.sin(along * 29 + tone))
    distance = (across - center) / local_width
    dark = np.exp(-((distance - 0.7) / 0.86) ** 2) * 0.88
    light = np.exp(-((distance + 0.62) / 1.14) ** 2)
    modulation = 0.72 + 0.21 * np.sin(along * 48 + tone) + 0.07 * np.sin(along * 113)
    return strength * taper * modulation * (light - dark)


def render_relief(name, size, seed, folds, curl=False):
    w, h = size
    x, y = np.meshgrid(np.linspace(0, 1, w), np.linspace(0, 1, h))
    rng = np.random.default_rng(seed)
    value = (cloud(rng, size, 22) - 128) / 785
    for offset, tilt, bend, scope, strength, width, angle, tone in folds:
        value += crease_field(x, y, lambda t: offset + tilt * t +
                              bend * np.sin(t * 7.2 + tone) + 0.011 * np.sin(t * 19 + tone),
                              scope, strength, width, angle, tone)
    if curl:
        lift = np.maximum(0, (x + y - 1.58) / 0.42)
        corner = np.exp(-(((x - 0.96) / 0.30) ** 2 + ((y - 1.0) / 0.22) ** 2))
        bend = (x * 0.57 + y) - (1.34 + 0.029 * np.sin((y - x) * 18))
        value += 0.78 * lift * corner
        value -= np.exp(-((bend + 0.043) / 0.052) ** 2) * corner * 0.35

    for suffix, field, color in [
        ('dark', -value, (112, 93, 65)),
        ('light', value, (255, 253, 239)),
    ]:
        alpha = Image.fromarray(np.uint8(np.clip(field * 255, 0, 180)))
        rgba(color, alpha).save(LIGHT / (name + '-' + suffix + '.webp'), 'WEBP', quality=86, method=6)


for name, parameters in VARIANTS.items():
    render_edge(name, parameters)

render_surface('print-grain', (640, 480), 8, 4.0, 0.28, 1050)
render_surface('torn-stock', (680, 330), 89, 6.2, 0.47, 3200)
render_surface('vellum-grain', (560, 640), 233, 2.7, 0.93, 790)
render_surface('folded-stock', (608, 760), 101, 5.3, 0.55, 2940)

render_relief('vellum', (620, 650), 13, [
    (0.42, 0.13, 0.042, (-0.08, 1.13), 0.58, 0.022, -0.22, 0.7),
    (0.20, -0.09, 0.033, (0.14, 1.07), 0.44, 0.016, 0.49, 1.5),
    (0.81, -0.20, 0.025, (0.19, 0.88), 0.29, 0.014, -0.12, 2.4),
])
render_relief('label', (700, 250), 188, [
    (0.12, 0.22, 0.053, (-0.06, 0.99), 0.49, 0.038, -0.62, 0.7),
    (0.33, -0.08, 0.036, (0.13, 0.95), 0.39, 0.031, 0.49, 1.2),
    (0.66, -0.32, 0.04, (0.24, 1.06), 0.25, 0.025, -0.16, 2.7),
])
render_relief('draft', (680, 670), 66, [
    (0.38, 0.10, 0.033, (-0.08, 1.19), 0.56, 0.026, -0.28, 0.8),
    (0.62, -0.23, 0.039, (0.16, 0.92), 0.35, 0.018, 0.42, 1.9),
])
render_relief('curl', (560, 880), 19, [], curl=True)
