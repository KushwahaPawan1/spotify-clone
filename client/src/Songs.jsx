import { useApp } from "./ctx.js";
import { gradient } from "./cover.js";

export default function Songs({ list }) {
  const { track, setTrack } = useApp();
  if (!list.length) return <p className="muted">No songs found.</p>;
  return (
    <ul className="songs">
      {list.map((m, i) => (
        <li key={m._id} className={track?._id === m._id ? "active" : ""} onClick={() => setTrack(m)}>
          <span className="idx">
            <span className="num">{track?._id === m._id ? "♪" : i + 1}</span>
            <span className="play">▶</span>
          </span>
          <div className="cover sm" style={{ background: gradient(m._id) }} />
          <div className="meta">
            <strong>{m.title}</strong>
            <span className="muted">{m.artist?.username}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}
