"use client";

import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

function ensureRegistered() {
  if (registered || typeof window === "undefined") return;
  gsap.registerPlugin(ScrollTrigger);
  registered = true;
}

function reducedMotionActive(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/** Root GSAP motion hook matching CMS-SITE template-engine (prefers-reduced-motion, revert, ScrollTrigger.refresh). */
export function usePageMotion(rootRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    ensureRegistered();
    if (reducedMotionActive()) return;

    const ctx = gsap.context(() => {
      const reveals = root.querySelectorAll<HTMLElement>("[data-reveal]");
      reveals.forEach((el) => {
        const dir = el.dataset.reveal;
        const delay = Number(el.dataset.revealDelay || "0");
        const x = dir === "left" ? -28 : dir === "right" ? 28 : 0;
        const y = x === 0 ? 18 : 0;

        gsap.from(el, {
          opacity: 0,
          x,
          y,
          duration: 0.58,
          delay,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
        });
      });
    }, root);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    const refreshTimer = window.setTimeout(refresh, 450);

    return () => {
      window.removeEventListener("load", refresh);
      window.clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, [rootRef]);
}
