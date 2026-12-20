# PayArk store (runs on Arun's Contabo server)

Private file + document store for PayArk Academy. First use: the Posters library; later, progress and notes sync.

- Address: https://store.13-140-56-99.sslip.io (Caddy adds HTTPS; `sslip.io` maps the name to the server's IP, no domain needed)
- On the server: `/srv/payark-store` (code, `venv`, `.env` with the token, root-only), data in `/srv/payark-store/data`
  (`files/` + `store.db`), owned by the limited system user `payark`. Service: `systemctl status payark-store` (127.0.0.1:5077).
- Caddy block appended to `/etc/caddy/Caddyfile` (backup `Caddyfile.bak-2026-12-20`).
- Only the app talks to it: `Authorization: Bearer $PAYARK_STORE_TOKEN`. Copy of the token + URL on Arun's laptop:
  `C:\Users\arunc\Claude-Tools\contabo-key\payark-store-token.txt` (goes into Vercel env as `PAYARK_STORE_TOKEN`, `PAYARK_STORE_URL`).
- API: `POST /files` (png/jpg/webp/gif/mp3/ogg, ≤30 MB, id = sha256) · `POST /sign {ids, ttl}` → short-lived links for `<img>` ·
  `GET/DELETE /files/{id}` · `PUT/GET/DELETE /docs/{collection}/{id}` (JSON ≤2 MB) · `GET /docs/{collection}?since=ms` · `GET /health` (public).
- To update: copy these files to `/srv/payark-store`, then `systemctl restart payark-store`.
- Not done yet: nightly backup to Google Drive.
