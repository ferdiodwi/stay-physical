export type { Locale } from "./i18n";

export type LandingItem = {
  id?: string;
  title?: string | null;
  description?: string | null;
  icon?: string | null;
  image_url?: string | null;
  order?: number;
  extra?: Record<string, unknown> | null;
};

export type LandingBlock = {
  id?: string;
  title?: string | null;
  subtitle?: string | null;
  description?: string | null;
  image_url?: string | null;
  icon?: string | null;
  order?: number;
  extra?: Record<string, unknown> | null;
  items?: LandingItem[];
};

export type LandingSection = {
  id?: string;
  type: string;
  order?: number;
  is_active?: boolean;
  blocks?: LandingBlock[];
};

export type LandingPage = {
  id?: string;
  title?: string;
  slug?: string;
  order?: number;
  is_home?: boolean;
  meta_title?: string;
  meta_description?: string;
  sections?: LandingSection[];
};

export type LandingPayload = {
  name?: string;
  slug?: string;
  description?: string;
  preview_image_url?: string | null;
  category?: string;
  pages?: LandingPage[];
};

export type SectionComponentProps = {
  section?: LandingSection;
  block: LandingBlock;
};

function normalizeAssetUrl(raw: string): string {
  const trimmed = raw.trim();
  if (/^\/https?:\/\//i.test(trimmed)) return trimmed.slice(1);
  if (/^(https?:\/\/|data:|blob:|\/)/i.test(trimmed)) return trimmed;
  return `/${trimmed.replace(/^\.\//, "")}`;
}

/** Normalize relative public asset paths while preserving remote HTTPS and rooted URLs. */
export function cleanAsset(url?: unknown, fallback = ""): string {
  if (typeof url === "string" && url.trim().length > 0) {
    return normalizeAssetUrl(url);
  }
  return fallback.trim().length > 0 ? normalizeAssetUrl(fallback) : "";
}

export function strVal(
  obj: Record<string, unknown> | null | undefined,
  key: string,
  fallback = "",
): string {
  if (!obj) return fallback;
  const val = obj[key];
  return typeof val === "string" ? val : fallback;
}

export function numVal(
  obj: Record<string, unknown> | null | undefined,
  key: string,
  fallback = 0,
): number {
  if (!obj) return fallback;
  const val = obj[key];
  if (typeof val === "number" && Number.isFinite(val)) return val;
  if (typeof val === "string") {
    const parsed = Number(val);
    if (Number.isFinite(parsed)) return parsed;
  }
  return fallback;
}

export function strArrVal(
  obj: Record<string, unknown> | null | undefined,
  key: string,
  fallback: string[] = [],
): string[] {
  if (!obj || !Array.isArray(obj[key])) return fallback;
  return (obj[key] as unknown[]).filter(
    (v): v is string => typeof v === "string" && v.trim().length > 0,
  );
}

export function sortedItems(items: LandingItem[] = []): LandingItem[] {
  return [...items].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

export function sortedBlocks(blocks: LandingBlock[] = []): LandingBlock[] {
  return [...blocks].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

export function isMainBlock(block: LandingBlock | undefined): boolean {
  return (block?.order ?? 0) === 0;
}

export function childBlocks(section: LandingSection | undefined): LandingBlock[] {
  return sortedBlocks(section?.blocks).filter((b) => (b.order ?? 0) > 0);
}

export function blockRenderKey(
  pageIdx: number,
  sectionIdx: number,
  blockIdx: number,
): string {
  return `${pageIdx}-${sectionIdx}-${blockIdx}`;
}

export function twoDigitStep(order: number | undefined, index: number): string {
  const num = (typeof order === "number" ? order : index) + 1;
  return String(num).padStart(2, "0");
}

export function revealUp(delay = 0): Record<string, string> {
  const out: Record<string, string> = { "data-reveal": "up" };
  if (delay > 0) out["data-reveal-delay"] = String(delay);
  return out;
}

export function revealLeft(delay = 0): Record<string, string> {
  const out: Record<string, string> = { "data-reveal": "left" };
  if (delay > 0) out["data-reveal-delay"] = String(delay);
  return out;
}

export function revealRight(delay = 0): Record<string, string> {
  const out: Record<string, string> = { "data-reveal": "right" };
  if (delay > 0) out["data-reveal-delay"] = String(delay);
  return out;
}
