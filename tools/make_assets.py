#!/usr/bin/env python3
"""Gera assets/print.png e assets/demo.gif (820x460): placa de trilha de
parque com poste de setas direcionais e bússola de latão, com os dados
reais da demo. O GIF gira a agulha da bússola e destaca as setas."""
import math
import os
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W, H = 820, 460
SERIF = "/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf"
SERIF_B = "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf"


def fonte(tam, bold=False):
    try:
        return ImageFont.truetype(SERIF_B if bold else SERIF, tam)
    except OSError:
        return ImageFont.load_default()


SETAS = [
    ("Trilha da Cachoeira", "3,2 km · leve · 12/15", True),
    ("Trilha do Mirante", "6,5 km · moderada · LOTADA", False),
    ("Trilha do Pico", "11,0 km · difícil · 5/8", True),
    ("Trilha do Rio Claro", "4,8 km · leve · 9/20", False),
]


def cena(t):
    """t em 0..1: agulha gira uma volta e as setas destacam em sequência."""
    img = Image.new("RGB", (W, H), (188, 211, 226))
    d = ImageDraw.Draw(img)
    d.rectangle([0, 340, W, H], fill=(95, 127, 70))
    for (x, y) in [(60, 356), (150, 386), (700, 366), (760, 398)]:
        d.polygon([(x, y - 52), (x - 22, y), (x + 22, y)], fill=(62, 90, 48))
    d.text((W // 2, 32), "ARA 586 — Ecoturismo", font=fonte(28, True),
           fill=(39, 64, 30), anchor="mm")
    d.text((W // 2, 58), "trilhas, natureza, guias e impacto mínimo · 100% local",
           font=fonte(14), fill=(62, 90, 48), anchor="mm")
    # poste
    d.rectangle([288, 84, 318, 440], fill=(110, 79, 42), outline=(79, 58, 28), width=2)
    # placa do topo
    d.rounded_rectangle([150, 78, 456, 120], 8, fill=(62, 90, 48),
                        outline=(44, 66, 34), width=3)
    d.text((303, 99), "SERRA VERDE · 69,1%", font=fonte(16, True),
           fill=(238, 243, 221), anchor="mm")
    # setas direcionais
    ativa = min(3, int(t * 4))
    y = 132
    for i, (nome, detalhe, direita) in enumerate(SETAS):
        cor = (138, 101, 54) if i != ativa else (62, 107, 47)
        if direita:
            pontos = [(120, y), (452, y), (492, y + 27), (452, y + 54), (120, y + 54)]
            tx, ancora = 142, "la"
        else:
            pontos = [(486, y), (154, y), (114, y + 27), (154, y + 54), (486, y + 54)]
            tx, ancora = 464, "ra"
        d.polygon(pontos, fill=cor, outline=(79, 58, 28), width=3)
        d.text((tx, y + 8), nome, font=fonte(17, True), fill=(247, 239, 218),
               anchor="la" if ancora == "la" else "ra")
        d.text((tx, y + 32), detalhe, font=fonte(13),
               fill=(255, 180, 162) if "LOTADA" in detalhe else (233, 220, 186),
               anchor="la" if ancora == "la" else "ra")
        y += 68
    # bússola de latão
    cx, cy, raio = 646, 226, 104
    d.ellipse([cx - raio - 16, cy - raio - 16, cx + raio + 16, cy + raio + 16],
              fill=(138, 109, 47), outline=(79, 61, 20), width=4)
    d.ellipse([cx - raio, cy - raio, cx + raio, cy + raio], fill=(253, 248, 234),
              outline=(176, 138, 53), width=6)
    for rotulo, (dx, dy), cor in [("N", (0, -82), (179, 64, 46)),
                                  ("S", (0, 82), (110, 86, 32)),
                                  ("L", (84, 0), (110, 86, 32)),
                                  ("O", (-84, 0), (110, 86, 32))]:
        d.text((cx + dx, cy + dy), rotulo, font=fonte(19, True), fill=cor, anchor="mm")
    angulo = math.radians(360 * t - 90)
    ponta = (cx + 74 * math.cos(angulo), cy + 74 * math.sin(angulo))
    base1 = (cx + 12 * math.cos(angulo + math.pi / 2),
             cy + 12 * math.sin(angulo + math.pi / 2))
    base2 = (cx + 12 * math.cos(angulo - math.pi / 2),
             cy + 12 * math.sin(angulo - math.pi / 2))
    d.polygon([ponta, base1, base2], fill=(179, 64, 46))
    tras = (cx - 74 * math.cos(angulo), cy - 74 * math.sin(angulo))
    d.polygon([tras, base1, base2], fill=(85, 88, 93))
    d.ellipse([cx - 9, cy - 9, cx + 9, cy + 9], fill=(176, 138, 53),
              outline=(110, 86, 32), width=2)
    d.text((646, 372), "bússola do guia", font=fonte(15, True),
           fill=(247, 239, 218), anchor="mm")
    d.text((W // 2, 442), "checklist de impacto mínimo 6/8 · deixe só pegadas · 127.0.0.1:5860",
           font=fonte(13), fill=(238, 243, 221), anchor="mm")
    return img


def main():
    os.makedirs(os.path.join(ROOT, "assets"), exist_ok=True)
    cena(1.0).save(os.path.join(ROOT, "assets", "print.png"))
    quadros = [cena(i / 11) for i in range(12)]
    quadros[0].save(os.path.join(ROOT, "assets", "demo.gif"), save_all=True,
                    append_images=quadros[1:], duration=140, loop=0)
    print("assets gerados: print.png, demo.gif (12 quadros)")


if __name__ == "__main__":
    main()
