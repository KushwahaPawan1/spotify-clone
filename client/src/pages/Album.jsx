import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { api } from "../api.js";
import { gradient } from "../cover.js";
import Songs from "../Songs.jsx";

export default function Album() {
  const { id } = useParams();
  const [album, setAlbum] = useState(null);
  const [err, setErr] = useState("");

  useEffect(() => {
    setAlbum(null);
    setErr("");
    api(`/music/albums/${id}`)
      .then((d) => setAlbum(d.album))
      .catch((e) => setErr(e.message));
  }, [id]);

  if (err) return <><p className="error">{err}</p><Link to="/">← Back</Link></>;
  if (!album) return <p className="center">Loading…</p>;

  return (
    <>
      <div className="banner" style={{ background: gradient(album._id) }}>
        <div className="cover lg" style={{ background: gradient(album._id) }} />
        <div>
          <span className="muted">Album</span>
          <h1>{album.title}</h1>
          <span>{album.artist?.username} · {album.musics.length} songs</span>
        </div>
      </div>
      <Songs list={album.musics} />
    </>
  );
}
