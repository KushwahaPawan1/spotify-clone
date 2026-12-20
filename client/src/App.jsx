import { useEffect, useState } from "react";
import { Routes, Route, Navigate, Link, useNavigate } from "react-router-dom";
import { api } from "./api.js";
import { Ctx } from "./ctx.js";
import Auth from "./pages/Auth.jsx";
import Home from "./pages/Home.jsx";
import Album from "./pages/Album.jsx";
import Artist from "./pages/Artist.jsx";

export default function App() {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);
  const [track, setTrack] = useState(null);
  const nav = useNavigate();

  // restore the session from the cookie on page refresh
  useEffect(() => {
    api("/auth/me")
      .then((d) => setUser(d.user))
      .catch(() => {})
      .finally(() => setReady(true));
  }, []);

  async function logout() {
    await api("/auth/logout", { method: "POST" }).catch(() => {});
    setUser(null);
    setTrack(null);
    nav("/login");
  }

  if (!ready) return <p className="center">Loading…</p>;

  const guard = (el, role) =>
    !user ? <Navigate to="/login" replace /> : role && user.role !== role ? <Navigate to="/" replace /> : el;

  return (
    <Ctx.Provider value={{ user, setUser, track, setTrack }}>
      {user && (
        <header>
          <Link to="/" className="logo">♫ Spotify Clone</Link>
          <nav>
            {user.role === "artist" && <Link to="/artist">Artist Studio</Link>}
            <span className="muted">{user.username} ({user.role})</span>
            <button onClick={logout}>Logout</button>
          </nav>
        </header>
      )}
      <main>
        <Routes>
          <Route path="/login" element={user ? <Navigate to="/" replace /> : <Auth mode="login" />} />
          <Route path="/register" element={user ? <Navigate to="/" replace /> : <Auth mode="register" />} />
          <Route path="/" element={guard(<Home />)} />
          <Route path="/albums/:id" element={guard(<Album />)} />
          <Route path="/artist" element={guard(<Artist />, "artist")} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      {track && (
        <footer className="player">
          <strong>{track.title}</strong>
          <audio key={track._id} src={track.uri} controls autoPlay />
        </footer>
      )}
    </Ctx.Provider>
  );
}
