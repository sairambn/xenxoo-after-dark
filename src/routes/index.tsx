import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Code2,
  MapPin,
  Menu,
  Mic2,
  Pause,
  Play,
  Sparkles,
  Trophy,
  Users,
  X,
  Zap,
} from "lucide-react";

type EventType = "Technical" | "Non-Technical";

type EventItem = {
  id: string;
  type: EventType;
  title: string;
  description: string;
  leads: string[];
};

const technicalEvents: EventItem[] = [
  {
    id: "paper",
    type: "Technical",
    title: "Paper Presentation",
    description:
      "Present research, ideas and technical papers. Clarity, depth and delivery decide the winner.",
    leads: ["Shunjay Kaasi", "Gopika V", "Sayuri", "Taufeeq"],
  },
  {
    id: "chatbot",
    type: "Technical",
    title: "AI Chatbot",
    description: "Build and demonstrate intelligent chatbots. Creativity + working prototype wins.",
    leads: ["Vinodhini", "Agilan", "Kamalesh", "Yukesh"],
  },
  {
    id: "website",
    type: "Technical",
    title: "Website Duplication",
    description:
      "Recreate a given website with pixel-level accuracy and clean code under time pressure.",
    leads: ["Juanita", "Balachandan", "Kevin"],
  },
  {
    id: "prompt",
    type: "Technical",
    title: "Prompt Engineering",
    description:
      "Craft the most effective prompts. Precision and creative control of AI models are key.",
    leads: ["Dhinesh", "Rohit Asva", "Dharshini"],
  },
  {
    id: "debug",
    type: "Technical",
    title: "Error Debugging & Solve the Code",
    description: "Find the bugs, fix the logic and make the code run. Speed + correctness matter.",
    leads: ["Jeevesh", "Harini", "Sharath"],
  },
];

const nonTechnicalEvents: EventItem[] = [
  {
    id: "movie",
    type: "Non-Technical",
    title: "Movie Quiz",
    description: "Test your film knowledge across languages and eras. Fastest correct answers win.",
    leads: ["Manisha", "Janani", "Sanjay", "Yuvesri"],
  },
  {
    id: "talent",
    type: "Non-Technical",
    title: "Talent Show",
    description:
      "Sing, dance, act or perform. Stage is yours — originality and stage presence win.",
    leads: ["Savitha", "Malvina", "Priya", "Elakiyaa", "Jeffry"],
  },
  {
    id: "buzzer",
    type: "Non-Technical",
    title: "Buzzer to Buzzer",
    description: "Rapid-fire buzzer round. Knowledge, speed and nerves under pressure.",
    leads: ["Rakshana", "Shiva Dharshini", "Bacha"],
  },
  {
    id: "top10",
    type: "Non-Technical",
    title: "Guess the Top 10 Challenge",
    description: "Predict the rankings. Strategy and general awareness decide the top.",
    leads: ["Barath", "Saran", "Shiva Shankar"],
  },
  {
    id: "cartoon",
    type: "Non-Technical",
    title: "Cartoon",
    description: "Create and present cartoon concepts or strips. Imagination takes the stage.",
    leads: ["Ashwin", "Ruthra", "S. Vasun"],
  },
  {
    id: "chess",
    type: "Non-Technical",
    title: "Chess",
    description: "Classic board battle. Strategy, patience and endgame precision.",
    leads: ["Asr Sharan", "Karthikeyan V", "Deepika", "Hrishikesh"],
  },
  {
    id: "mehandi",
    type: "Non-Technical",
    title: "Mehandi",
    description: "Intricate designs and creative patterns. Artistry under time limit.",
    leads: ["Rithika", "Divya"],
  },
];

const teams = [
  {
    name: "Designing Team",
    members: [
      "Jeevesh (Website)",
      "Juanita",
      "Rakshana",
      "Vinodhini",
      "Saran",
      "Shaurin",
      "Giridharan",
      "Kamalesh (Website)",
      "Vivek",
      "Sharath",
      "Taufeeq",
      "Logith",
    ],
  },
  {
    name: "Registration Team",
    members: ["Saneesha", "Merlin", "Karthikeyan C", "Sujitha"],
  },
  {
    name: "Decoration Team",
    members: [
      "Ashmita",
      "Deepika",
      "Mohana Priya",
      "Merlin",
      "Manesha",
      "Shiva Dharshini",
      "Shunjay",
      "Bala",
      "Saran",
      "Siva Bharathi",
      "Muthu Bharathi",
      "Nissi Varshitha",
      "Tanusri",
      "Elakiya",
    ],
  },
  {
    name: "Sponsor Team",
    members: ["Ruthra", "Malvina", "Ashwin", "Barath", "Hrishikesh", "Muthu"],
  },
  {
    name: "Editing & IG Posting",
    members: ["Jijin", "Juanita", "Rithika", "Ashwin", "Balaji", "Goutham", "Yukesh"],
  },
  {
    name: "Photography",
    members: ["Jones", "Ashwin", "Goutham", "Balaji"],
  },
  {
    name: "Emcee",
    members: ["Janashri", "Harini", "Tanushri", "Sivabharathi"],
  },
];

const schedule = [
  { time: "09:00 AM", title: "Registration & Inauguration", note: "Main stage" },
  { time: "10:30 AM", title: "Technical Events begin", note: "Paper · AI · Web · Prompt · Debug" },
  { time: "01:00 PM", title: "Lunch break", note: "Campus food courts" },
  { time: "02:00 PM", title: "Non-Technical Events", note: "Quiz · Talent · Buzzer · Chess & more" },
  { time: "05:30 PM", title: "Finals & Valedictory", note: "Prize distribution" },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "XENXOO AFTER DARK — The Night. The Energy. The Legacy." },
      {
        name: "description",
        content:
          "Where Technology Meets Talent. Where Creativity Meets Competition. Technical battles, cultural stages and unforgettable experiences — one night only.",
      },
      { property: "og:title", content: "XENXOO AFTER DARK" },
      {
        property: "og:description",
        content: "Code. Compete. Create. Conquer. The night the campus comes alive.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [motionPlaying, setMotionPlaying] = useState(false);
  const [activeTab, setActiveTab] = useState<"Technical" | "Non-Technical">("Technical");
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    setMotionPlaying(!preference.matches);

    const handlePreferenceChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMotionPlaying(false);
    };

    preference.addEventListener("change", handlePreferenceChange);
    return () => preference.removeEventListener("change", handlePreferenceChange);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (motionPlaying) {
      void video.play().catch(() => setMotionPlaying(false));
    } else {
      video.pause();
    }
  }, [motionPlaying]);

  const closeMenu = () => setMenuOpen(false);
  const currentEvents = activeTab === "Technical" ? technicalEvents : nonTechnicalEvents;

  return (
    <main className="xenxoo-page">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="hero__media" aria-hidden="true">
          <video
            ref={videoRef}
            className="hero__video"
            muted
            loop
            playsInline
            preload="none"
            poster="/xenxoo-city.jpg"
          >
            <source src="/xenxoo-loop.mp4" type="video/mp4" />
          </video>
          <div className="hero__shade" />
          <div className="hero__grain" />
        </div>

        <header className="site-header">
          <a className="wordmark" href="#top" aria-label="Xenxoo After Dark home" onClick={closeMenu}>
            <span className="wordmark__symbol" aria-hidden="true">
              X
            </span>
            <span className="wordmark__text">XENXOO</span>
            <span className="wordmark__period" aria-hidden="true">
              .
            </span>
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>

          <nav
            className={`site-nav${menuOpen ? " site-nav--open" : ""}`}
            id="primary-navigation"
            aria-label="Main navigation"
          >
            <a href="#events" onClick={closeMenu}>
              Events
            </a>
            <a href="#schedule" onClick={closeMenu}>
              Schedule
            </a>
            <a href="#teams" onClick={closeMenu}>
              Crew
            </a>
            <a href="#register" onClick={closeMenu}>
              Register
            </a>
          </nav>

          <a className="header-cta" href="#register">
            Register Now <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </header>

        <div className="hero__content" id="main-content">
          <div className="hero__eyebrow">
            <span className="eyebrow-sparkle" aria-hidden="true">
              <Sparkles size={14} />
            </span>
            <span>Technical &amp; Cultural Festival</span>
          </div>
          <h1 id="hero-title">
            XENXOO
            <br />
            <span>AFTER DARK</span>
          </h1>
          <p className="hero__tagline">THE NIGHT. THE ENERGY. THE LEGACY.</p>
          <p className="hero__intro">
            Where technology meets talent. Where creativity meets competition. One night of technical
            battles, cultural stages and the crews that make the campus feel alive.
          </p>
          <div className="hero__meta">
            <span><CalendarDays size={15} aria-hidden="true" /> Date: To be announced</span>
            <span><MapPin size={15} aria-hidden="true" /> Venue: To be announced</span>
          </div>
          <div className="hero__actions">
            <a className="button-primary" href="#register">
              Register Now <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a className="button-text" href="#events">
              Explore Events <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="hero__bottom">
          <div className="hero__promise">
            <span className="hero__promise-icon" aria-hidden="true">
              <Zap size={15} />
            </span>
            <span>
              Code. Compete.
              <br />
              Create. Conquer.
            </span>
          </div>
          <a className="scroll-cue" href="#stats">
            <span>Scroll to discover</span>
            <ArrowDown size={16} aria-hidden="true" />
          </a>
          <button
            className="motion-toggle"
            type="button"
            aria-label={motionPlaying ? "Pause background motion" : "Play background motion"}
            aria-pressed={motionPlaying}
            onClick={() => setMotionPlaying((playing) => !playing)}
          >
            {motionPlaying ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
            <span>{motionPlaying ? "Pause motion" : "Play motion"}</span>
          </button>
        </div>
      </section>

      <div className="signal-strip" id="stats" aria-label="Fest highlights">
        <span>12 Events</span>
        <span className="signal-strip__spark" aria-hidden="true">
          ✳
        </span>
        <span>7 Crews</span>
        <span className="signal-strip__spark" aria-hidden="true">
          ✳
        </span>
        <span>Technical + Cultural</span>
        <span className="signal-strip__spark" aria-hidden="true">
          ✳
        </span>
        <span>One Night</span>
      </div>

      <section className="events-section" id="events" aria-labelledby="events-title">
        <div className="section-shell">
          <div className="section-heading">
            <div className="section-heading__copy">
              <p className="eyebrow">The Lineup</p>
              <h2 id="events-title">
                Choose your
                <br />
                <span>arena</span>
              </h2>
            </div>
            <p className="section-heading__aside">
              Five technical events. Seven non-technical. Show your talent. Make your mark.
            </p>
          </div>

          <div className="event-controls">
            <div className="filter-list" role="group" aria-label="Filter by event type">
              <button
                className={`filter-button${activeTab === "Technical" ? " filter-button--active" : ""}`}
                type="button"
                aria-pressed={activeTab === "Technical"}
                onClick={() => setActiveTab("Technical")}
              >
                <Code2 size={15} aria-hidden="true" /> Technical
              </button>
              <button
                className={`filter-button${activeTab === "Non-Technical" ? " filter-button--active" : ""}`}
                type="button"
                aria-pressed={activeTab === "Non-Technical"}
                onClick={() => setActiveTab("Non-Technical")}
              >
                <Mic2 size={15} aria-hidden="true" /> Non-Technical
              </button>
            </div>
            <span className="event-count">{currentEvents.length} events</span>
          </div>

          <div className="experience-grid" aria-live="polite">
            {currentEvents.map((event, index) => (
              <article
                className="experience-card"
                key={event.id}
                role="button"
                tabIndex={0}
                onClick={() => setSelectedEvent(event)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedEvent(event);
                  }
                }}
              >
                <div
                  className={`experience-card__art experience-card__art--${
                    index % 4 === 0
                      ? "horizon"
                      : index % 4 === 1
                        ? "signal"
                        : index % 4 === 2
                          ? "culture"
                          : "orbit"
                  }`}
                  aria-hidden="true"
                >
                  <span className="experience-card__art-label">
                    XENXOO / {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="experience-card__art-orbit" />
                  <span className="experience-card__art-orbit experience-card__art-orbit--inner" />
                  <span className="experience-card__art-word">{event.type}</span>
                  <span className="experience-card__art-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="experience-card__body">
                  <div className="experience-card__meta">
                    <span className="category-pill">{event.type}</span>
                    <span>{event.leads.length} coordinators</span>
                  </div>
                  <h3>{event.title}</h3>
                  <p>{event.description}</p>
                  <div className="experience-card__foot">
                    <span>
                      {event.leads.slice(0, 3).join(" · ")}
                      {event.leads.length > 3 ? " +" : ""}
                    </span>
                    <span className="experience-card__action">View details</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-section" id="about" aria-labelledby="about-title">
        <div className="section-shell about-layout">
          <div className="about-copy">
            <p className="eyebrow">Campus Night Mode</p>
            <h2 id="about-title">
              One night.
              <br />
              <span>Full volume.</span>
            </h2>
          </div>
          <div className="about-detail">
            <p className="about-detail__lead">
              Student-run. Built for builders, performers and competitors who want the night to
              count.
            </p>
            <p>
              From AI chatbots and prompt engineering to talent shows, movie quizzes and chess —
              twelve events, seven crews, one campus that stays awake.
            </p>
            <p style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginTop: "1rem" }}>
              <MapPin size={16} aria-hidden="true" />
              <span>College campus · Open to all departments</span>
            </p>
          </div>
        </div>
      </section>

      <section className="how-section" id="schedule" aria-labelledby="schedule-title">
        <div className="section-shell">
          <div className="how-heading">
            <div>
              <p className="eyebrow">Day Plan</p>
              <h2 id="schedule-title">One day. Infinite possibilities.</h2>
            </div>
            <p>Tentative flow. Final timings go out to registered teams.</p>
          </div>

          <div className="principle-grid" style={{ gridTemplateColumns: "1fr" }}>
            {schedule.map((slot) => (
              <article
                className="principle-card"
                key={slot.time}
                style={{
                  display: "grid",
                  gridTemplateColumns: "110px 1fr",
                  gap: "1rem",
                  alignItems: "center",
                }}
              >
                <span className="principle-card__number" style={{ marginBottom: 0 }}>
                  {slot.time}
                </span>
                <div>
                  <h3 style={{ margin: "0 0 0.25rem", fontSize: "1.1rem" }}>{slot.title}</h3>
                  <p style={{ margin: 0, fontSize: "0.9rem" }}>{slot.note}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="how-section"
        id="teams"
        aria-labelledby="teams-title"
        style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
      >
        <div className="section-shell">
          <div className="how-heading">
            <div>
              <p className="eyebrow">The Crew</p>
              <h2 id="teams-title">Behind every great night</h2>
            </div>
            <p>
              Design, registration, decoration, sponsors, media, photography and emcees — the teams
              that make it land.
            </p>
          </div>

          <div
            className="principle-grid"
            style={{ gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}
          >
            {teams.map((team) => (
              <article className="principle-card" key={team.name}>
                <span className="principle-card__number">{team.name.toUpperCase()}</span>
                <h3 style={{ fontSize: "1.15rem", marginBottom: "0.75rem" }}>{team.name}</h3>
                <p style={{ fontSize: "0.9rem", lineHeight: 1.55 }}>{team.members.join(" · ")}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="closing-section" id="register" aria-labelledby="register-title">
        <div className="closing-section__glow" aria-hidden="true" />
        <div className="closing-section__content">
          <p className="eyebrow">Your moment starts here</p>
          <h2 id="register-title">
            Don&apos;t just watch
            <br />
            <span>the night.</span>
          </h2>
          <p style={{ maxWidth: "440px", margin: "0 auto 1.25rem", opacity: 0.85 }}>
            Pick your event, form your team and register. Official form, rules and fee details will
            be published here once finalised.
          </p>
          <div className="register-facts">
            <div><strong>Date</strong><span>To be announced</span></div>
            <div><strong>Deadline</strong><span>To be announced</span></div>
            <div><strong>Fee</strong><span>To be announced</span></div>
            <div><strong>Prize pool</strong><span>To be announced</span></div>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", justifyContent: "center", marginTop: "1.5rem" }}>
            <a className="button-primary" href="#events">
              Choose your event <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a className="button-text" href="#teams">
              Meet the Crew <Users size={17} aria-hidden="true" />
            </a>
          </div>
          <p className="closing-section__note">XENXOO AFTER DARK · THE NIGHT. THE ENERGY. THE LEGACY.</p>
        </div>
      </section>

      {selectedEvent && (
        <div className="event-modal" role="dialog" aria-modal="true" aria-labelledby="event-modal-title">
          <div className="event-modal__backdrop" onClick={() => setSelectedEvent(null)} />
          <div className="event-modal__panel">
            <button
              className="event-modal__close"
              type="button"
              aria-label="Close event details"
              onClick={() => setSelectedEvent(null)}
            >
              <X size={20} />
            </button>
            <span className="category-pill">{selectedEvent.type}</span>
            <h3 id="event-modal-title">{selectedEvent.title}</h3>
            <p className="event-modal__desc">{selectedEvent.description}</p>
            <dl className="event-modal__facts">
              <div><dt>Team size</dt><dd>To be announced</dd></div>
              <div><dt>Duration</dt><dd>To be announced</dd></div>
              <div><dt>Fee</dt><dd>To be announced</dd></div>
              <div><dt>Prize</dt><dd>To be announced</dd></div>
              <div><dt>Rules</dt><dd>To be announced</dd></div>
            </dl>
            <div className="event-modal__leads">
              <strong>Coordinators</strong>
              <p>{selectedEvent.leads.join(" · ")}</p>
            </div>
            <a className="button-primary" href="#register" onClick={() => setSelectedEvent(null)}>
              Register for this event <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      )}

      <div className="sticky-register" aria-hidden="false">
        <a className="sticky-register__btn" href="#register">
          Register Now
        </a>
      </div>

      <footer className="site-footer">
        <a className="wordmark wordmark--footer" href="#top" aria-label="Xenxoo After Dark, back to top">
          <span className="wordmark__symbol" aria-hidden="true">
            X
          </span>
          <span className="wordmark__text">XENXOO</span>
          <span className="wordmark__period" aria-hidden="true">
            .
          </span>
        </a>
        <p>The night. The energy. The legacy.</p>
        <div className="site-footer__links">
          <a href="#events">Events</a>
          <a href="#schedule">Schedule</a>
          <a href="#teams">Crew</a>
          <a href="#top">
            Back to top <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
        <span className="site-footer__copyright">© Xenxoo After Dark</span>
      </footer>
    </main>
  );
}
