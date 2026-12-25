import { useEffect, useRef, useState } from "react";

// A three-second opening that teases the open-world theme. All art is drawn here.
const petal = "M0 0C-34 -18 -40 -66 -12 -76Q0 -68 12 -76C40 -66 34 -18 0 0Z";

function Hibiscus({ className }: { className: string }) {
  return (
    <svg className={`flower ${className}`} viewBox="-85 -85 170 170">
      {[0, 72, 144, 216, 288].map((r) => (
        <path key={r} d={petal} transform={`rotate(${r})`} />
      ))}
      <circle r="13" />
      <path className="stamen" d="M0 0Q14 -30 42 -48" />
      <g className="pollen">
        <circle cx="42" cy="-48" r="6" />
        <circle cx="31" cy="-49" r="4" />
        <circle cx="45" cy="-37" r="4" />
      </g>
    </svg>
  );
}

function Palm({ className }: { className: string }) {
  return (
    <svg className={`palm ${className}`} viewBox="0 0 200 320">
      <path d="M86 320C96 240 100 160 118 92l10 3c-12 70-12 145-10 225z" />
      {[-105, -62, -18, 28, 72, 112].map((r) => (
        <path
          key={r}
          d="M0 0C24 -42 62 -54 96 -30 60 -34 30 -20 0 0Z"
          transform={`translate(122 92) rotate(${r - 20})`}
        />
      ))}
    </svg>
  );
}

export function Intro() {
  const [show, setShow] = useState(true);
  const checked = useRef(false);

  useEffect(() => {
    if (checked.current) return;
    checked.current = true;
    const elsewhere = !["", "#home"].includes(window.location.hash);
    let seen = false;
    try {
      seen = sessionStorage.getItem("xx-intro") === "1";
      sessionStorage.setItem("xx-intro", "1");
    } catch {
      // Storage can be blocked; the intro then plays on each load.
    }
    if (seen || elsewhere) setShow(false);
  }, []);

  useEffect(() => {
    const close = (e: KeyboardEvent) => e.key === "Escape" && setShow(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);

  if (!show) return null;
  return (
    <div
      className="intro"
      onClick={() => setShow(false)}
      onAnimationEnd={(e) => e.animationName === "intro-out" && setShow(false)}
    >
      <div className="intro-art" aria-hidden="true">
        <Palm className="left" />
        <Palm className="right" />
        <Hibiscus className="f1" />
        <Hibiscus className="f2" />
        <Hibiscus className="f3" />
      </div>
      <div className="intro-title">
        <p>XENZO 2.O</p>
        <p>Mission start</p>
      </div>
      <button type="button" className="intro-skip">
        Skip intro
      </button>
    </div>
  );
}
