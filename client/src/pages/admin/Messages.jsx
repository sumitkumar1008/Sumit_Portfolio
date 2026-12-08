import { useEffect, useState } from "react";
import { FiCheckCircle, FiTrash2 } from "react-icons/fi";
import { toast } from "sonner";
import {
  deleteMessageAdmin,
  fetchMessagesAdmin,
  markMessageReadAdmin,
} from "../../services/admin.js";

export default function MessagesPanel() {
  const [messages, setMessages] = useState([]);

  const load = async () => {
    try {
      setMessages((await fetchMessagesAdmin()) || []);
    } catch {
      toast.error("Failed to fetch messages");
    }
  };

  useEffect(() => {
    load();
  }, []);

  const toggleRead = async (msg) => {
    try {
      const updated = await markMessageReadAdmin(msg._id, !msg.read);
      setMessages((prev) => prev.map((m) => (m._id === msg._id ? updated : m)));
    } catch {
      toast.error("Failed to update status");
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteMessageAdmin(id);
      setMessages((prev) => prev.filter((m) => m._id !== id));
      toast.success("Message deleted");
    } catch {
      toast.error("Delete failed");
    }
  };

  return (
    <div className="space-y-3">
      {messages.length === 0 ? (
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 text-xs text-[var(--muted)]">
          Inbox is empty.
        </div>
      ) : (
        messages.map((msg) => (
          <div
            key={msg._id}
            className={`rounded-xl border p-4 text-xs ${
              msg.read
                ? "border-[var(--border)] bg-[var(--surface)]"
                : "border-[var(--accent)] bg-[var(--surface)]"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="font-semibold text-[var(--text)]">{msg.name}</span>{" "}
                <span className="text-[var(--muted)]">
                  ({msg.email}
                  {msg.contact ? ` · ${msg.contact}` : ""})
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => toggleRead(msg)}
                  className="inline-flex items-center gap-1 rounded border border-[var(--border)] px-2 py-1 text-[11px] text-[var(--text)] hover:border-[var(--accent)]"
                >
                  <FiCheckCircle className="h-3 w-3 text-[var(--accent2)]" />
                  {msg.read ? "Mark unread" : "Mark read"}
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(msg._id)}
                  className="rounded p-1 text-red-400 hover:bg-red-500/10"
                >
                  <FiTrash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
            <p className="mt-2 font-sans text-sm text-[var(--text)]">{msg.message}</p>
          </div>
        ))
      )}
    </div>
  );
}
