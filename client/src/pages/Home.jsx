import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api.js";
import Songs from "../Songs.jsx";

export default function Home() {
  const [musics, setMusics] = useState([]);
  const [albums, setAlbums] = useState([]);
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api("/music"), api("/music/albums")])
      .then(([m, a]) => {
        setMusics(m.musics);
        setAlbums(a.albums);
      })
      .catch((e) => setErr(e.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="center">Loading…</p>;
  if (err) return <p className="error">{err}</p>;

  return (
    <>
      <h2>Albums</h2>
      {albums.length === 0 && <p className="muted">No albums yet.</p>}
      <div className="grid">
        {albums.map((a) => (
          <Link key={a._id} to={`/albums/${a._id}`} className="tile">
            <strong>{a.title}</strong>
            <span className="muted">{a.artist?.username}</span>
          </Link>
        ))}
      </div>
      <h2>All songs</h2>
      <Songs list={musics} />
    </>
  );
}
