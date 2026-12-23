"use client";
import { createElement, type ComponentPropsWithRef } from "react";
import { useLandingContent } from "./content";

export function LandingLink(props: ComponentPropsWithRef<"a">) {
  const { resolveHref } = useLandingContent();
  const href = props.href ? resolveHref(props.href) : props.href;
  if (href === null) return null;
  return createElement("a", { ...props, href });
}
