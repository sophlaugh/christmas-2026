import json,re
from pathlib import Path
s=Path("arcade/games.js").read_text()
art=json.loads(re.search(r"const ART=(.*);",s).group(1))
assert len(art)==14
assert len({a["src"] for a in art})==14
for a in art: assert Path(a["src"]).is_file(),a
for p in ["index.html","arcade/style.css","arcade/games.js"]: assert Path(p).is_file()
print("All fourteen artwork paths and arcade entry files verified.")
