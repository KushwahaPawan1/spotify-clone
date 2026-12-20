import { useApp } from "./ctx.js";

export default function Songs({ list }) {
  const { track, setTrack } = useApp();
  if (!list.length) return <p className="muted">No songs yet.</p>;
  return (
    <ul className="songs">
      {list.map((m) => (
        <li key={m._id} className={track?._id === m._id ? "active" : ""}>
          <button onClick={() => setTrack(m)}>▶</button>
          <span>{m.title}</span>
          <span className="muted">{m.artist?.username}</span>
        </li>
      ))}
    </ul>
  );
}
