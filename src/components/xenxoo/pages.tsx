import { useEffect, useState, type FormEvent } from "react";
import {
  allEvents,
  DEADLINE,
  EVENT_DATE,
  FEE,
  photos,
  PRIZE_POOL,
  REGISTER_ENDPOINT,
  INSTAGRAM,
  VENUE,
  type EventItem,
} from "./data";
import { Hero } from "./hero";
import { PickButton, useLoadout } from "./loadout";
import { CityMap } from "./map";
import { EventList, Portrait, Timetable } from "./parts";

const TBA = "To be announced";
const dateLabel = EVENT_DATE
  ? new Intl.DateTimeFormat("en-IN", { dateStyle: "long", timeZone: "Asia/Kolkata" }).format(
      new Date(EVENT_DATE),
    )
  : TBA;
const facts: [string, string][] = [
  ["Date", EVENT_DATE ? dateLabel : ""],
  ["Venue", VENUE],
  ["Register by", DEADLINE],
  ["Fee", FEE],
  ["Prize pool", PRIZE_POOL],
];

function Facts() {
  const known = facts.filter(([, v]) => v);
  const missing = facts.filter(([, v]) => !v).map(([k]) => k.toLowerCase());
  return (
    <>
      {known.length > 0 && (
        <dl className="facts">
          {known.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      )}
      {missing.length > 0 && (
        <p className="soon">
          Still to be announced: {new Intl.ListFormat("en-GB").format(missing)}.
        </p>
      )}
    </>
  );
}

function Countdown() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const left = EVENT_DATE && now ? new Date(EVENT_DATE).getTime() - now : 0;
  if (left <= 0) return null;
  const s = Math.floor(left / 1000);
  const parts: [number, string][] = [
    [Math.floor(s / 86400), "days"],
    [Math.floor(s / 3600) % 24, "hours"],
    [Math.floor(s / 60) % 60, "minutes"],
    [s % 60, "seconds"],
  ];
  return (
    <div className="countdown" role="timer" aria-label="Time left until the fest">
      {parts.map(([n, label]) => (
        <p key={label}>
          <strong>{String(n).padStart(2, "0")}</strong>
          <span>{label}</span>
        </p>
      ))}
    </div>
  );
}

export function Home() {
  return (
    <>
      <Hero />
      <section className="block promo-block" aria-label="Official artwork and teaser">
        <div className="promo-grid">
          <figure className="promo-poster">
            <img
              src="/xenxoo-city.jpg"
              alt="Atmospheric artwork for XENZO 2.O After Dark"
              width={900}
              height={1200}
              loading="eager"
            />
          </figure>
          <div className="promo-side">
            <p className="eyebrow">Official teaser</p>
            <h2>After dark, the city comes alive.</h2>
            <p>
              From the Department of AI & ML at Jeppiaar Engineering College — technical
              battles, cultural stages, and the crews that make After Dark happen.
            </p>
            <video
              className="promo-video"
              controls
              playsInline
              preload="metadata"
              poster="/xenxoo-city.jpg"
            >
              <source src="/xenxoo-loop.mp4" type="video/mp4" />
            </video>
            <a className="btn" href="#events">
              Explore missions
            </a>
          </div>
        </div>
      </section>
      <Countdown />
      <CityMap />
      <section className="block">
        <h2>The mission list</h2>
        <div className="compact">
          <EventList />
        </div>
      </section>
      <section className="block">
        <h2>How the day runs</h2>
        <Timetable />
        <p className="soon">Tentative flow. Final timings go out to registered teams.</p>
      </section>
      <section className="shout">
        <h2>Bring your team.</h2>
        <Facts />
        <a className="btn" href="#register">
          {REGISTER_ENDPOINT ? "Join the mission" : "See how to join"}
        </a>
      </section>
    </>
  );
}

export function EventsPage() {
  const [type, setType] = useState<"All" | EventItem["type"]>("All");
  const [query, setQuery] = useState("");
  const list = allEvents.filter(
    (e) =>
      (type === "All" || e.type === type) &&
      `${e.title} ${e.description}`.toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <section className="block page">
      <h1>Missions</h1>
      <div className="toolbar">
        <div className="seg" role="group" aria-label="Event type">
          {(["All", "Technical", "Non-Technical"] as const).map((t) => (
            <button type="button" key={t} aria-pressed={type === t} onClick={() => setType(t)}>
              {t}
            </button>
          ))}
        </div>
        <input
          type="search"
          placeholder="Search missions"
          aria-label="Search missions"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      {list.length ? (
        <EventList events={list} />
      ) : (
        <p className="soon">No mission matches. Try another word or choose All.</p>
      )}
    </section>
  );
}

export function EventPage({ event }: { event: EventItem }) {
  const others = allEvents.filter((e) => e.type === event.type && e.id !== event.id);
  return (
    <>
      <section className={`brief-hero ${event.type === "Technical" ? "tech" : "show"}`}>
        <a href="#events">All missions</a>
        <h1>{event.title}</h1>
        <p>{event.description}</p>
        <a className="btn" href={`#register-${event.id}`}>
          Register for this
        </a>
        <PickButton id={event.id} title={event.title} />
      </section>
      <section className="block">
        <p className="soon">Team size, duration, entry fee, prize and rules will be announced here.</p>
        <h2>Coordinators</h2>
        <div className="people">
          {event.leads.map((n) => (
            <Portrait key={n} name={n} file={photos[n]} />
          ))}
        </div>
      </section>
      <section className="block">
        <h2>Also in {event.type.toLowerCase()}</h2>
        <EventList events={others} />
      </section>
    </>
  );
}

export function SchedulePage() {
  return (
    <section className="block page">
      <h1>Schedule</h1>
      <Timetable />
      <p className="soon">Tentative flow. Final timings go out to registered teams.</p>
    </section>
  );
}

const faqs: [string, string][] = [
  ["Who can take part?", "The fest is open to all departments."],
  ["When and where is it?", `Time: 9:30 AM to 1:30 PM. Date: ${dateLabel}. Venue: ${VENUE || TBA}.`],
  ["What does it cost?", `Entry fee: ${FEE || TBA}.`],
  ["Where are the rules?", "Rules, team sizes and durations will be published on each event page."],
  ["Who do I ask about an event?", "Each event page lists its coordinators."],
];

export function RegisterPage({ preselect }: { preselect?: string }) {
  const [picked, setPicked] = useState<string[]>(preselect ? [preselect] : []);
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [problem, setProblem] = useState("");
  const open = Boolean(REGISTER_ENDPOINT);
  const loadout = useLoadout();

  useEffect(() => {
    setPicked((p) => [...new Set([...p, ...loadout.picked])]);
  }, [loadout.picked]);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!open) return;
    if (!picked.length) return setProblem("Choose at least one event.");
    setProblem("");
    setStatus("sending");
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const titles = allEvents.filter((x) => picked.includes(x.id)).map((x) => x.title);
    try {
      const res = await fetch(REGISTER_ENDPOINT, {
        method: "POST",
        body: JSON.stringify({ ...data, events: titles }),
      });
      const reply = (await res.json()) as { ok?: boolean };
      setStatus(reply.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="block page narrow">
      <div>
        <h1>Register</h1>
        <p className="soon">
          {open
            ? "Tell us who you are and what you are entering."
            : "Registration opens soon. You can look through the form now."}
        </p>
      </div>
      <Facts />
      {status === "done" ? (
        <div className="done" role="status">
          <h2>You are on the list.</h2>
          <p className="soon">Your registration was received. See you after dark.</p>
          <a className="btn" href="#schedule">
            See the schedule
          </a>
        </div>
      ) : (
        <form className="form" onSubmit={submit}>
          <fieldset>
            <legend>Your details</legend>
            <label>
              Full name
              <input name="name" required maxLength={80} autoComplete="name" />
            </label>
            <label>
              Email
              <input name="email" type="email" required maxLength={120} autoComplete="email" />
            </label>
            <label>
              Mobile number
              <input name="phone" type="tel" required pattern="[0-9+ ]{10,15}" autoComplete="tel" />
            </label>
            <label>
              College
              <input name="college" required maxLength={120} autoComplete="organization" />
            </label>
            <label>
              Department
              <input name="department" required maxLength={80} />
            </label>
            <label>
              Year of study
              <select name="year" required defaultValue="">
                <option value="" disabled>
                  Choose
                </option>
                {["1st", "2nd", "3rd", "4th"].map((y) => (
                  <option key={y}>{y}</option>
                ))}
              </select>
            </label>
          </fieldset>
          <fieldset>
            <legend>Your events</legend>
            <div className="chips">
              {allEvents.map((ev) => (
                <label key={ev.id} className="chip">
                  <input
                    type="checkbox"
                    checked={picked.includes(ev.id)}
                    onChange={() =>
                      setPicked((p) =>
                        p.includes(ev.id) ? p.filter((x) => x !== ev.id) : [...p, ev.id],
                      )
                    }
                  />
                  <span>{ev.title}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>Your team</legend>
            <label>
              Team name (if any)
              <input name="team" maxLength={60} />
            </label>
            <label>
              Teammates names
              <input name="teammates" maxLength={300} placeholder="Separate names with commas" />
            </label>
          </fieldset>
          <p className="consent">Your details are used only to run Xenzo 2.O After Dark.</p>
          {(problem || status === "error") && (
            <p className="problem" role="alert">
              {problem ||
                "Your registration did not go through. Check your connection and send it again."}
            </p>
          )}
          <button className="btn" type="submit" disabled={!open || status === "sending"}>
            {!open
              ? "Registration opens soon"
              : status === "sending"
                ? "Sending..."
                : "Send registration"}
          </button>
        </form>
      )}
      <p className="soon">
        For updates, follow{" "}
        <a className="link" href={INSTAGRAM} target="_blank" rel="noreferrer">
          @aiml_jeppiaar on Instagram
        </a>
        .
      </p>
      <h2>Questions</h2>
      <div className="faq">
        {faqs.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
