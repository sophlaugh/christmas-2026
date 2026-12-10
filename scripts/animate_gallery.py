from pathlib import Path
import subprocess, re, hashlib
root=Path(".")
readme=root/"README.md"
text=readme.read_text()
start=text.index("## Christmas in Motion")
end=text.index("## Christmas Memories",start)
movies=sorted(Path("assets/videos").glob("*.mp4"))
memories=sorted(root.glob("*.mov"))
out=Path("assets/animation")
out.mkdir(parents=True,exist_ok=True)
def animate(src, name):
    dest=out/(name+".gif")
    if not dest.exists():
        subprocess.run(["ffmpeg","-nostdin","-hide_banner","-loglevel","error","-y","-i",str(src),"-an","-vf","fps=10,scale=480:-2:flags=lanczos,split[a][b];[a]palettegen=max_colors=128[p];[b][p]paletteuse=dither=bayer:bayer_scale=3","-loop","0",str(dest)],check=True)
    assert dest.stat().st_size>0 and dest.stat().st_size<95*1024*1024
    assert dest.read_bytes()[:6] in (b"GIF87a",b"GIF89a")
    return dest.as_posix()
def panel(path,alt):
    return f'<p align="center"><img src="{path}" width="76%" alt="{alt}"></p>\n\n'
motion="## Christmas in Motion\n\n"
for i,src in enumerate(movies,1):
    motion+=panel(animate(src,src.stem),"R46 Christmas animation "+str(i))
tail=text[end:]
tail=re.sub(r'^- \[Open Christmas memory .*\n','',tail,flags=re.M)
insertion=""
for i,src in enumerate(memories,1):
    name="memory-"+hashlib.sha256(src.read_bytes()).hexdigest()[:12]
    insertion+=panel(animate(src,name),"Christmas memory "+str(i))
tail=tail.replace("**Happy Holidays!",insertion+"**Happy Holidays!",1)
assert len(movies)==7 and len(memories)==3
readme.write_text(text[:start]+motion+tail)
print("Generated ten looping previews; original movies preserved.")
