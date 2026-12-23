"use client";

import { LandingView } from "../view";
import { LandingContentProvider, type ContentSection, type ContentBlock } from "../lib/content";

export default function Page({ section, block }: { section?: ContentSection; block: ContentBlock }) {
  return <LandingContentProvider section={section} block={block}><LandingView /></LandingContentProvider>;
}
