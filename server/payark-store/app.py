"""PayArk store: a small private file + document store for PayArk Academy (Arun's learning app).

Runs on Arun's Contabo server behind Caddy at https://store.13-140-56-99.sslip.io (127.0.0.1:5077).
Only the PayArk app (Vercel) talks to it, with the secret token in PAYARK_STORE_TOKEN.

- Files (poster images, music): content-addressed by sha256, kept in DATA/files/.
  POST /files (raw body, Content-Type) -> {id, size, type}. GET /files/{id} with the token, or with a
  short-lived signed link from POST /sign (so the browser can show images without the token).
- Documents (poster records, later progress and notes): JSON in SQLite, by collection and id.
  PUT/GET/DELETE /docs/{collection}/{id}; GET /docs/{collection}?since=<ms> lists changed ones.
Nothing here is public except /health. Set up 20 Dec 2026 by Claude.
"""
import hashlib, hmac, json, os, re, sqlite3, time
from fastapi import FastAPI, HTTPException, Request, Response
from fastapi.responses import FileResponse, JSONResponse

DATA = os.environ.get("PAYARK_STORE_DATA", "/srv/payark-store/data")
TOKEN = os.environ.get("PAYARK_STORE_TOKEN", "")
SIGN_KEY = hashlib.sha256(("sign:" + TOKEN).encode()).digest()
MAX_BYTES = 30 * 1024 * 1024
TYPES = {"image/png": "png", "image/jpeg": "jpg", "image/webp": "webp", "image/gif": "gif", "audio/mpeg": "mp3", "audio/ogg": "ogg"}
NAME = re.compile(r"^[A-Za-z0-9_.:-]{1,120}$")
FILE_ID = re.compile(r"^[a-f0-9]{64}\.(png|jpg|webp|gif|mp3|ogg)$")

os.makedirs(os.path.join(DATA, "files"), exist_ok=True)
app = FastAPI(docs_url=None, redoc_url=None, openapi_url=None)


def db():
    con = sqlite3.connect(os.path.join(DATA, "store.db"))
    con.execute("PRAGMA journal_mode=WAL")
    con.execute("CREATE TABLE IF NOT EXISTS docs (col TEXT, id TEXT, body TEXT, updated INTEGER, deleted INTEGER DEFAULT 0, PRIMARY KEY (col, id))")
    return con


def auth(req: Request):
    if not TOKEN or len(TOKEN) < 32:
        raise HTTPException(503, "Store token not set")
    got = req.headers.get("authorization", "")
    if not hmac.compare_digest(got.encode(), f"Bearer {TOKEN}".encode()):
        raise HTTPException(401, "Not allowed")


def sig(fid: str, exp: int) -> str:
    return hmac.new(SIGN_KEY, f"{fid}|{exp}".encode(), hashlib.sha256).hexdigest()[:32]


@app.get("/health")
def health():
    return {"ok": True}


@app.post("/files")
async def put_file(req: Request):
    auth(req)
    ctype = (req.headers.get("content-type") or "").split(";")[0].strip().lower()
    if ctype not in TYPES:
        raise HTTPException(415, f"Type not allowed: {ctype}")
    body = await req.body()
    if not body or len(body) > MAX_BYTES:
        raise HTTPException(413, "Empty or too large (max 30 MB)")
    fid = f"{hashlib.sha256(body).hexdigest()}.{TYPES[ctype]}"
    path = os.path.join(DATA, "files", fid)
    if not os.path.exists(path):
        tmp = path + ".part"
        with open(tmp, "wb") as f:
            f.write(body)
        os.replace(tmp, path)
    return {"id": fid, "size": len(body), "type": ctype}


@app.post("/sign")
async def sign(req: Request):
    auth(req)
    b = await req.json()
    ttl = max(60, min(int(b.get("ttl", 3600)), 7 * 86400))
    exp = int(time.time()) + ttl
    out = {}
    for fid in b.get("ids", [])[:500]:
        if FILE_ID.match(fid):
            out[fid] = f"/files/{fid}?exp={exp}&sig={sig(fid, exp)}"
    return {"urls": out, "exp": exp}


@app.get("/files/{fid}")
def get_file(fid: str, req: Request, exp: int = 0, sig_: str = ""):
    if not FILE_ID.match(fid):
        raise HTTPException(404, "Not found")
    s = req.query_params.get("sig", "")
    if s:
        if exp < time.time() or not hmac.compare_digest(s, sig(fid, exp)):
            raise HTTPException(403, "Link expired")
    else:
        auth(req)
    path = os.path.join(DATA, "files", fid)
    if not os.path.exists(path):
        raise HTTPException(404, "Not found")
    ext = fid.rsplit(".", 1)[1]
    media = {v: k for k, v in TYPES.items()}[ext]
    return FileResponse(path, media_type=media, headers={"Cache-Control": "private, max-age=86400, immutable", "X-Content-Type-Options": "nosniff"})


@app.delete("/files/{fid}")
def del_file(fid: str, req: Request):
    auth(req)
    if not FILE_ID.match(fid):
        raise HTTPException(404, "Not found")
    path = os.path.join(DATA, "files", fid)
    if os.path.exists(path):
        os.remove(path)
    return {"ok": True}


@app.put("/docs/{col}/{did}")
async def put_doc(col: str, did: str, req: Request):
    auth(req)
    if not NAME.match(col) or not NAME.match(did):
        raise HTTPException(400, "Bad name")
    raw = await req.body()
    if len(raw) > 2 * 1024 * 1024:
        raise HTTPException(413, "Document too large (max 2 MB)")
    json.loads(raw or b"null")
    now = int(time.time() * 1000)
    with db() as con:
        con.execute("INSERT INTO docs (col,id,body,updated,deleted) VALUES (?,?,?,?,0) ON CONFLICT(col,id) DO UPDATE SET body=excluded.body, updated=excluded.updated, deleted=0", (col, did, raw.decode(), now))
    return {"ok": True, "updated": now}


@app.get("/docs/{col}/{did}")
def get_doc(col: str, did: str, req: Request):
    auth(req)
    with db() as con:
        r = con.execute("SELECT body, updated FROM docs WHERE col=? AND id=? AND deleted=0", (col, did)).fetchone()
    if not r:
        raise HTTPException(404, "Not found")
    return JSONResponse({"id": did, "updated": r[1], "body": json.loads(r[0])})


@app.get("/docs/{col}")
def list_docs(col: str, req: Request, since: int = 0, limit: int = 500):
    auth(req)
    with db() as con:
        rows = con.execute("SELECT id, body, updated, deleted FROM docs WHERE col=? AND updated>? ORDER BY updated LIMIT ?", (col, since, max(1, min(limit, 2000)))).fetchall()
    return {"docs": [{"id": r[0], "updated": r[2], "deleted": bool(r[3]), "body": None if r[3] else json.loads(r[1])} for r in rows]}


@app.delete("/docs/{col}/{did}")
def del_doc(col: str, did: str, req: Request):
    auth(req)
    now = int(time.time() * 1000)
    with db() as con:
        con.execute("UPDATE docs SET deleted=1, body='null', updated=? WHERE col=? AND id=?", (now, col, did))
    return {"ok": True, "updated": now}
