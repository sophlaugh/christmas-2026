import hashlib, html, json, re, zipfile, stat
from pathlib import Path, PurePosixPath
from urllib.parse import quote

root=Path.cwd()
archives=sorted(root.glob("R46-*.zip"))
assert archives, "No source packages"
images={".jpg",".jpeg",".png",".gif",".webp",".avif"}
videos={".mp4",".webm",".mov",".m4v"}
seen={}
records=[]
duplicates=[]
notes=[]
total=0
for archive in archives:
    with zipfile.ZipFile(archive) as z:
        for member in z.infolist():
            p=PurePosixPath(member.filename)
            if member.is_dir() or "__MACOSX" in p.parts or p.name.startswith("."): continue
            if p.is_absolute() or ".." in p.parts or "\\" in member.filename or stat.S_ISLNK(member.external_attr >> 16): raise ValueError(member.filename)
            if member.file_size>95*1024*1024: raise ValueError("Oversize: "+member.filename)
            total+=member.file_size
            if total>500*1024*1024: raise ValueError("Extraction budget exceeded")
            ext=p.suffix.lower()
            if ext not in images|videos|{".md",".txt",".csv",".json"}: continue
            data=z.read(member)
            digest=hashlib.sha256(data).hexdigest()
            if ext in images|videos:
                if digest in seen:
                    duplicates.append({"archive":archive.name,"member":member.filename,"same_as":seen[digest]})
                    continue
                kind="artwork" if ext in images else "videos"
                stem=re.sub(r"[^a-zA-Z0-9_-]+","-",p.stem).strip("-") or "media"
                dest=Path("assets")/kind/(stem+"-"+digest[:12]+ext)
                seen[digest]=dest.as_posix()
                records.append({"archive":archive.name,"member":member.filename,"path":dest.as_posix(),"sha256":digest,"bytes":len(data),"kind":kind})
            else:
                dest=Path("source-notes")/archive.stem/p.name
                if dest.exists() and dest.read_bytes()!=data: dest=dest.with_name(p.stem+"-"+digest[:12]+ext)
                notes.append(dest.as_posix())
            dest.parent.mkdir(parents=True,exist_ok=True)
            dest.write_bytes(data)
assert records, "No supported media found"
for item in records:
    assert hashlib.sha256(Path(item["path"]).read_bytes()).hexdigest()==item["sha256"]
Path("gallery-inventory.json").write_text(json.dumps({"archives":[p.name for p in archives],"media":records,"duplicates":duplicates,"source_notes":notes},indent=2)+"\n")
print(json.dumps({"artwork":sum(x["kind"]=="artwork" for x in records),"videos":sum(x["kind"]=="videos" for x in records),"duplicates":len(duplicates),"notes":notes},indent=2))
