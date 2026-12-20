import { useEffect, useState } from "react";
import { api } from "../api.js";
import { useApp } from "../ctx.js";

export default function Artist() {
  const { user } = useApp();
  const [mine, setMine] = useState([]);
  const [title, setTitle] = useState("");
  const [file, setFile] = useState(null);
  const [albumTitle, setAlbumTitle] = useState("");
  const [picked, setPicked] = useState([]);
  const [msg, setMsg] = useState({ type: "", text: "" });
  const [busy, setBusy] = useState(false);

  const load = () =>
    api("/music")
      .then((d) => setMine(d.musics.filter((m) => m.artist?._id === user.id)))
      .catch((e) => setMsg({ type: "error", text: e.message }));

  useEffect(() => { load(); }, []);

  async function upload(e) {
    e.preventDefault();
    if (!file) return setMsg({ type: "error", text: "Choose an audio file" });
    setBusy(true);
    try {
      const fd = new FormData();
      fd.append("title", title); // text field first, the file field name must be "music"
      fd.append("music", file);
      await api("/music/upload", { method: "POST", body: fd });
      setMsg({ type: "ok", text: "Song uploaded" });
      setTitle(""); setFile(null); e.target.reset();
      load();
    } catch (e) {
      setMsg({ type: "error", text: e.message });
    } finally {
      setBusy(false);
    }
  }

  async function createAlbum(e) {
    e.preventDefault();
    if (!picked.length) return setMsg({ type: "error", text: "Select at least one song" });
    try {
      await api("/music/album", { method: "POST", body: { title: albumTitle, musics: picked } });
      setMsg({ type: "ok", text: "Album created" });
      setAlbumTitle(""); setPicked([]);
    } catch (e) {
      setMsg({ type: "error", text: e.message });
    }
  }

  const toggle = (id) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  return (
    <>
      <h2>Artist Studio</h2>
      {msg.text && <p className={msg.type === "ok" ? "ok" : "error"}>{msg.text}</p>}

      <form className="card" onSubmit={upload}>
        <h3>Upload a song</h3>
        <input placeholder="Song title" value={title} onChange={(e) => setTitle(e.target.value)} required />
        <input type="file" accept="audio/*" onChange={(e) => setFile(e.target.files[0])} required />
        <button disabled={busy}>{busy ? "Uploading…" : "Upload"}</button>
      </form>

      <form className="card" onSubmit={createAlbum}>
        <h3>Create an album</h3>
        <input placeholder="Album title" value={albumTitle} onChange={(e) => setAlbumTitle(e.target.value)} required />
        {mine.length === 0 && <p className="muted">Upload songs first.</p>}
        {mine.map((m) => (
          <label key={m._id} className="check">
            <input type="checkbox" checked={picked.includes(m._id)} onChange={() => toggle(m._id)} /> {m.title}
          </label>
        ))}
        <button>Create album</button>
      </form>
    </>
  );
}
