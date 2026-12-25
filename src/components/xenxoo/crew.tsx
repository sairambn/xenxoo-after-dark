import { useState } from "react";
import { allEvents, photos, teams } from "./data";
import { everyone, Portrait } from "./parts";

const bare = (label: string) => label.replace(/ \(.*\)/, "");
const unpictured = [
  ...new Set(
    [...teams.flatMap((t) => [...t.members]), ...allEvents.flatMap((e) => e.leads)].map(bare),
  ),
]
  .filter((name) => !everyone.some(([known]) => known === name))
  .sort((a, b) => a.localeCompare(b));

export function Crew() {
  const [tab, setTab] = useState("Everyone");
  const team = teams.find((t) => t.name === tab);
  const members = team
    ? team.members.map((label): [string, string | undefined] => [
        label,
        photos[label.replace(/ \(.*\)/, "")],
      ])
    : [...everyone, ...unpictured.map((name): [string, undefined] => [name, undefined])];
  const pictured = members.filter((m) => m[1]);
  const rest = members.filter((m) => !m[1]);
  return (
    <section className="block page">
      <h1>The crew</h1>
      <div className="seg" role="group" aria-label="Choose a crew">
        {["Everyone", ...teams.map((t) => t.name)].map((n) => (
          <button type="button" key={n} aria-pressed={tab === n} onClick={() => setTab(n)}>
            {n}
          </button>
        ))}
      </div>
      <div className="people" aria-live="polite">
        {pictured.map(([name, file]) => (
          <Portrait key={name} name={name} file={file} />
        ))}
      </div>
      {rest.length > 0 && (
        <p className="soon">
          {pictured.length > 0 ? "Also in this crew: " : ""}
          {rest.map((m) => m[0]).join(", ")}
        </p>
      )}
    </section>
  );
}
