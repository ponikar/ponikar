import { useEffect, useRef, useState } from "react";

type Step = { title: string; short: string; text: string; chips?: string[] };

const steps: Step[] = [
  {
    title: "Raw transaction",
    short: "JSON from Helius",
    text: "Helius streams every pump.fun and PumpSwap transaction as raw JSON. Each message goes straight to a pool of parser workers, so parsing never blocks the main process.",
  },
  {
    title: "Parser workers",
    short: "validate and decode",
    text: "A worker validates the message and skips failed transactions. The queue in front of the workers has a cap. If it fills up or a worker times out, the message is dropped and a coverage gap is recorded with the reason.",
  },
  {
    title: "Typed events",
    short: "what happened",
    text: "One transaction can hold a swap, a token creation and a migration. The parser works out which program handled it, whether the user bought or sold, and which side is the token and which is the quote asset.",
    chips: ["swap", "token created", "graduated"],
  },
  {
    title: "Price and enrich",
    short: "reserves to USD",
    text: "Price comes from the reserves after the trade, converted to USD. Volume, liquidity, market cap and bonding-curve progress are added. If no valid price can be computed, the trade is dropped.",
  },
  {
    title: "Publish",
    short: "Redis and trade stream",
    text: "The update goes to browsers through Redis. The trade goes onto a stream that the trade writer and the ranking service both read.",
  },
];

const STEP_MS = 3200;

const EventPipeline = () => {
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
  }, [reduced, visible, hovered]);

  const step = steps[active];

  return (
    <div
      className="pipe"
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
    >
      <ol className="pipe-steps">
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
        <span className="pipe-packet" style={{ transform: `translateX(${active * 100}%)` }} />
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

export default EventPipeline;
