"use client";

import { createContext, createElement, useContext, useMemo, type ReactNode } from "react";
import type * as Defaults from "./defaults";
import { mediaKeys } from "./media";
import { anchorSections } from "./section-links";

type Copy = {
  "label_skip_link": string;
  "label_value": string;
  "text_value": string;
  "text_collection": string;
  "text_collection_2": string;
  "label_tutup_katalog": string;
  "text_message_on_instagram": string;
  "text_lihat_unggahan_asli": string;
  "label_cari_artis_album_atau_genre": string;
  "text_belum_ada_kaset_yang_cocok_coba_kata_lain_ata": string;
  "text_lihat_semua_kaset": string;
  "text_0": string;
  "text_0_2": string;
  "label_foto": string;
  "text_follow_stay_physical": string;
  "text_stay_physical": string;
  "text_record_store": string;
  "text_menu": string;
  "label_navigasi_utama": string;
  "label_cari_kaset": string;
  "text_browse_collection": string;
  "text_value_2": string;
  "text_physical_music_for_people_who_love_the_sound_": string;
  "text_explore_collection": string;
  "text_about_us": string;
  "text_view_all_collection": string;
  "label_pemutar_pita_di_antara_koleksi_musik": string;
  "text_stay_physical_record_store": string;
  "text_di_jember_kami_mengumpulkan_kaset_pita_untuk_": string;
  "text_kadang_satu_bunyi_klik_di_ujung_sisi_a_cukup_": string;
  "text_stay_physical_2": string;
  "text_less_scroll_more_spin": string;
  "label_footer": string;
  "text_faq": string;
  "label_kembali_ke_atas": string;
  "text_2026_stay_physical_record_store": string;
  "text_instagram": string;
  "ui_laku": string;
  "ui_rp": string;
  "ui_tanya_harga": string;
  "ui_kaset": string;
  "ui_kaset_ini_sudah_terjual_tanyakan_judul_serupa": string;
  "ui_konfirmasi_stok_dan_harga_terbaru_lewat_dm": string;
  "ui_semua": string;
  "ui_sebelumnya": string;
  "ui_berikutnya": string;
  "ui_genre": string;
  "ui_galeri": string;
};
type ContentData = typeof Defaults;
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
  if (typeof value === "string" && /\.(price|seats)$/.test(trail)) {
    const raw = value.trim();
    const amount = /^(?:Rp\s*)?\d{1,3}(?:\.\d{3})+(?:,\d+)?$/i.test(raw)
      ? raw.replace(/^Rp\s*/i, "").replace(/\./g, "").replace(",", ".")
      : raw.replace(/^Rp\s*/i, "").replace(",", ".");
    if (/^\d+(?:\.\d+)?$/.test(amount)) return Number(amount);
    if (trail.endsWith(".price")) return null;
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
    const active = new Map(sections.map(section => ["key" in section ? section.key : section.type, section.is_active !== false]));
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
