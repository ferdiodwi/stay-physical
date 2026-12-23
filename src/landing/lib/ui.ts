export const ui = {
  key_text: "text",
  key_action: "action",
  blue: "var(--blue)",
  paper: "var(--paper)",
  displayFont: "var(--display)",
  monoFont: "var(--mono)",
  middle: "middle",
  end: "end",
  tapeLeft: "M220 126h84q-5 21 0 42h-84z",
  tapeRight: "M340 126h-84q5 21 0 42h84z",
  "key_value": "",
  "key_assets": "/assets/",
  "key_webp": ".webp",
  "key_polite": "polite",
  "key_prefers_reduced_motion_reduce": "(prefers-reduced-motion: reduce)",
  "key_instant": "instant",
  "key_smooth": "smooth",
  "key_mouse": "mouse",
  "key_escape": "Escape",
  "key_assets_logo_jpg": "/assets/logo.jpg",
  "key_nav": "nav",
  "key_expanded": "expanded",
  "key_value_5": "#",
  "key_title": "title",
  "key_value_6": ". ",
  "key_1": "1",
  "key_2": "2",
  "key_6": "6",
  "key_4": "4",
  "key_10": "10",
  "key_28": "28",
  "key_en": "en",
  "key_assets_studio_webp": "/assets/studio.webp",
  "key_answer": "answer-"
} as const;

export function translate(x: number, y: number) {
  return `translate(${x} ${y})`;
}

export function rotate(degrees: number) {
  return `rotate(${degrees})`;
}
