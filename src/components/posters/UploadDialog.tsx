"use client";

import { useEffect, useState } from "react";
import { api, newPosterId, savePoster, shrinkForUpload, smallForReading, uploadImage } from "@/lib/posters";
import { startRev, type Poster } from "@/data/posters";
import { TopicSelect } from "./bits";

// Upload one or more posters. Claude reads each image (title, the words on it, topic, tags) so search
// finds it by any word; he can correct everything before saving.

interface Item { file: File; preview: string; title: string; words: string; topic: string; tags: string; collection: string; revise: boolean; state: "reading" | "ready" | "saving" | "saved" | "error"; msg: string }

export default function UploadDialog({ onClose }: { onClose: () => void }) {
  const [items, setItems] = useState<Item[]>([]);
  const set = (i: number, p: Partial<Item>) => setItems((xs) => xs.map((x, k) => (k === i ? { ...x, ...p } : x)));

  useEffect(() => () => items.forEach((x) => URL.revokeObjectURL(x.preview)), []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose]);

  async function add(files: FileList | null) {
    const list = [...(files ?? [])].filter((f) => f.type.startsWith("image/")).slice(0, 12);
    const start = items.length;
    setItems((xs) => [...xs, ...list.map((file) => ({ file, preview: URL.createObjectURL(file), title: file.name.replace(/\.[a-z0-9]+$/i, ""), words: "", topic: "Other", tags: "", collection: "", revise: true, state: "reading" as const, msg: "Claude is reading the words…" }))]);
    for (let n = 0; n < list.length; n++) {
      try {
        const image = await smallForReading(list[n]);
        const r = await api("/api/posters/read", { method: "POST", body: JSON.stringify({ image }), headers: { "content-type": "application/json" } });
        const j = (await r.json()) as { title: string; words: string; topic: string; tags: string[] };
        set(start + n, { title: j.title || list[n].name, words: j.words, topic: j.topic, tags: j.tags.join(", "), state: "ready", msg: "" });
      } catch (e) {
        set(start + n, { state: "ready", msg: `Claude couldn't read it (${e instanceof Error ? e.message : "error"}). Fill in the title and words yourself.` });
      }
    }
  }

  async function save(i: number) {
    const x = items[i];
    set(i, { state: "saving", msg: "Uploading…" });
    try {
      const image = await uploadImage(await shrinkForUpload(x.file));
      const now = Date.now();
      const p: Poster = {
        id: newPosterId(), title: x.title.trim() || "Untitled poster", topic: x.topic,
        tags: x.tags.split(",").map((t) => t.trim().toLowerCase()).filter(Boolean),
        collection: x.collection.trim() || undefined, words: x.words.trim(), madeBy: "you",
        versions: [{ image, at: now }], created: now, rev: x.revise ? startRev(now) : null,
      };
      await savePoster(p);
      set(i, { state: "saved", msg: "Saved." });
    } catch (e) {
      set(i, { state: "error", msg: e instanceof Error ? e.message : "Couldn't save." });
    }
  }

  const ready = items.filter((x) => x.state === "ready" || x.state === "error");
  return (
    <div className="ps-dlg" role="dialog" aria-modal="true" aria-label="Upload posters" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <h2>Upload posters</h2>
          <button type="button" className="dj-ib sm" style={{ marginLeft: "auto" }} onClick={onClose} aria-label="Close">✕</button>
        </div>
        <label className="ps-empty" style={{ cursor: "pointer", padding: 24 }}>
          <b style={{ color: "var(--dj-text)" }}>Choose images</b>
          <span>PNG, JPG or WebP. Claude reads the words on each so you can search them later.</span>
          <input type="file" accept="image/*" multiple onChange={(e) => { void add(e.target.files); e.target.value = ""; }} style={{ display: "none" }} />
        </label>
        {items.map((x, i) => (
          <div className="ps-up" key={i}>
            <img src={x.preview} alt="" />
            <div className="f">
              <label htmlFor={`t${i}`}>Title</label><input id={`t${i}`} className="ps-field" value={x.title} onChange={(e) => set(i, { title: e.target.value })} disabled={x.state === "saved"} />
              <label>Topic</label><TopicSelect value={x.topic} onChange={(v) => set(i, { topic: v })} />
              <label htmlFor={`g${i}`}>Tags</label><input id={`g${i}`} className="ps-field" value={x.tags} onChange={(e) => set(i, { tags: e.target.value })} placeholder="comma, separated" />
              <label htmlFor={`c${i}`}>Collection</label><input id={`c${i}`} className="ps-field" value={x.collection} onChange={(e) => set(i, { collection: e.target.value })} placeholder="e.g. Lipids series (optional)" />
              <label htmlFor={`w${i}`}>Words</label><textarea id={`w${i}`} className="ps-field" rows={3} value={x.words} onChange={(e) => set(i, { words: e.target.value })} placeholder={x.state === "reading" ? "Reading…" : "Words on the poster"} />
              <span />
              <span style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
                <label style={{ display: "flex", gap: 6, alignItems: "center", color: "var(--dj-text)" }}><input type="checkbox" checked={x.revise} onChange={(e) => set(i, { revise: e.target.checked })} /> Add to revision</label>
                {x.state !== "saved" && <button type="button" className="dj-pill dark" disabled={x.state === "reading" || x.state === "saving"} onClick={() => save(i)}>Save</button>}
                <span className="ps-note" role="status">{x.msg}</span>
              </span>
            </div>
          </div>
        ))}
        {ready.length > 1 && <button type="button" className="dj-pill dark" style={{ alignSelf: "flex-end" }} onClick={async () => { for (let i = 0; i < items.length; i++) if (items[i].state === "ready" || items[i].state === "error") await save(i); }}>Save all {ready.length}</button>}
      </div>
    </div>
  );
}
