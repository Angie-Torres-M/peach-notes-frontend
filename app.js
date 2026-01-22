const API_URL = "https://peach-notes-api-yevjnlqhia-uc.a.run.app";
const NOTES_ENDPOINT = `${API_URL}/api/notes`;

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("note-form");
  const input = document.getElementById("note-text");
  const list = document.getElementById("notes-list");
  const msg = document.getElementById("msg");

  const setMsg = (text, isError = false) => {
    msg.textContent = text || "";
    msg.style.color = isError ? "crimson" : "inherit";
  };

  const render = (notes) => {
    list.innerHTML = "";
    if (!notes || notes.length === 0) {
      const li = document.createElement("li");
      li.textContent = "No notes yet. Add your first 🍑";
      list.appendChild(li);
      return;
    }

    for (const note of notes) {
      const li = document.createElement("li");

      const span = document.createElement("span");
      span.textContent = `${note.id}. ${note.text}`;

      const btn = document.createElement("button");
      btn.textContent = "Delete";
      btn.style.marginLeft = "10px";
      btn.addEventListener("click", async () => {
        try {
          setMsg("");
          const res = await fetch(`${NOTES_ENDPOINT}/${note.id}`, { method: "DELETE" });
          if (!res.ok) throw new Error(`Delete failed (${res.status})`);
          await loadNotes();
        } catch (e) {
          setMsg(e.message, true);
        }
      });

      li.appendChild(span);
      li.appendChild(btn);
      list.appendChild(li);
    }
  };

  const loadNotes = async () => {
    try {
      setMsg("Loading...");
      const res = await fetch(NOTES_ENDPOINT);
      if (!res.ok) throw new Error(`GET failed (${res.status})`);
      const data = await res.json();
      render(data);
      setMsg("");
    } catch (e) {
      setMsg(e.message, true);
    }
  };

  form.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    const text = input.value.trim();
    if (!text) return setMsg("Write something first 🙂", true);

    try {
      setMsg("Saving...");
      const res = await fetch(NOTES_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text })
      });
      if (!res.ok) throw new Error(`POST failed (${res.status})`);
      input.value = "";
      await loadNotes();
      setMsg("Saved ✅");
      setTimeout(() => setMsg(""), 800);
    } catch (e) {
      setMsg(e.message, true);
    }
  });

  loadNotes();
});
