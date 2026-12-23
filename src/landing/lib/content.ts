"use client";

import { createContext, createElement, useContext, useMemo, type ReactNode } from "react";
import type { site } from "../content/site";
import type { LandingPayload } from "./helpers";
import { mediaKeys } from "./media";
import { anchorSections } from "./section-links";

type PageExtra = (typeof site.pages)[number]["sections"][number]["blocks"][number]["extra"];
type Copy = PageExtra["copy"];
type ContentData = Omit<PageExtra["data"], "site"> & { site: LandingPayload };
export type ContentSection = { id?: string };
export type ContentBlock = { id?: string; extra?: Record<string, unknown> | null };
type Content = ContentData & { copy: Copy; asset: (source: string) => string; resolveHref: (href: string) => string | null; dataSlot: (source: object | null | undefined, key: string) => Record<string, string>; copySlot: (key: keyof Copy) => Record<string, string>; imageSlot: (source: string, value: string) => Record<string, string> };
const ContentContext = createContext<Content | null>(null);

function decode(value: unknown, locations: WeakMap<object, string>, trail: string): unknown {
  if (Array.isArray(value)) {
    const result = value.map((child, index) => decode(child, locations, trail + "." + index));
    locations.set(result, trail);
    return result;
  }
  if (value && typeof value === "object") {
    const result = Object.fromEntries(Object.entries(value).map(([key, child]) => [key.startsWith("__local_") ? key.slice(8) : key, decode(child, locations, trail + "." + key)]));
    locations.set(result, trail);
    return result;
  }
  return value;
}

export function LandingContentProvider({ section, block, children }: { section?: ContentSection; block: ContentBlock; children: ReactNode }) {
  const sectionId = section?.id;
  const blockId = block.id;
  const extra = block.extra;
  const value = useMemo(() => {
    const locations = new WeakMap<object, string>();
    const data = decode(extra?.data, locations, "data") as ContentData;
    const assets = (extra?.assets ?? {}) as Record<string, string>;
    const copy = extra?.copy as Copy;
    function slot(extraPath: string, value: string): Record<string, string> {
      if (!sectionId || !blockId || !value) return {};
      return {
        "data-cms-slot": "true", "data-cms-section": sectionId,
        "data-cms-block": blockId, "data-cms-field": "extra",
        "data-cms-extra": extraPath, "data-cms-value": value,
      };
    }
    const structure = data as unknown as { pageLayout?: { key: string; is_active?: boolean }[]; site?: { pages?: { sections?: { type?: string; is_active?: boolean }[] }[] } };
    const sections = structure.pageLayout ?? structure.site?.pages?.flatMap(page => page.sections ?? []) ?? [];
    const active = new Map(sections.map(section => ["key" in section ? section.key : section.type, section.is_active !== false] as const));
    return { ...data, copy,
      resolveHref(href: string) {
        if (!href.startsWith("#")) return href;
        const anchor = href.slice(1), target = anchorSections[anchor];
        if (!target || active.get(target)) return href;
        return anchor === "home" || anchor === "beranda" ? "#main-content" : null;
      },
      dataSlot(source: object | null | undefined, key: string) {
        if (!source) return {};
        const location = locations.get(source);
        const value = (source as Record<string, unknown>)[key];
        if (!location || (typeof value !== "string" && typeof value !== "number")) return {};
        const field = ["id", "created_at", "updated_at"].includes(key) ? "__local_" + key : key;
        return slot(location + "." + field, String(value));
      },
      copySlot(key: keyof Copy) { return slot("copy." + key, copy[key]); },
      imageSlot(source: string, value: string) {
        const key = mediaKeys[source];
        return key ? slot("assets." + key, value) : {};
      },
      asset(source: string) {
      const key = mediaKeys[source];
      const url = (key && assets[key]) || source;
      return url.startsWith("assets/media/") ? "/" + url.slice("assets/media/".length) : url;
    } };
  }, [extra, blockId, sectionId]);
  return createElement(ContentContext.Provider, { value }, children);
}

export function useLandingContent() {
  const value = useContext(ContentContext);
  if (!value) throw new Error("Landing content provider is missing.");
  return value;
}

type FieldValue<T, K extends keyof NonNullable<T>> = T extends null | undefined ? undefined : NonNullable<T>[K];

export function readField<T, K extends keyof NonNullable<T>>(source: T, key: K): FieldValue<T, K> {
  return source?.[key] as FieldValue<T, K>;
}
