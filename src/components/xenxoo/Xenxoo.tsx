import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { allEvents, INSTAGRAM, ORGANISER } from "./data";
import { EventPage, EventsPage, Home, RegisterPage, SchedulePage } from "./pages";
import { Crew } from "./crew";
import { LoadoutBar, PassPage } from "./loadout";
import { Intro } from "./intro";
import { Drift } from "./parallax";

const links = [
  ["home", "Home"],
  ["events", "Missions"],
  ["schedule", "Schedule"],
  ["crew", "Crew"],
] as const;

function useHashPage() {
  const [page, setPage] = useState("home");
  useEffect(() => {
    const read = () => {
      setPage(window.location.hash.slice(1) || "home");
      window.scrollTo({ top: 0, behavior: "instant" });
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);
  return page;
}

export function Xenxoo() {
  const page = useHashPage();
  const [menu, setMenu] = useState(false);

  const [section = "home", ...rest] = page.split("-");
  const id = rest.join("-");
  const event = allEvents.find((e) => e.id === id);
  const current = section === "event" ? "events" : section;

  let view = <Home />;
  let title = "";
  if (section === "events") [view, title] = [<EventsPage />, "Missions"];
  if (section === "event" && event) [view, title] = [<EventPage event={event} />, event.title];
  if (section === "schedule") [view, title] = [<SchedulePage />, "Schedule"];
  if (section === "crew") [view, title] = [<Crew />, "Crew"];
  if (section === "pass") [view, title] = [<PassPage />, "My pass"];
  if (section === "register")
    [view, title] = [<RegisterPage {...(event ? { preselect: event.id } : {})} />, "Register"];

  useEffect(() => {
    setMenu(false);
    document.title = title ? `${title} · Xenzo 2.O After Dark` : "Xenzo 2.O After Dark";
  }, [page, title]);

  return (
    <div className="xx">
      <Intro />
      <button
        type="button"
        className="skip"
        onClick={() => document.getElementById("content")?.focus()}
      >
        Skip to content
      </button>
      <header className={`nav${menu ? " open" : ""}`}>
        <div className="nav-in">
          <a className="mark" href="#home">
            XENZO 2.O
          </a>
          <nav id="menu" aria-label="Main" onClick={() => setMenu(false)}>
            {links.map(([to, label]) => (
              <a key={to} href={`#${to}`} aria-current={current === to ? "page" : undefined}>
                {label}
              </a>
            ))}
          </nav>
          <a className="btn small" href="#register">
            Register
          </a>
          <button
            className="burger"
            type="button"
            aria-controls="menu"
            aria-expanded={menu}
            aria-label={menu ? "Close menu" : "Open menu"}
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main id="content" tabIndex={-1} key={page} className="view">
        {section !== "home" && section !== "event" && (
          <div className="banner">
            <Drift name="sunset" className="banner-sky" speed={-0.1} />
            <Drift name="tl" className="banner-l" speed={-0.04} />
            <Drift name="tr" className="banner-r" speed={-0.07} />
          </div>
        )}
        {view}
      </main>

      {section !== "pass" && section !== "register" && <LoadoutBar />}

      <footer>
        <div className="foot">
          <div>
            <p className="mark">XENZO 2.O</p>
            <p>The night. The energy. The legacy.</p>
            <p>
              <a href={INSTAGRAM} target="_blank" rel="noreferrer">
                Instagram: @aiml_jeppiaar
              </a>
            </p>
          </div>
          <nav aria-label="Pages">
            <h2>Explore</h2>
            {links.map(([to, label]) => (
              <a key={to} href={`#${to}`}>
                {label}
              </a>
            ))}
            <a href="#register">Register</a>
          </nav>
          {(["Technical", "Non-Technical"] as const).map((type) => (
            <nav key={type} aria-label={`${type} events`}>
              <h2>{type}</h2>
              {allEvents
                .filter((e) => e.type === type)
                .map((e) => (
                  <a key={e.id} href={`#event-${e.id}`}>
                    {e.title}
                  </a>
                ))}
            </nav>
          ))}
        </div>
        <p className="legal">
          © Xenzo 2.O After Dark. {ORGANISER}. Open to all departments. Website developed by{" "}
          <a href="https://bnsairam.vercel.app" target="_blank" rel="noreferrer">
            bnsairam.vercel.app
          </a>
        </p>
      </footer>
    </div>
  );
}
