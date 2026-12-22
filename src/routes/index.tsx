import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Menu,
  Pause,
  Play,
  Sparkles,
  X,
} from "lucide-react";

type ExperienceCategory = "Talks" | "Workshops" | "Culture";

type Experience = {
  number: string;
  category: ExperienceCategory;
  format: string;
  title: string;
  description: string;
  art: string;
  artTitle: string;
};

const eventCategories = ["All experiences", "Talks", "Workshops", "Culture"] as const;
type EventFilter = (typeof eventCategories)[number];

const experiences: Experience[] = [
  {
    number: "01",
    category: "Talks",
    format: "Big questions, open minds",
    title: "The next big thing is us.",
    description:
      "A fresh conversation about the ideas, choices, and people shaping what comes next.",
    art: "horizon",
    artTitle: "A brighter horizon",
  },
  {
    number: "02",
    category: "Workshops",
    format: "Make something real",
    title: "Start with a spark.",
    description:
      "Trade the perfect plan for a first step. Explore hands-on ways to turn curiosity into action.",
    art: "signal",
    artTitle: "Ideas in motion",
  },
  {
    number: "03",
    category: "Culture",
    format: "Stories, sound, perspective",
    title: "Culture, unfiltered.",
    description:
      "Find new points of view through the music, stories, and creative energy that connect us.",
    art: "culture",
    artTitle: "A different frequency",
  },
  {
    number: "04",
    category: "Talks",
    format: "People worth meeting",
    title: "Meet outside your major.",
    description:
      "The best ideas travel. Meet people who see the world from a completely different angle.",
    art: "orbit",
    artTitle: "Room for everyone",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Xenxoo — A Student Symposium for What’s Next" },
      {
        name: "description",
        content:
          "Xenxoo brings college students together for bold talks, hands-on workshops, and culture-shaping experiences.",
      },
      { property: "og:title", content: "Xenxoo — A Student Symposium for What’s Next" },
      {
        property: "og:description",
        content:
          "Bold talks, hands-on workshops, and culture-shaping experiences for curious college students.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [activeFilter, setActiveFilter] = useState<EventFilter>("All experiences");
  const [menuOpen, setMenuOpen] = useState(false);
  const [motionPlaying, setMotionPlaying] = useState(false);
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

  const visibleExperiences =
    activeFilter === "All experiences"
      ? experiences
      : experiences.filter((experience) => experience.category === activeFilter);

  const closeMenu = () => setMenuOpen(false);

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
          <a className="wordmark" href="#top" aria-label="Xenxoo home" onClick={closeMenu}>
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
              Experiences
            </a>
            <a href="#about" onClick={closeMenu}>
              The idea
            </a>
            <a href="#how-it-works" onClick={closeMenu}>
              The Xenxoo way
            </a>
          </nav>

          <a className="header-cta" href="#events">
            Explore the lineup <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </header>

        <div className="hero__content" id="main-content">
          <div className="hero__eyebrow">
            <span className="eyebrow-sparkle" aria-hidden="true">
              <Sparkles size={14} />
            </span>
            <span>A symposium for curious college minds</span>
          </div>
          <h1 id="hero-title">
            Your next big idea
            <br />
            <span>starts here.</span>
          </h1>
          <p className="hero__intro">
            A meeting point for bold thoughts, hands-on moments, and people who see what’s next
            differently.
          </p>
          <div className="hero__actions">
            <a className="button-primary" href="#events">
              See what’s on <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a className="button-text" href="#about">
              The idea behind Xenxoo <ArrowDownRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="hero__bottom">
          <div className="hero__promise">
            <span className="hero__promise-icon" aria-hidden="true">
              <Sparkles size={15} />
            </span>
            <span>
              Think together.
              <br />
              Experience more.
            </span>
          </div>
          <a className="scroll-cue" href="#events">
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

      <div className="signal-strip" aria-label="Xenxoo event themes">
        <span>Big conversations</span>
        <span className="signal-strip__spark" aria-hidden="true">
          ✳
        </span>
        <span>Hands-on workshops</span>
        <span className="signal-strip__spark" aria-hidden="true">
          ✳
        </span>
        <span>Culture in motion</span>
        <span className="signal-strip__spark" aria-hidden="true">
          ✳
        </span>
        <span>Unexpected connections</span>
      </div>

      <section className="events-section" id="events" aria-labelledby="events-title">
        <div className="section-shell">
          <div className="section-heading">
            <div className="section-heading__copy">
              <p className="eyebrow">A first look at Xenxoo</p>
              <h2 id="events-title">
                Find your kind
                <br />
                <span>of something.</span>
              </h2>
            </div>
            <p className="section-heading__aside">
              Explore the kinds of conversations, workshops, and cultural moments that could shape
              Xenxoo. More event details are on the way.
            </p>
          </div>

          <div className="event-controls">
            <div className="filter-list" role="group" aria-label="Filter experiences by type">
              {eventCategories.map((category) => (
                <button
                  className={`filter-button${activeFilter === category ? " filter-button--active" : ""}`}
                  key={category}
                  type="button"
                  aria-pressed={activeFilter === category}
                  onClick={() => setActiveFilter(category)}
                >
                  {category}
                </button>
              ))}
            </div>
            <span className="event-count">{visibleExperiences.length} experiences</span>
          </div>

          <div className="experience-grid" aria-live="polite">
            {visibleExperiences.map((experience) => (
              <article className="experience-card" key={experience.number}>
                <div
                  className={`experience-card__art experience-card__art--${experience.art}`}
                  aria-hidden="true"
                >
                  <span className="experience-card__art-label">XENXOO / {experience.number}</span>
                  <span className="experience-card__art-orbit" />
                  <span className="experience-card__art-orbit experience-card__art-orbit--inner" />
                  <span className="experience-card__art-word">{experience.artTitle}</span>
                  <span className="experience-card__art-index">{experience.number}</span>
                </div>
                <div className="experience-card__body">
                  <div className="experience-card__meta">
                    <span className="category-pill">{experience.category}</span>
                    <span>{experience.format}</span>
                  </div>
                  <h3>{experience.title}</h3>
                  <p>{experience.description}</p>
                  <div className="experience-card__foot">
                    <span>Experience preview</span>
                    <ArrowUpRight size={17} aria-hidden="true" />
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
            <p className="eyebrow">A different kind of gathering</p>
            <h2 id="about-title">
              Not just a seat.
              <br />
              <span>A point of view.</span>
            </h2>
          </div>
          <div className="about-detail">
            <p className="about-detail__lead">
              Xenxoo brings college students together around ideas worth exploring—and experiences
              worth stepping into.
            </p>
            <p>
              Come for a new perspective. Stay for the conversation that takes you somewhere you
              didn’t expect.
            </p>
            <a className="button-text" href="#how-it-works">
              Get the feeling <ArrowDownRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className="how-section" id="how-it-works" aria-labelledby="how-title">
        <div className="section-shell">
          <div className="how-heading">
            <div>
              <p className="eyebrow">The Xenxoo way</p>
              <h2 id="how-title">A little more than listening.</h2>
            </div>
            <p>Three ways to turn a day out into something that stays with you.</p>
          </div>

          <div className="principle-grid">
            <article className="principle-card">
              <span className="principle-card__number">01 / LISTEN</span>
              <h3>Hear a new angle.</h3>
              <p>Big questions land differently when someone else helps you see them.</p>
              <span className="principle-card__mark" aria-hidden="true">↗</span>
            </article>
            <article className="principle-card principle-card--featured">
              <span className="principle-card__number">02 / TRY</span>
              <h3>Get your hands in it.</h3>
              <p>Make, test, explore. The best way into an idea is to give it a go.</p>
              <span className="principle-card__mark" aria-hidden="true">✳</span>
            </article>
            <article className="principle-card">
              <span className="principle-card__number">03 / MEET</span>
              <h3>Find your next people.</h3>
              <p>Leave room for the unexpected conversation, collaboration, or hello.</p>
              <span className="principle-card__mark" aria-hidden="true">∞</span>
            </article>
          </div>
        </div>
      </section>

      <section className="closing-section" aria-labelledby="closing-title">
        <div className="closing-section__glow" aria-hidden="true" />
        <div className="closing-section__content">
          <p className="eyebrow">For the curious, the bold, the almost-ready</p>
          <h2 id="closing-title">
            Bring your questions.
            <br />
            <span>Leave with more.</span>
          </h2>
          <a className="button-primary" href="#events">
            Explore the experiences <ArrowRight size={17} aria-hidden="true" />
          </a>
          <p className="closing-section__note">Xenxoo. A symposium for what’s next.</p>
        </div>
      </section>

      <footer className="site-footer">
        <a className="wordmark wordmark--footer" href="#top" aria-label="Xenxoo, back to top">
          <span className="wordmark__symbol" aria-hidden="true">X</span>
          <span className="wordmark__text">XENXOO</span>
          <span className="wordmark__period" aria-hidden="true">.</span>
        </a>
        <p>Big ideas. New energy. A place to meet in the middle.</p>
        <div className="site-footer__links">
          <a href="#events">Experiences</a>
          <a href="#about">The idea</a>
          <a href="#top">Back to top <ArrowUpRight size={14} aria-hidden="true" /></a>
        </div>
        <span className="site-footer__copyright">© Xenxoo</span>
      </footer>
    </main>
  );
}
