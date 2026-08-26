"use client";

import { useEffect, useState } from "react";

const LOG_LINES = [
  "$ init session --profile shubham_londhe",
  "> loading focus_areas: [python, ml, nlp, agentic_ai]",
  "> dataset: real_world_problems.csv",
  "epoch 01/∞  loss=0.812  curiosity=high",
  "epoch 02/∞  loss=0.640  status=building",
  "epoch 03/∞  loss=0.451  skill=+prompt_engineering",
  "epoch 04/∞  loss=0.317  project=supply_chain_ai",
  "> checkpoint saved: ready_for_opportunities.pt",
];

export default function SignalLog({ className = "" }: { className?: string }) {
  const [visible, setVisible] = useState(1);

  useEffect(() => {
    if (visible >= LOG_LINES.length) return;
    const t = setTimeout(() => setVisible((v) => v + 1), 650);
    return () => clearTimeout(t);
  }, [visible]);

  return (
    <div
      className={`font-data text-xs sm:text-[13px] leading-relaxed text-mist ${className}`}
      aria-hidden="true"
    >
      {LOG_LINES.slice(0, visible).map((line, i) => (
        <div key={i} className="whitespace-pre">
          <span className="text-signal">{">"}</span>{" "}
          <span className={i === visible - 1 ? "text-foam" : ""}>{line.replace(/^\$ |^> /, "")}</span>
        </div>
      ))}
      <span className="inline-block w-2 h-3.5 bg-signal align-middle animate-pulse ml-4" />
    </div>
  );
}
