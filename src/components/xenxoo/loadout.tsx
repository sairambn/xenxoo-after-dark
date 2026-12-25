import { useEffect, useState } from "react";
import { allEvents, ORGANISER } from "./data";
import { asset } from "./parts";

const KEY = "xenzo-missions";
const CHANGED = "xenzo-missions-changed";
let memory: string[] = [];

function read() {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(KEY) ?? "null");
    if (Array.isArray(saved)) memory = saved.filter((id) => allEvents.some((e) => e.id === id));
  } catch {
    // Storage can be blocked; picks then last until the page closes.
  }
  return memory;
}

function save(ids: string[]) {
  memory = ids;
  try {
    localStorage.setItem(KEY, JSON.stringify(ids));
  } catch {
    // See read().
  }
  window.dispatchEvent(new Event(CHANGED));
}

export function useLoadout() {
  const [picked, setPicked] = useState<string[]>([]);
  useEffect(() => {
    const sync = () => setPicked([...read()]);
    sync();
    window.addEventListener(CHANGED, sync);
    return () => window.removeEventListener(CHANGED, sync);
  }, []);
  const toggle = (id: string) =>
    save(read().includes(id) ? read().filter((x) => x !== id) : [...read(), id]);
  return { picked, toggle };
}

export function PickButton({ id, title }: { id: string; title: string }) {
  const { picked, toggle } = useLoadout();
  const on = picked.includes(id);
  return (
    <button
      type="button"
      className="pick"
      aria-pressed={on}
      aria-label={`${on ? "Picked" : "Pick"} ${title}`}
      onClick={() => toggle(id)}
    >
      {on ? "★ Picked" : "☆ Pick"}
    </button>
  );
}

export function LoadoutBar() {
  const { picked } = useLoadout();
  if (!picked.length) return null;
  return (
    <aside className="hud" aria-label="My missions">
      <p aria-live="polite">
        <b>{picked.length}</b> {picked.length === 1 ? "mission" : "missions"} picked
      </p>
      <a className="btn small" href="#pass">
        See my pass
      </a>
    </aside>
  );
}

export function PassPage() {
  const { picked, toggle } = useLoadout();
  const [name, setName] = useState("");
  const missions = allEvents.filter((e) => picked.includes(e.id));
  return (
    <section className="block page narrow">
      <h1>My pass</h1>
      <label className="pass-name">
        Your name
        <input value={name} maxLength={28} onChange={(e) => setName(e.target.value)} />
      </label>
      <div className="pass">
        <div className="pass-art">
          <img src={asset("art/sunset.webp")} alt="" />
          <p>XENZO 2.O</p>
        </div>
        <div className="pass-body">
          <p className="pass-player">{name.trim() || "Your name"}</p>
          <p>9:30 AM to 1:30 PM · {ORGANISER}</p>
          {missions.length ? (
            <ul>
              {missions.map((m) => (
                <li key={m.id}>
                  {m.title}
                  <button
                    type="button"
                    aria-label={`Remove ${m.title}`}
                    onClick={() => toggle(m.id)}
                  >
                    ×
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p>
              No missions yet. <a href="#events">Pick your missions</a>.
            </p>
          )}
          <p className="pass-note">Fan pass, not an entry ticket. Register to take part.</p>
        </div>
      </div>
      <p className="soon">Take a screenshot and put it on your story.</p>
      <a className="btn" href="#register">
        Register these missions
      </a>
    </section>
  );
}
