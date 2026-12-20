import { useEffect, useState } from "react";
import { Routes, Route, Navigate, NavLink, useNavigate } from "react-router-dom";
import { api } from "./api.js";
import { Ctx } from "./ctx.js";
import { gradient } from "./cover.js";
import Auth from "./pages/Auth.jsx";
import Home from "./pages/Home.jsx";
import Album from "./pages/Album.jsx";
import Artist from "./pages/Artist.jsx";

export default function App() {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);
  const [track, setTrack] = useState(null);
  const nav = useNavigate();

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

  const routes = (
    <Routes>
      <Route path="/login" element={user ? <Navigate to="/" replace /> : <Auth mode="login" />} />
      <Route path="/register" element={user ? <Navigate to="/" replace /> : <Auth mode="register" />} />
      <Route path="/" element={guard(<Home />)} />
      <Route path="/albums/:id" element={guard(<Album />)} />
      <Route path="/artist" element={guard(<Artist />, "artist")} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );

  return (
    <Ctx.Provider value={{ user, setUser, track, setTrack }}>
      {!user ? (
        <main className="authpage">{routes}</main>
      ) : (
        <div className="shell">
          <aside className="sidebar">
            <div className="logo">♫ Spotify Clone</div>
            <nav>
              <NavLink to="/" end>🏠 Home</NavLink>
              {user.role === "artist" && <NavLink to="/artist">🎤 Artist Studio</NavLink>}
            </nav>
            <div className="me">
              <span className="avatar">{user.username[0].toUpperCase()}</span>
              <div>
                <strong>{user.username}</strong>
                <div className="muted">{user.role}</div>
              </div>
              <button className="ghost" onClick={logout}>Logout</button>
            </div>
          </aside>
          <main className="content">{routes}</main>
          {track && (
            <footer className="player">
              <div className="now">
                <div className="cover sm" style={{ background: gradient(track._id) }} />
                <div>
                  <strong>{track.title}</strong>
                  <div className="muted">{track.artist?.username}</div>
                </div>
              </div>
              <audio key={track._id} src={track.uri} controls autoPlay />
            </footer>
          )}
        </div>
      )}
    </Ctx.Provider>
  );
}
