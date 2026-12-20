import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../api.js";
import { useApp } from "../ctx.js";

export default function Auth({ mode }) {
  const isLogin = mode === "login";
  const { setUser } = useApp();
  const nav = useNavigate();
  const [form, setForm] = useState({ username: "", email: "", password: "", role: "user" });
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setErr("");
    setBusy(true);
    try {
      const body = isLogin
        ? { email: form.email, password: form.password }
        : form;
      const d = await api(isLogin ? "/auth/login" : "/auth/register", { method: "POST", body });
      setUser(d.user);
      nav("/");
    } catch (e) {
      setErr(e.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="card" onSubmit={submit}>
      <h2>{isLogin ? "Login" : "Create account"}</h2>
      {!isLogin && <input placeholder="Username" value={form.username} onChange={set("username")} required />}
      <input type="email" placeholder="Email" value={form.email} onChange={set("email")} required />
      <input type="password" placeholder="Password" value={form.password} onChange={set("password")} required minLength={4} />
      {!isLogin && (
        <select value={form.role} onChange={set("role")}>
          <option value="user">Listener</option>
          <option value="artist">Artist</option>
        </select>
      )}
      {err && <p className="error">{err}</p>}
      <button disabled={busy}>{busy ? "Please wait…" : isLogin ? "Login" : "Register"}</button>
      <p className="muted">
        {isLogin ? <>New here? <Link to="/register">Register</Link></> : <>Have an account? <Link to="/login">Login</Link></>}
      </p>
    </form>
  );
}
