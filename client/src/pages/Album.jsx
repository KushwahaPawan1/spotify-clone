import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { api } from "../api.js";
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
      <Link to="/">← Back</Link>
      <h2>{album.title}</h2>
      <p className="muted">by {album.artist?.username}</p>
      <Songs list={album.musics} />
    </>
  );
}
