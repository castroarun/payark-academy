"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { NOTES_APPEND_EVENT, hasText, noteToMarkdown, readNote, sanitizeNoteHtml, useLocalFlag, useNotes, type NoteRecord, type NotesAppendDetail } from "@/lib/notes";
import { VIDEO_EVENT } from "@/components/track/VideoPart";

// ─────────────────────────────────────────────────────────────
// A notes box under a lesson: write while you watch or read, or after.
// Rich text without a toolbar hunt: typing a Markdown-style start turns
// into formatting, like Notion or Google Docs:
//   "1. " numbered list (any number starts the count there)
//   "- " or "* " bullet list     "[] " checklist
//   "# " heading     "## " smaller heading     "> " quote
// Enter continues a list; Enter on an empty item ends it. Backspace at
// the start of an item or heading turns it back into plain text. Tab /
// Shift+Tab indent a list item. Ctrl/Cmd + B, I, U for bold, italic,
// underline. Saves itself in this browser (src/lib/notes.ts).
// ─────────────────────────────────────────────────────────────

type Meta = Pick<NoteRecord, "course" | "title" | "href">;

const BLOCK = /^(P|DIV|LI|H3|H4|BLOCKQUOTE)$/;

function blockOf(node: Node | null, root: HTMLElement): HTMLElement | null {
  let n: Node | null = node;
  while (n && n !== root) {
    if (n instanceof HTMLElement && BLOCK.test(n.tagName)) return n;
    n = n.parentNode;
  }
  return null;
}

function caretInfo(root: HTMLElement) {
  const sel = window.getSelection();
  if (!sel || !sel.rangeCount || !sel.isCollapsed || !root.contains(sel.anchorNode)) return null;
  const block = blockOf(sel.anchorNode, root);
  if (!block) return { sel, block: null, before: "" };
  const r = document.createRange();
  r.setStart(block, 0);
  r.setEnd(sel.anchorNode!, sel.anchorOffset);
  return { sel, block, before: r.toString(), range: r };
}

// Shows the placeholder (CSS) only while the editor has nothing in it.
const markEmpty = (el: HTMLElement) => { el.dataset.empty = String(!hasText(el.innerHTML) && !el.querySelector("li, hr")); };

const exec = (cmd: string, value?: string) => document.execCommand(cmd, false, value);

function placeCaret(el: Node, offset = 0) {
  const r = document.createRange();
  r.setStart(el, offset);
  r.collapse(true);
  const sel = window.getSelection();
  sel?.removeAllRanges();
  sel?.addRange(r);
}

function moveChildren(from: Node, to: HTMLElement) {
  while (from.firstChild) {
    const n = from.firstChild;
    if (n.nodeType === Node.TEXT_NODE && !n.textContent) n.remove();
    else to.appendChild(n);
  }
  // An empty block needs a <br> or the caret can't sit in it.
  if (!to.textContent && !to.querySelector("br, img")) to.appendChild(document.createElement("br"));
}

/** Turn the block at the caret into a list item of a new list (never merged into a neighbour). */
function toList(block: HTMLElement, tag: "OL" | "UL", opts: { check?: boolean; start?: string } = {}) {
  const list = document.createElement(tag);
  if (opts.check) list.className = "checklist";
  if (opts.start && opts.start !== "1") list.setAttribute("start", opts.start);
  const li = document.createElement("li");
  if (opts.check) li.setAttribute("data-checked", "false");
  moveChildren(block, li);
  list.appendChild(li);
  block.replaceWith(list);
  placeCaret(li, 0);
}

/** Change a block's type (p, h3, h4, blockquote), keeping its text. */
function retag(block: HTMLElement, tag: string) {
  const el = document.createElement(tag);
  moveChildren(block, el);
  block.replaceWith(el);
  placeCaret(el, 0);
  return el;
}

/** Take a list item out of its list as a paragraph, splitting the list around it. */
function liToParagraph(li: HTMLElement) {
  const list = li.parentElement!;
  const p = document.createElement("p");
  const nested = Array.from(li.children).filter((c) => c.tagName === "OL" || c.tagName === "UL");
  nested.forEach((n) => n.remove());
  moveChildren(li, p);
  const after = Array.from(list.children).slice(Array.from(list.children).indexOf(li) + 1);
  li.remove();
  let anchor: Element = list;
  list.after(p);
  anchor = p;
  if (after.length || nested.length) {
    const rest = list.cloneNode(false) as HTMLElement;
    rest.removeAttribute("start");
    nested.forEach((n) => rest.appendChild(n));
    after.forEach((n) => rest.appendChild(n));
    anchor.after(rest);
  }
  if (!list.children.length) list.remove();
  placeCaret(p, 0);
}

function toggleList(root: HTMLElement, tag: "OL" | "UL", check = false) {
  const block = caretInfo(root)?.block;
  if (!block) return;
  if (block.tagName === "LI") {
    const list = block.parentElement!;
    const same = list.tagName === tag && list.classList.contains("checklist") === check;
    if (same) return liToParagraph(block);
    // Switch the whole list's type.
    const next = document.createElement(tag);
    if (check) next.className = "checklist";
    while (list.firstChild) next.appendChild(list.firstChild);
    for (const li of Array.from(next.children)) {
      if (check && !li.hasAttribute("data-checked")) li.setAttribute("data-checked", "false");
      if (!check) li.removeAttribute("data-checked");
    }
    list.replaceWith(next);
    placeCaret(block, 0);
    return;
  }
  toList(block, tag, { check });
}

function toggleBlock(root: HTMLElement, tag: "h3" | "blockquote") {
  const block = caretInfo(root)?.block;
  if (!block || block.tagName === "LI") return;
  retag(block, block.tagName.toLowerCase() === tag ? "p" : tag);
}

const IDLE_MS = 3000;

export default function NotesPanel({ noteKey, meta, hint, videoSync = false, fill = false }: {
  noteKey: string;
  meta: Meta;
  hint?: string;
  /** Show "pause the video while I write" (lessons with a video) */
  videoSync?: boolean;
  /** Fill the height of a side column */
  fill?: boolean;
}) {
  const { store, saveNote } = useNotes();
  const savedAt = store.notes[noteKey]?.updatedAt;
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(true);
  const [status, setStatus] = useState<string>("");
  const [copied, setCopied] = useState(false);
  const [autoPause, setAutoPause] = useLocalFlag("payark-notes-autopause", true);
  const idle = useRef<ReturnType<typeof setTimeout> | null>(null);
  const writing = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const loadedKey = useRef<string | null>(null);
  // Latest title and link, without re-creating the save function each render.
  const metaRef = useRef(meta);
  useEffect(() => { metaRef.current = meta; });

  // Load the saved note once per lesson (the editor is uncontrolled after that).
  useEffect(() => {
    const el = ref.current;
    if (!el || loadedKey.current === noteKey) return;
    if (document.activeElement === el) return;
    const saved = readNote(noteKey);
    el.innerHTML = saved ? sanitizeNoteHtml(saved.html) : "";
    loadedKey.current = noteKey;
    markEmpty(el);
  }, [noteKey]);

  const flush = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    if (timer.current) { clearTimeout(timer.current); timer.current = null; }
    saveNote(noteKey, sanitizeNoteHtml(el.innerHTML), metaRef.current);
    setStatus(`Saved ${new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`);
  }, [noteKey, saveNote]);

  // Pause the video on the first keystroke, play it again after 3 s without typing.
  const onTyping = useCallback(() => {
    if (!videoSync || !autoPause) return;
    if (!writing.current) {
      writing.current = true;
      window.dispatchEvent(new CustomEvent(VIDEO_EVENT, { detail: "pause" }));
    }
    if (idle.current) clearTimeout(idle.current);
    idle.current = setTimeout(() => {
      writing.current = false;
      window.dispatchEvent(new CustomEvent(VIDEO_EVENT, { detail: "resume" }));
    }, IDLE_MS);
  }, [videoSync, autoPause]);

  useEffect(() => () => { if (idle.current) clearTimeout(idle.current); }, []);

  const onChange = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    onTyping();
    markEmpty(el);
    setStatus("Saving…");
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(flush, 600);
  }, [flush, onTyping]);

  // Text sent here from elsewhere (Ask Claude's "To My notes") goes into the open editor and is saved.
  useEffect(() => {
    const onAppend = (e: Event) => {
      const d = (e as CustomEvent<NotesAppendDetail>).detail;
      const el = ref.current;
      if (!d || d.key !== noteKey || !el) return;
      d.handled = true;
      el.insertAdjacentHTML("beforeend", sanitizeNoteHtml(d.html));
      markEmpty(el);
      setOpen(true);
      flush();
    };
    window.addEventListener(NOTES_APPEND_EVENT, onAppend);
    return () => window.removeEventListener(NOTES_APPEND_EVENT, onAppend);
  }, [noteKey, flush]);

  // Save on leaving the page or switching lessons.
  useEffect(() => {
    const save = () => { if (timer.current) flush(); };
    window.addEventListener("beforeunload", save);
    return () => { window.removeEventListener("beforeunload", save); save(); };
  }, [flush]);

  const focusEditor = () => {
    const el = ref.current;
    if (!el) return;
    exec("defaultParagraphSeparator", "p");
    if (!el.firstChild) {
      el.innerHTML = "<p><br></p>";
      const r = document.createRange();
      r.setStart(el.firstChild!, 0);
      r.collapse(true);
      const sel = window.getSelection();
      sel?.removeAllRanges();
      sel?.addRange(r);
    }
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const root = ref.current!;
    if (e.key === " ") {
      const c = caretInfo(root);
      if (!c) return;
      if (!c.block) { exec("formatBlock", "p"); return; }
      const block = c.block;
      const before = c.before;
      const inList = block.tagName === "LI";
      let action: null | (() => void) = null;
      const num = before.match(/^(\d{1,3})[.)]$/);
      if (num && !inList) action = () => toList(block, "OL", { start: num[1] });
      else if (/^[-*+•]$/.test(before) && !inList) action = () => toList(block, "UL");
      else if (/^\[[ xX]?\]$/.test(before) && !inList) action = () => toList(block, "UL", { check: true });
      else if (before === "#" && !inList) action = () => retag(block, "h3");
      else if (before === "##" && !inList) action = () => retag(block, "h4");
      else if (before === ">" && !inList) action = () => retag(block, "blockquote");
      if (!action) return;
      e.preventDefault();
      c.range!.deleteContents();
      action();
      onChange();
      return;
    }
    if (e.key === "Backspace") {
      const c = caretInfo(root);
      if (!c?.block || c.before !== "") return;
      const t = c.block.tagName;
      if (t === "LI") {
        e.preventDefault();
        liToParagraph(c.block);
        onChange();
      } else if (t === "H3" || t === "H4" || t === "BLOCKQUOTE") {
        e.preventDefault();
        retag(c.block, "p");
        onChange();
      }
      return;
    }
    if (e.key === "Tab") {
      const c = caretInfo(root);
      if (c?.block?.tagName === "LI") {
        e.preventDefault();
        exec(e.shiftKey ? "outdent" : "indent");
        onChange();
      }
      return;
    }
    if (e.key === "Enter" && !e.shiftKey) {
      const c = caretInfo(root);
      const t = c?.block?.tagName;
      // Headings and quotes end on Enter: the rest of the line goes to a new paragraph.
      if (c?.block && (t === "H3" || t === "H4" || t === "BLOCKQUOTE")) {
        e.preventDefault();
        const tail = document.createRange();
        tail.setStart(c.sel.anchorNode!, c.sel.anchorOffset);
        tail.setEnd(c.block, c.block.childNodes.length);
        const p = document.createElement("p");
        p.appendChild(tail.extractContents());
        if (!p.textContent) p.innerHTML = "<br>";
        if (!c.block.textContent) c.block.innerHTML = "<br>";
        c.block.after(p);
        placeCaret(p, 0);
        onChange();
        return;
      }
      // Enter on an empty list item ends the list.
      if (c?.block && t === "LI" && !c.block.textContent?.trim() && !c.block.querySelector("ol, ul")) {
        e.preventDefault();
        liToParagraph(c.block);
        onChange();
        return;
      }
      // A new checklist item starts unticked.
      setTimeout(() => {
        const n = caretInfo(root);
        if (n?.block?.tagName === "LI" && n.block.parentElement?.classList.contains("checklist")) n.block.setAttribute("data-checked", "false");
      }, 0);
    }
  };

  // Tick a checklist item by clicking its box.
  const onClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const li = (e.target as HTMLElement).closest("li");
    if (!li || !li.parentElement?.classList.contains("checklist")) return;
    const box = li.getBoundingClientRect();
    if (e.clientX - box.left > 26) return;
    e.preventDefault();
    li.setAttribute("data-checked", li.getAttribute("data-checked") === "true" ? "false" : "true");
    onChange();
  };

  // Paste as plain text, so formatting from other sites doesn't come along.
  const onPaste = (e: React.ClipboardEvent<HTMLDivElement>) => {
    e.preventDefault();
    exec("insertText", e.clipboardData.getData("text/plain"));
  };

  const tool = (label: string, title: string, run: (root: HTMLDivElement) => void) => (
    <button
      type="button"
      className="note-tool"
      title={title}
      aria-label={title}
      onMouseDown={(e) => e.preventDefault()}
      onClick={() => { const root = ref.current; if (!root) return; root.focus(); focusEditor(); run(root); onChange(); }}
    >
      {label}
    </button>
  );

  const copy = async () => {
    const md = noteToMarkdown(ref.current?.innerHTML ?? "");
    try {
      await navigator.clipboard.writeText(`## ${meta.title}\n\n${md}\n`);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard blocked: nothing to do.
    }
  };

  return (
    <section className={`card notes-panel${fill ? " fill" : ""}`} aria-label="My notes" data-note-key={noteKey} data-note-course={meta.course}>
      <div className="notes-head">
        <button type="button" className="notes-toggle" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          <span aria-hidden="true">{open ? "▾" : "▸"}</span> My notes
        </button>
        <span className="faint mono notes-status" aria-live="polite">
          {status || (savedAt ? `Saved ${new Date(savedAt).toLocaleString([], { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}` : "")}
        </span>
        <div className="row" style={{ gap: 6, marginLeft: "auto" }}>
          {open && <button type="button" className="btn small" onClick={copy}>{copied ? "Copied ✓" : "Copy"}</button>}
          <Link className="btn small" href="/notes">All notes</Link>
        </div>
      </div>
      <div hidden={!open} className="notes-body">
        {videoSync && (
          <label className="notes-autopause">
            <input type="checkbox" checked={autoPause} onChange={(e) => setAutoPause(e.target.checked)} />
            Pause the video while I write (plays again 3 s after I stop)
          </label>
        )}
        <div className="note-toolbar" role="toolbar" aria-label="Formatting">
          {tool("B", "Bold (Ctrl+B)", () => exec("bold"))}
          {tool("I", "Italic (Ctrl+I)", () => exec("italic"))}
          {tool("H", "Heading (type # then space)", (root) => toggleBlock(root, "h3"))}
          {tool("•", "Bullet list (type - then space)", (root) => toggleList(root, "UL"))}
          {tool("1.", "Numbered list (type 1. then space)", (root) => toggleList(root, "OL"))}
          {tool("☐", "Checklist (type [] then space)", (root) => toggleList(root, "UL", true))}
          {tool("❝", "Quote (type > then space)", (root) => toggleBlock(root, "blockquote"))}
        </div>
        <div className="note-wrap">
          <div
            ref={ref}
            className="note-editor"
            data-empty="true"
            contentEditable
            suppressContentEditableWarning
            role="textbox"
            aria-multiline="true"
            aria-label={`Notes for ${meta.title}`}
            spellCheck
            onFocus={focusEditor}
            onInput={onChange}
            onKeyDown={onKeyDown}
            onClick={onClick}
            onPaste={onPaste}
            onBlur={() => { if (timer.current) flush(); }}
          />
          <div className="note-placeholder" aria-hidden="true">
            {hint ?? "Write as you go, or after: what you learned, what you'll use, questions to look up."}
            <br />
            <span className="faint">Type <code>1.</code> for a numbered list, <code>-</code> for bullets, <code>[]</code> for a checklist, <code>#</code> for a heading, <code>&gt;</code> for a quote, then a space.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
