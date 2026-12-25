import { PickButton } from "./loadout";
import { allEvents, morePeople, photos, schedule, type EventItem } from "./data";

export const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;
export const face = (file: string) => asset(`thumb/${file}.webp`);

export const everyone: [string, string][] = [...Object.entries(photos), ...morePeople].sort(
  (a, b) => a[0].localeCompare(b[0]),
);

export function Portrait({ name, file }: { name: string; file?: string | undefined }) {
  return (
    <figure className="person">
      {file ? (
        <img src={face(file)} alt="" loading="lazy" width={400} height={500} />
      ) : (
        <span aria-hidden="true">{name.charAt(0)}</span>
      )}
      <figcaption>{name}</figcaption>
    </figure>
  );
}

export function EventList({ events = allEvents }: { events?: EventItem[] }) {
  return (
    <ul className="list">
      {events.map((e) => (
        <li key={e.id} className="row">
          <a href={`#event-${e.id}`}>
            <strong>{e.title}</strong>
            <span className="what">{e.description}</span>
            <span className={`tag ${e.type === "Technical" ? "tech" : "show"}`}>{e.type}</span>
          </a>
          <PickButton id={e.id} title={e.title} />
        </li>
      ))}
    </ul>
  );
}

export function Timetable() {
  return (
    <ol className="timetable">
      {schedule.map((s) => (
        <li key={s.time}>
          <time>{s.time}</time>
          <p className="slot-title">{s.title}</p>
          <p>{s.note}</p>
        </li>
      ))}
    </ol>
  );
}
