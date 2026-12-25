import { useEffect, useRef } from "react";
import { asset } from "./parts";

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const span = (p: number, a: number, b: number) => {
  const t = clamp((p - a) / (b - a));
  return t * t * (3 - 2 * t);
};

const art = (name: string) => asset(`art/${name}.webp`);

function onScrollFrame(draw: () => void) {
  let frame = 0;
  const queue = () => {
    frame ||= requestAnimationFrame(() => {
      frame = 0;
      draw();
    });
  };
  draw();
  window.addEventListener("scroll", queue, { passive: true });
  window.addEventListener("resize", queue);
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("scroll", queue);
    window.removeEventListener("resize", queue);
  };
}

function glide(read: () => number, draw: (value: number) => void) {
  let shown = read();
  let frame = 0;
  let last = 0;
  const tick = (now: number) => {
    const target = read();
    const dt = last ? Math.min(now - last, 64) : 16;
    last = now;
    shown += (target - shown) * (1 - Math.exp(-dt / 120));
    if (Math.abs(target - shown) < 0.0004) shown = target;
    draw(shown);
    frame = shown === target ? 0 : requestAnimationFrame(tick);
  };
  const wake = () => {
    if (frame) return;
    last = 0;
    frame = requestAnimationFrame(tick);
  };
  draw(shown);
  window.addEventListener("scroll", wake, { passive: true });
  window.addEventListener("resize", wake);
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("scroll", wake);
    window.removeEventListener("resize", wake);
  };
}

const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Art({ name, className }: { name: string; className: string }) {
  return (
    <picture>
      <source media="(max-width: 700px)" srcSet={art(`s/${name}`)} />
      <img className={className} src={art(name)} alt="" />
    </picture>
  );
}

export function Dive({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || still()) return;
    const q = (s: string) => el.querySelector<HTMLElement>(s)!;
    const [sky, title, birds, left, right, medal, end] = [
      ".sky",
      ".dive-title",
      ".birds",
      ".bird.left",
      ".bird.right",
      ".medal",
      ".dive-end",
    ].map(q) as HTMLElement[];
    const corners = [...el.querySelectorAll<HTMLElement>(".corner")];
    const set = (node: HTMLElement, opacity: number, transform: string) => {
      node.style.opacity = String(opacity);
      node.style.transform = transform;
      node.style.visibility = opacity < 0.01 ? "hidden" : "visible";
    };

    for (const img of el.querySelectorAll("img")) img.decode().catch(() => {});

    const read = () => {
      const box = el.getBoundingClientRect();
      return clamp((60 - box.top) / (box.height - window.innerHeight + 60));
    };
    return glide(read, (p) => {
      const out = span(p, 0.02, 0.42);
      for (const c of corners) {
        const x = c.classList.contains("l") ? -1 : 1;
        const y = c.classList.contains("t") ? -1 : 1;
        set(
          c,
          1 - span(p, 0.28, 0.42),
          `translate(${x * out * 60}%, ${y * out * 60}%) scale(${1 + out * 1.6})`,
        );
      }
      set(title!, 1 - span(p, 0.12, 0.24), `scale(${1 + span(p, 0, 0.24) * 0.9})`);

      const arrive = span(p, 0.14, 0.42);
      const pass = span(p, 0.5, 0.8);
      set(birds!, span(p, 0.14, 0.3) * (1 - span(p, 0.68, 0.8)), `scale(${0.55 + arrive * 0.45})`);
      set(left!, 1, `translateX(${-pass * 110}%) scale(${1 + pass * 1.1})`);
      set(right!, 1, `translateX(${pass * 110}%) scale(${1 + pass * 1.1})`);
      set(
        medal!,
        span(p, 0.14, 0.3) * (1 - span(p, 0.6, 0.76)),
        `translate(-50%, -50%) rotate(${p * 120}deg) scale(${0.55 + arrive * 0.45 + Math.pow(pass, 2) * 5})`,
      );

      set(sky!, span(p, 0.5, 0.66), `scale(${1.5 - span(p, 0.5, 0.95) * 0.5})`);
      const done = span(p, 0.76, 0.9);
      set(end!, done, `translateY(${(1 - done) * 60}px)`);
    });
  }, []);

  return (
    <section className="dive" ref={root} aria-labelledby="poster-title">
      <div className="dive-view">
        <img className="sky" src={art("sunset")} alt="" />
        <div className="birds" aria-hidden="true">
          <Art name="left" className="bird left" />
          <Art name="right" className="bird right" />
        </div>
        <Art name="medal" className="medal" />
        <Art name="tl" className="corner t l" />
        <Art name="tr" className="corner t r" />
        <Art name="bl" className="corner b l" />
        <Art name="br" className="corner b r" />
        {children}
      </div>
    </section>
  );
}

export function Drift({
  name,
  className,
  speed,
}: {
  name: string;
  className: string;
  speed: number;
}) {
  const ref = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const el = ref.current;
    const host = el?.parentElement;
    if (!el || !host || still()) return;
    return onScrollFrame(() => {
      const box = host.getBoundingClientRect();
      const offset = box.top + box.height / 2 - window.innerHeight / 2;
      el.style.translate = `0 ${offset * speed}px`;
    });
  }, [speed]);
  return <img ref={ref} className={`drift ${className}`} src={art(name)} alt="" loading="lazy" />;
}
