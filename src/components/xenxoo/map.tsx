import { useState } from "react";
import {
  BellRing,
  Bot,
  Bug,
  Clapperboard,
  Copy,
  Crown,
  FileText,
  Flower2,
  ListOrdered,
  Mic2,
  Smile,
  Sparkles,
} from "lucide-react";
import { allEvents } from "./data";
import { PickButton } from "./loadout";

const spots: Record<string, [x: number, y: number, icon: typeof Bot]> = {
  paper: [18, 22, FileText],
  chatbot: [31, 36, Bot],
  website: [15, 56, Copy],
  prompt: [34, 72, Sparkles],
  debug: [17, 83, Bug],
  movie: [53, 18, Clapperboard],
  talent: [72, 29, Mic2],
  buzzer: [55, 46, BellRing],
  top10: [75, 58, ListOrdered],
  cartoon: [57, 72, Smile],
  chess: [44, 87, Crown],
  mehandi: [73, 83, Flower2],
};

export function CityMap() {
  const [id, setId] = useState("paper");
  const event = allEvents.find((e) => e.id === id) ?? allEvents[0]!;
  return (
    <section className="city" aria-labelledby="city-title">
      <div>
        <h2 id="city-title">Pick your mission.</h2>
        <p className="soon">Twelve missions across one city. Tap a marker to read the briefing.</p>
      </div>
      <div className="city-wrap">
        <div className="map">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path className="sea" d="M86 0C80 18 92 30 84 46S93 70 84 82s2 12-1 18h17V0z" />
            <path className="park" d="M38 6h9v22h-9zM62 40h9v10h-9zM22 62h8v14h-8z" />
            <path
              className="road"
              d="M0 12L88 8M0 46C24 44 40 60 88 40M0 70L86 66M22 0L26 100M46 0C40 30 70 60 64 100M0 94L60 20L76 0"
            />
            <path className="main" d="M84 0C77 18 89 30 81 46S90 70 81 82s2 12-1 18" />
          </svg>
          <span className="district d-code">Code district</span>
          <span className="district d-show">Culture coast</span>
          {allEvents.map((e) => {
            const [x, y, Icon] = spots[e.id]!;
            return (
              <button
                type="button"
                key={e.id}
                className={`pin ${e.type === "Technical" ? "tech" : "show"}`}
                style={{ left: `${x}%`, top: `${y}%` }}
                aria-label={e.title}
                aria-pressed={id === e.id}
                onClick={() => setId(e.id)}
              >
                <i aria-hidden="true">
                  <Icon size={18} />
                </i>
                <span aria-hidden="true">
                  {e.title.replace(/^Error | & Solve the Code| Challenge$/g, "")}
                </span>
              </button>
            );
          })}
        </div>
        <p className="legend">
          <span className="key tech" /> Technical <span className="key show" /> Non-technical
        </p>
        <div className="brief" aria-live="polite">
          <p className="kind">{event.type} mission</p>
          <h3>{event.title}</h3>
          <p>{event.description}</p>
          <p className="who">Coordinators: {event.leads.join(", ")}</p>
          <a className="btn" href={`#event-${event.id}`}>
            Open mission
          </a>
          <PickButton id={event.id} title={event.title} />
        </div>
      </div>
    </section>
  );
}
