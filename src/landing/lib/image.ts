"use client";

import { createElement } from "react";
import Image, { type ImageProps } from "next/image";
import { useLandingContent } from "./content";

export function LandingImage(props: ImageProps) {
  const { asset, imageSlot } = useLandingContent();
  const src = typeof props.src === "string" ? asset(props.src) : props.src;
  const slot = typeof props.src === "string" && typeof src === "string" ? imageSlot(props.src, src) : {};
  return createElement(Image, { ...props, ...slot, src, unoptimized: true });
}
