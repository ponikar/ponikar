import { CSSProperties, useEffect, useRef, useState } from "react";

import type { DiagramStep } from "../content/diagrams";

const STEP_MS = 3200;

const StepDiagram = ({ steps }: { steps: DiagramStep[] }) => {
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [reduced, setReduced] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(query.matches);
    const onChange = () => setReduced(query.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.4 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reduced || !visible || hovered) return;
    const timer = window.setInterval(() => setActive((current) => (current + 1) % steps.length), STEP_MS);
    return () => window.clearInterval(timer);
  }, [reduced, visible, hovered, steps.length]);

  const step = steps[active];
  const cols = steps.length;

  return (
    <div
      className="pipe"
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
    >
      <ol className="pipe-steps" style={{ "--cols": cols } as CSSProperties}>
        {steps.map((item, index) => (
          <li key={item.title}>
            <button
              type="button"
              className={`pipe-node${index === active ? " on" : ""}${index < active ? " done" : ""}`}
              aria-current={index === active ? "step" : undefined}
              onClick={() => setActive(index)}
            >
              <b>{item.title}</b>
              <span>{item.short}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className="pipe-track" aria-hidden="true">
        <span className="pipe-packet" style={{ width: `${100 / cols}%`, transform: `translateX(${active * 100}%)` }} />
      </div>
      <div className="pipe-caption" key={active} aria-live="polite">
        <p>{step.text}</p>
        {step.chips ? (
          <div className="pipe-chips">
            {step.chips.map((chip) => (
              <span key={chip}>{chip}</span>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default StepDiagram;
