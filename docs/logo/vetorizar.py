"""Redesenha a logo em vetor (SVG). Símbolo: vértices medidos à mão. Composição igual à da arte do Luan no Instagram. Letras: contorno do original em alta, suavizado.
Uso: python docs/logo/vetorizar.py  (gera public/images/logo-luan-tavares-{claro,escuro}.svg)"""
import cv2, numpy as np
from PIL import Image
X0, Y0, W, H = 60, 60, 4191, 2067
_i = np.array(Image.open("public/images/logo-luan-tavares-hd.webp")).astype(np.float32)
a = (_i[:, :, :3].max(2) * _i[:, :, 3] / 255).astype(np.uint8)  # brilho sobre fundo escuro: borda mais limpa que a transparência
E = 2  # amplia para o contorno cair entre os pixels
def traca(y1, y2, x1, x2, sigma, eps):
    m = np.zeros_like(a); m[y1:y2, x1:x2] = a[y1:y2, x1:x2]
    m = cv2.resize(m, None, fx=E, fy=E, interpolation=cv2.INTER_CUBIC)
    m = cv2.GaussianBlur(m, (0, 0), sigma * E)
    cs, _ = cv2.findContours((m > 118).astype(np.uint8), cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE)
    d = ""
    for c in cs:
        if cv2.contourArea(c) < 900 * E * E: continue
        p = cv2.approxPolyDP(c, eps * E, True)[:, 0] / E
        d += "M" + "L".join(f"{x - X0:.0f} {y - Y0:.0f}" for x, y in p) + "Z"
    return d
nome = traca(1480, 1935, 0, 4311, 3.4, 0.55)
# "PERSONAL TRAINER": traço geométrico, nas posições medidas no original
G = 22; h = G / 2; T0, B0 = 1942, 2059; M0 = (T0 + B0) / 2
def letra(ch, x1, x2):
    l, r, t, b, m = x1 + h, x2 - h, T0 + h, B0 - h, M0 + 3
    R = (m - t) / 2
    bojo = f"M{l} {t}H{r - R:.0f}A{R:.0f} {R:.0f} 0 0 1 {r - R:.0f} {m:.0f}H{l}"
    c = (x1 + x2) / 2
    return {
      "P": f"M{l} {B0}V{T0}" + bojo, "R": f"M{l} {B0}V{T0}" + bojo + f"M{l + 20:.0f} {m:.0f}L{r - 2:.0f} {B0}",
      "E": f"M{x2} {t}H{l}V{b}H{x2}M{l} {M0:.0f}H{x2 - 4}", "L": f"M{l} {T0}V{b}H{x2}",
      "T": f"M{x1} {t}H{x2}M{c:.0f} {t}V{B0}", "I": f"M{c:.0f} {T0}V{B0}",
      "O": f"M{c:.0f} {t - 2}a{(r - l) / 2:.0f} {(b - t) / 2 + 2:.0f} 0 1 0 1 0z",
      "N": f"M{l} {B0}V{T0 + 12}L{r} {B0 - 12}V{T0}", "A": f"M{l} {B0}L{c:.0f} {T0 + 14}L{r} {B0}M{l + 16:.0f} {b - 21}H{r - 16:.0f}",
      "S": f"M{r - 1:.0f} {t + 14}C{r - 8:.0f} {t - 6} {l + 2:.0f} {t - 8} {l + 2:.0f} {t + 22}C{l + 2:.0f} {M0 + 2:.0f} {r + 2:.0f} {M0 - 4:.0f} {r:.0f} {b - 22}C{r - 2:.0f} {b + 8} {l + 4:.0f} {b + 8} {l - 1:.0f} {b - 20}",
    }[ch]
pos = [("P",38,95),("E",128,178),("R",217,272),("S",300,357),("O",387,482),("N",516,590),("A",622,709),("L",741,785),("T",858,911),("R",942,998),("A",1027,1113),("I",1145,1162),("N",1200,1273),("E",1313,1364),("R",1398,1455)]
def junta(quais): return "".join(letra(c, round(1200 + a1 * 1.2667 - X0), round(1200 + b1 * 1.2667 - X0)) for c, a1, b1 in pos if c in quais)
sub, bico = junta("PERSOLTI"), junta("NA")  # N e A com a ponta aparada
def pol(*pts): return "M" + "L".join(f"{x + 1400 - X0} {y + 30 - Y0}" for x, y in pts) + "Z"
V = pol((30, 37), (266, 37), (769, 812), (983, 500), (1090, 667), (762, 1168))
Vdentro = pol((30, 37), (266, 37), (769, 812), (983, 500), (990, 662), (838, 888), (795, 903), (708, 898), (208, 118))
Vdir = pol((983, 500), (1090, 667), (762, 1168), (767, 1005), (838, 888), (990, 662))
T = pol((516, 37), (1500, 37), (1388, 222), (1118, 222), (1246, 430), (1143, 596), (906, 222), (630, 222))
Tcima = pol((516, 37), (1500, 37), (1362, 122), (1080, 122), (1013, 228), (950, 122), (665, 122))
temas = {  # base, face de cima, face direita, verde base (de, até), verde face (de, até), letras (de, até), verde do texto
  # verdes medidos na arte do Luan (Instagram): claro #84F23A, médio #6CE117, escuro #53C208
  "claro": ("#45474C", "#63666C", "#303237", "#3DAE05", "#5FD312", "#5FD312", "#7BEA2C", "#54565B", "#3C3E43", "#4DBD0A"),
  "escuro": ("#C9CBCE", "#F6F6F5", "#A9ACB0", "#46BC06", "#6CE117", "#6CE117", "#8BF542", "#FFFFFF", "#D3D5D7", "#6CE117"),
}
for nome_tema, (b, c, d, v1, v2, v3, v4, l1, l2, vt) in temas.items():
    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}"><defs><linearGradient id="l" x1="0" y1="0" x2="0" y2="1"><stop stop-color="{l1}"/><stop offset="1" stop-color="{l2}"/></linearGradient><linearGradient id="t" x1="0" y1="0" x2=".7" y2="1"><stop stop-color="{v1}"/><stop offset="1" stop-color="{v2}"/></linearGradient><linearGradient id="f" x1="0" y1="0" x2="1" y2="0"><stop stop-color="{v3}"/><stop offset="1" stop-color="{v4}"/></linearGradient></defs><g transform="translate(-344 -8) scale(1.15)"><path fill="{b}" d="{V}"/><path fill="{c}" d="{Vdentro}"/><path fill="{d}" d="{Vdir}"/><path fill="url(#t)" d="{T}"/><path fill="url(#f)" d="{Tcima}"/></g><g transform="translate(0 -70)"><path fill="url(#l)" fill-rule="evenodd" d="{nome}"/></g><g transform="translate(-1042 -1027) scale(1.5)"><path fill="none" stroke="{vt}" stroke-width="{G}" d="{sub}"/><path fill="none" stroke="{vt}" stroke-width="{G}" stroke-linejoin="bevel" d="{bico}"/></g><path fill="{vt}" d="M8 1960h560v26H8zM3610 1960h573v26h-573z"/></svg>'''
    open(f"public/images/logo-luan-tavares-{nome_tema}.svg", "w").write(svg); print(nome_tema, len(svg))
