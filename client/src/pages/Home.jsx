import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api.js";
import { gradient } from "../cover.js";
import { useApp } from "../ctx.js";
import Songs from "../Songs.jsx";

export default function Home() {
  const { user } = useApp();
  const [musics, setMusics] = useState([]);
  const [albums, setAlbums] = useState([]);
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");
  const [results, setResults] = useState(null);

  useEffect(() => {
    Promise.all([api("/music"), api("/music/albums")])
      .then(([m, a]) => {
        setMusics(m.musics);
        setAlbums(a.albums);
      })
      .catch((e) => setErr(e.message))
      .finally(() => setLoading(false));
  }, []);

  // debounced search; `stale` stops an older response overwriting a newer one
  useEffect(() => {
    const term = q.trim();
    if (!term) return setResults(null);
    let stale = false;
    const t = setTimeout(() => {
      api(`/music/search?q=${encodeURIComponent(term)}`)
        .then((d) => !stale && setResults(d.musics))
        .catch((e) => !stale && setErr(e.message));
    }, 300);
    return () => { stale = true; clearTimeout(t); };
  }, [q]);

  if (loading) return <p className="center">Loading…</p>;

  return (
    <>
      <input className="search" placeholder="🔍  What do you want to play?" value={q} onChange={(e) => setQ(e.target.value)} />
      {err && <p className="error">{err}</p>}

      {results ? (
        <>
          <h2>Results for “{q.trim()}”</h2>
          <Songs list={results} />
        </>
      ) : (
        <>
          <h1>Hello, {user.username}</h1>
          <h2>Albums</h2>
          {albums.length === 0 && <p className="muted">No albums yet.</p>}
          <div className="grid">
            {albums.map((a) => (
              <Link key={a._id} to={`/albums/${a._id}`} className="tile">
                <div className="cover" style={{ background: gradient(a._id) }} />
                <strong>{a.title}</strong>
                <span className="muted">{a.artist?.username}</span>
              </Link>
            ))}
          </div>
          <h2>All songs</h2>
          <Songs list={musics} />
        </>
      )}
    </>
  );
}
