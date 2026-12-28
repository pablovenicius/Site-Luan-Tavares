"""Monta os vídeos do site. Padrão: poucas cenas, só dos originais em 1080p, câmera levemente lenta e passagem suave.
Uso: python docs/video/montar.py [abertura-celular abertura-computador cartao-online cartao-presencial]
- 30 quadros/s tocados a 24: fica 20% mais lento, sem repetir nem inventar quadro.
- O fim se funde com o começo, então o loop não dá tranco.
- Sem zoom, sem clarão e sem nitidez forçada. Só um acerto leve de cor para as cenas combinarem."""
import subprocess, sys
from concurrent.futures import ThreadPoolExecutor
O, OUT, FUSAO = "docs/video/originais", "public/videos", 0.6
LUZ = "eq=contrast=1.05:saturation=1.04:brightness=-0.015"
FRIA = "colorbalance=rm=.07:gm=.01:bm=-.07:rh=.04:bh=-.05,eq=contrast=1.05:saturation=1.22:brightness=-0.02"  # cena da máquina: pele estava pálida
# saída: (fonte, largura, altura, crf, recorte vertical 0=topo, [(início, duração no original, cor)])
V = {
  "abertura-celular": ("hero-mobile", 1080, 1920, 25, 0, [(30.3, 3.6, FRIA), (15.5, 3.4, LUZ), (2.2, 2.6, LUZ), (42.25, 2.6, LUZ), (40.25, 1.7, LUZ)]),
  "abertura-computador": ("hero-desktop", 1920, 1080, 24, 0, [(45.3, 3.6, FRIA), (18.05, 1.8, LUZ), (2.2, 2.6, LUZ), (42.25, 2.6, LUZ), (40.25, 1.7, LUZ)]),
  "cartao-online": ("extensora", 576, 900, 25, .6, [(5.6, 5.2, LUZ)]),
  "cartao-presencial": ("hero-mobile", 720, 1120, 26, .55, [(15.5, 3.4, LUZ), (30.3, 3.4, FRIA)]),
}
def montar(nome):
    fonte, w, h, crf, yy, cenas = V[nome]
    cenas = cenas + [(cenas[0][0], FUSAO / 1.25 + .1, cenas[0][2])]  # reabre a 1ª cena para fechar o loop
    ent, fc = [], []
    for i, (a, d, cor) in enumerate(cenas):
        ent += ["-ss", str(a), "-t", str(d), "-i", f"{O}/{fonte}.mp4"]
        fc.append(f"[{i}:v]setpts=N/24/TB,fps=24,scale={w}:{h}:force_original_aspect_ratio=increase:flags=lanczos,crop={w}:{h}:(iw-ow)/2:(ih-oh)*{yy},{cor},setsar=1,format=yuv420p,settb=1/24[v{i}]")
    dur = [round(d * 30) / 24 for _, d, _ in cenas]
    ant, t = "v0", dur[0]
    for i in range(1, len(cenas)):
        ini = t - FUSAO
        fc.append(f"[{ant}][v{i}]xfade=transition=fade:duration={FUSAO}:offset={ini:.3f}[x{i}]")
        ant, t = f"x{i}", ini + dur[i]
    fim = ini + FUSAO  # aqui a imagem é a 1ª cena no instante FUSAO: é onde o vídeo começa
    fc.append(f"[{ant}]trim=start={FUSAO}:end={fim:.3f},setpts=PTS-STARTPTS[s]")
    s = f"{OUT}/{nome}.mp4"
    subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-threads", "4", *ent, "-filter_complex", ";".join(fc), "-map", "[s]", "-an", "-r", "24",
      "-c:v", "libx264", "-preset", "medium", "-crf", str(crf), "-profile:v", "high", "-pix_fmt", "yuv420p", "-g", "48", "-movflags", "+faststart", s], check=True)
    subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-i", s, "-frames:v", "1", "-update", "1", "-q:v", "5", s.replace(".mp4", ".jpg")], check=True)
if __name__ == "__main__":
    with ThreadPoolExecutor(1) as ex: list(ex.map(montar, sys.argv[1:] or V))
    # a capa da abertura vai em webp, mais leve (o site usa .webp nela e .jpg nos cartões)
    import os
    from PIL import Image
    for n in ("abertura-celular", "abertura-computador"):
        if os.path.exists(f"{OUT}/{n}.jpg"):
            Image.open(f"{OUT}/{n}.jpg").save(f"{OUT}/{n}.webp", quality=62, method=6); os.remove(f"{OUT}/{n}.jpg")
