"use client";

import { FormEvent, useEffect, useState } from "react";
import { Loader2, MessageSquare, RefreshCw, Trash2 } from "lucide-react";

interface AdminNote {
  id: string;
  message: string;
  name: string;
  color: string;
  emoji: string | null;
  reply: string | null;
  status: "pending" | "approved" | "rejected";
  reported: boolean;
  created_at: string;
}

export default function GuestbookAdmin() {
  const [notes, setNotes] = useState<AdminNote[]>([]);
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  async function loadNotes() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/guestbook", { cache: "no-store" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to load notes");
      const loadedNotes = data.notes as AdminNote[];
      setNotes(loadedNotes);
      setDrafts(
        Object.fromEntries(loadedNotes.map((note) => [note.id, note.reply || ""]))
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load notes");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadNotes();
  }, []);

  async function saveReply(e: FormEvent<HTMLFormElement>, note: AdminNote) {
    e.preventDefault();
    setSavingId(note.id);
    setError(null);
    setNotice(null);
    try {
      const reply = (drafts[note.id] || "").trim();
      const res = await fetch(`/api/guestbook/${note.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reply }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to save reply");

      setNotes((current) =>
        current.map((item) =>
          item.id === note.id ? { ...item, reply: data.note.reply } : item
        )
      );
      setDrafts((current) => ({ ...current, [note.id]: data.note.reply || "" }));
      setNotice(data.note.reply ? "Reply posted on the note." : "Reply removed.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save reply");
    } finally {
      setSavingId(null);
    }
  }

  async function deleteNote(note: AdminNote) {
    if (!window.confirm(`Permanently remove the note from ${note.name}?`)) return;

    setDeletingId(note.id);
    setError(null);
    setNotice(null);
    try {
      const res = await fetch(`/api/guestbook/${note.id}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to delete note");
      setNotes((current) => current.filter((item) => item.id !== note.id));
      setNotice("Note removed.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not delete note");
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <section className="space-y-5">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-[#111111]">Guestbook notes</h2>
          <p className="text-xs text-[#666666]">
            Reply to notes publicly or remove them from the board.
          </p>
        </div>
        <button
          type="button"
          onClick={loadNotes}
          disabled={loading}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCDCDC] bg-white px-3 py-2 text-xs font-medium text-[#555555] hover:bg-[#F4F4F4] disabled:opacity-50"
        >
          <RefreshCw size={13} className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </header>

      {error && (
        <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      )}
      {notice && (
        <p role="status" className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
          {notice}
        </p>
      )}

      {loading ? (
        <div className="flex items-center gap-2 py-10 text-sm text-[#666666]">
          <Loader2 size={16} className="animate-spin" />
          Loading notes…
        </div>
      ) : notes.length === 0 ? (
        <p className="rounded-xl border border-dashed border-[#DCDCDC] py-10 text-center text-sm text-[#777777]">
          No guestbook notes yet.
        </p>
      ) : (
        <div className="space-y-4">
          {notes.map((note) => {
            const draft = drafts[note.id] || "";
            const changed = draft.trim() !== (note.reply || "");
            return (
              <article
                key={note.id}
                className="rounded-xl border border-[#E5E5E5] bg-[#FAFAFA] p-4 sm:p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-[#222222]">
                      {note.emoji ? `${note.emoji} ` : ""}
                      {note.name || "Anonymous"}
                      <span className="ml-2 text-xs font-normal text-[#888888]">
                        {new Date(note.created_at).toLocaleString()}
                      </span>
                    </p>
                    <div className="mt-1 flex gap-2">
                      <span className="rounded-full bg-white px-2 py-0.5 text-[10px] uppercase tracking-wide text-[#666666]">
                        {note.status}
                      </span>
                      {note.reported && (
                        <span className="rounded-full bg-red-100 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-red-700">
                          Reported
                        </span>
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteNote(note)}
                    disabled={deletingId === note.id}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-white px-3 py-2 text-xs font-medium text-red-700 hover:bg-red-50 disabled:opacity-50"
                  >
                    {deletingId === note.id ? (
                      <Loader2 size={13} className="animate-spin" />
                    ) : (
                      <Trash2 size={13} />
                    )}
                    Remove note
                  </button>
                </div>

                <p className="mt-4 whitespace-pre-wrap break-words rounded-lg bg-white p-3 text-sm leading-relaxed text-[#333333]">
                  {note.message}
                </p>

                <form onSubmit={(e) => saveReply(e, note)} className="mt-4 space-y-2">
                  <label
                    htmlFor={`reply-${note.id}`}
                    className="flex items-center gap-1.5 text-xs font-semibold text-[#555555]"
                  >
                    <MessageSquare size={13} />
                    Reply shown on the note
                  </label>
                  <textarea
                    id={`reply-${note.id}`}
                    value={draft}
                    onChange={(e) =>
                      setDrafts((current) => ({
                        ...current,
                        [note.id]: e.target.value.slice(0, 280),
                      }))
                    }
                    maxLength={280}
                    rows={2}
                    placeholder="Write a reply…"
                    className="w-full resize-y rounded-lg border border-[#DCDCDC] bg-white px-3 py-2 text-sm text-[#222222] focus:outline-none focus:ring-2 focus:ring-[#111111]"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] text-[#888888]">
                      {draft.length}/280
                    </span>
                    <button
                      type="submit"
                      disabled={!changed || savingId === note.id}
                      className="rounded-lg bg-[#111111] px-3 py-2 text-xs font-medium text-white hover:bg-[#333333] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      {savingId === note.id
                        ? "Saving…"
                        : note.reply && !draft.trim()
                          ? "Remove reply"
                          : note.reply
                            ? "Update reply"
                            : "Post reply"}
                    </button>
                  </div>
                </form>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
