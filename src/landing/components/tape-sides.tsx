"use client";

import { useState } from "react";
import { FlipVertical2 } from "lucide-react";
import { useLandingContent } from "../lib/content";
import { revealUp, type SectionComponentProps } from "../lib/helpers";

function Reel({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 147)`}>
      <circle r="37" fill="var(--paper)" />
      <circle r="28" fill="var(--ink)" />
      {Array.from({ length: 6 }, (_, i) => (
        <path key={i} d="M-4 -29h8v10h-8z" fill="var(--paper)" transform={`rotate(${60 * i})`} />
      ))}
    </g>
  );
}

function Face({ back }: { back: boolean }) {
  const label = back ? "var(--blue)" : "var(--paper)";
  const print = back ? "var(--paper)" : "var(--blue)";
  const { copy } = useLandingContent();
  return (
    <svg viewBox="0 0 560 354" className="cassette-face" aria-hidden="true" fill="var(--ink)">
      <rect x="2" y="2" width="556" height="350" rx="19" />
      <rect x="12" y="12" width="536" height="330" rx="12" fill="none" stroke="var(--cream)" />
      <rect x="38" y="33" width="484" height="224" rx="13" fill={label} />
      <path d="M39 104h482v86H39zM39 196h482v9H39zM39 211h482v4H39z" fill={print} />
      <rect x="110" y="99" width="340" height="96" rx="48" />
      <rect x="221" y="127" width="118" height="40" rx="4" fill="var(--cream)" />
      <path d={back ? "M220 126h84q-5 21 0 42h-84z" : "M340 126h-84q5 21 0 42h84z"} />
      <Reel x={159} />
      <Reel x={401} />
      <g fill={print} fontFamily="var(--display)">
        <text x="58" y="88" fontSize="49">{back ? "B" : "A"}</text>
        <text x="280" y="82" textAnchor="middle" fontSize="36">{copy.text_stay_physical.toUpperCase()}</text>
        <text x="500" y="86" textAnchor="end" fontSize="38">90</text>
        <text x="280" y="242" textAnchor="middle" fontFamily="var(--mono)" fontSize="15" letterSpacing="3">
          {copy.text_less_scroll_more_spin.toUpperCase()}
        </text>
      </g>
      <g stroke="var(--cream)" fill="var(--ink)" strokeWidth="2">
        <path d="M78 342l19-63h366l19 63z" />
        {[[24,24],[536,24],[24,330],[536,330],[280,269]].map(([x,y]) => (
          <g key={x + "-" + y} transform={`translate(${x} ${y})`}>
            <circle r="7" /><path d="M-4 0h8M0-4v8" />
          </g>
        ))}
      </g>
      <g fill="var(--paper)">
        <circle cx="128" cy="316" r="11" /><circle cx="432" cy="316" r="11" />
        <circle cx="196" cy="307" r="8" /><circle cx="364" cy="307" r="8" />
      </g>
    </svg>
  );
}

export function TapeSides({ block }: SectionComponentProps) {
  const { sides, dataSlot } = useLandingContent();
  const [back, setBack] = useState(false);
  const side = sides[back ? 1 : 0];

  return (
    <div className="tape-story" {...revealUp()}>
      <div className="side-copy">
        <h2 className="mono" {...dataSlot(block, "title")}>{block.title}</h2>
        <div aria-live="polite" aria-atomic="true">
          <h3 {...dataSlot(side, "title")}><span className="sr-only">{side.label}. </span>{side.title}</h3>
          <p {...dataSlot(side, "text")}>{side.text}</p>
        </div>
      </div>
      <button className="flip" onClick={() => setBack(value => !value)}>
        <span className="cassette" data-back={back}>
          <Face back={false} />
          <Face back />
        </span>
        <span className="flip-label" {...dataSlot(side, "action")}>
          <FlipVertical2 aria-hidden="true" size={19} />{side.action}
        </span>
      </button>
    </div>
  );
}
