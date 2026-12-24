"""Monta os vídeos do site com cortes rápidos (estilo clipe de academia).
Uso: python docs/video/montar.py <pasta dos clipes z1..z4> <pasta de trabalho> <hero-mobile original> <hero-desktop original> <saida>
Efeitos: aceleração, "soco" de zoom no início de cada corte, aproximação lenta, contraste, clarão lima e tela em três partes."""
import subprocess, sys, os
from concurrent.futures import ThreadPoolExecutor
Z, W, HM, HD, OUT = sys.argv[1:6]
os.makedirs(W, exist_ok=True)
src = {"hm": HM, "hd": HD, **{f"z{i}": f"{Z}/z{i}.mp4" for i in range(1, 5)}}
COR = "eq=contrast=1.14:brightness=-0.035:saturation=1.12,unsharp=5:5:0.5"
def ff(*a): subprocess.run(["ffmpeg", "-v", "error", "-y", "-threads", "2", *a], check=True)
ENC = ["-an", "-r", "30", "-pix_fmt", "yuv420p", "-c:v", "libx264"]
def base(w, h): return f"scale={w}:{h}:force_original_aspect_ratio=increase:flags=lanczos,crop={w}:{h},setsar=1"
def soco(w, h, forte=0.20):
    z = f"(1+0.035*t+{forte}*exp(-13*t))"
    return f"scale=w='2*trunc({w}*{z}/2)':h='2*trunc({h}*{z}/2)':eval=frame,crop={w}:{h}:(iw-ow)/2:(ih-oh)*0.08"  # ancora no alto: não corta cabeça
def corte(nome, s, ini, dur, vel, w, h, clarao):
    fc = f"setpts=(PTS-STARTPTS)/{vel},fps=30,{base(w,h)},{COR},{soco(w,h)}"
    if clarao: fc += ",drawbox=c=0xA8FF1F@0.55:t=fill:enable='lt(t,0.05)',drawbox=c=0xA8FF1F@0.22:t=fill:enable='between(t,0.05,0.1)'"
    ff("-ss", str(ini), "-t", str(dur*vel+0.2), "-i", src[s], "-vf", fc, "-t", str(dur), *ENC, "-preset", "fast", "-crf", "14", f"{W}/{nome}.mp4")
def trio(nome, partes, dur, w, h):
    lw = [w//3//2*2]*2; lw.append(w-sum(lw)); inp=[]; fc=[f"color=c=0xA8FF1F:s={w}x{h}:r=30:d={dur}[b0]"]; x=0
    for i,(s,ini,vel) in enumerate(partes):
        inp += ["-ss", str(ini), "-t", str(dur*vel+0.3), "-i", src[s]]
        fc.append(f"[{i}:v]setpts=(PTS-STARTPTS)/{vel},fps=30,{base(lw[i],h)},{COR}[p{i}]")
        at=round(i*0.07,2)
        # cada parte desce ou sobe para o lugar
        y=f"'{'-' if i%2==0 else ''}{h}*exp(-22*max(t-{at},0))'"
        fc.append(f"[b{i}][p{i}]overlay=x={x}:y={y}:eof_action=repeat[b{i+1}]"); x+=lw[i]
    ff(*inp, "-filter_complex", ";".join(fc), "-map", "[b3]", "-t", str(dur), *ENC, "-preset", "fast", "-crf", "14", f"{W}/{nome}.mp4")
def juntar(nomes, saida, crf, w):
    lista=f"{W}/{os.path.basename(saida)}.txt"
    open(lista,"w").write("".join(f"file '{n}.mp4'\n" for n in nomes))
    ff("-f","concat","-safe","0","-i",lista,*ENC,"-preset","slow","-crf",str(crf),"-g","60","-movflags","+faststart",saida)
    ff("-ss","0.6","-i",saida,"-frames:v","1","-q:v","4",saida.replace(".mp4",".jpg"))
# (fonte, início, duração, velocidade)
CEL=[("hm",3.0,1.2,1.3),("z4",1.0,.9,1.4),("hm",17.4,1.2,1.3),("hm",6.4,.9,1.2),("z2",5.0,1.0,1.4),("hm",30.2,1.2,1.2),("hm",37.0,.9,1.3),("z3",3.2,1.0,1.4),("hm",42.3,1.2,1.4),("hm",20.4,1.1,1.4),("z1",.6,1.0,1.4),("hm",45.4,1.2,1.2),("z4",8.4,.9,1.4)]
DESK=[("hd",3.0,1.2,1.3),("T",[("z4",1.0,1.4),("z2",5.0,1.4),("z3",3.2,1.4)],1.9),("hd",17.4,1.2,1.3),("hd",6.4,1.0,1.2),("hd",30.2,1.2,1.2),("T",[("hm",42.3,1.3),("z1",.6,1.4),("hm",3.0,1.3)],1.9),("hd",37.0,1.0,1.3),("hd",20.4,1.1,1.4),("hd",45.4,1.2,1.2),("T",[("z2",7.2,1.4),("hm",18.3,1.2),("z4",8.4,1.4)],1.9)]
SO=os.environ.get("SO")  # SO=computador refaz só a versão do computador
jobs=[]
with ThreadPoolExecutor(4) as ex:
    if SO!="computador":
      for i,(s,a,d,v) in enumerate(CEL): jobs.append(ex.submit(corte,f"c{i:02}",s,a,d,v,720,1280,i in(3,7,11)))
    for i,c in enumerate(DESK):
        if c[0]=="T": jobs.append(ex.submit(trio,f"d{i:02}",c[1],c[2],1600,900))
        else: jobs.append(ex.submit(corte,f"d{i:02}",*c,1600,900,i in(3,6)))
    # cartões: online (Luan mostrando o exercício) e presencial (Luan do lado do aluno)
    if SO!="computador":
     for i,(s,a,d,v) in enumerate([("z4",0.4,2.4,1.1),("z2",4.6,2.2,1.1),("z1",.4,2.2,1.1)]): jobs.append(ex.submit(corte,f"o{i}",s,a,d,v,540,840,False))
     for i,(s,a,d,v) in enumerate([("hm",16.6,2.4,1.1),("hm",30.2,2.2,1.1),("hm",42.0,2.4,1.1)]): jobs.append(ex.submit(corte,f"p{i}",s,a,d,v,540,840,False))
    for j in jobs: j.result()
with ThreadPoolExecutor(3) as ex:
    r=[ex.submit(juntar,[f"d{i:02}" for i in range(len(DESK))],f"{OUT}/abertura-computador.mp4",29,1600)]
    if SO!="computador":
        r+=[ex.submit(juntar,[f"c{i:02}" for i in range(len(CEL))],f"{OUT}/abertura-celular.mp4",27,720),
            ex.submit(juntar,["o0","o1","o2"],f"{OUT}/cartao-online.mp4",28,540),
            ex.submit(juntar,["p0","p1","p2"],f"{OUT}/cartao-presencial.mp4",28,540)]
    for j in r: j.result()
