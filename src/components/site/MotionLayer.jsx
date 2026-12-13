"use client";

import { usePathname } from "next/navigation";
import { prefersReducedMotion } from "@/lib/gfx";
import { useEffect } from "react";

// Purposeful motion only: section reveals, magnetic primary CTAs, and subtle card tilt.
// Elements already on screen at load are never hidden, so first paint is never blank.
export default function MotionLayer() {
  const pathname = usePathname();

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    let ctx;
    let cancelled = false;
    const cleanups = [];

    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.context(() => {
        document.querySelectorAll("[data-reveal]").forEach((el) => {
          if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
          const targets = el.hasAttribute("data-reveal-stagger") ? el.children : el;
          gsap.fromTo(targets, { autoAlpha: 0, y: 28 }, {
            autoAlpha: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.07,
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          });
        });
      });
      ScrollTrigger.refresh();
    })();

    const fine = window.matchMedia("(pointer: fine)").matches;
    if (fine) {
      document.querySelectorAll("[data-magnetic]").forEach((el) => {
        const move = (e) => {
          const r = el.getBoundingClientRect();
          const x = (e.clientX - (r.left + r.width / 2)) * 0.22;
          const y = (e.clientY - (r.top + r.height / 2)) * 0.3;
          el.style.transform = `translate(${x}px, ${y}px)`;
        };
        const leave = () => { el.style.transform = ""; };
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        cleanups.push(() => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); });
      });
      document.querySelectorAll("[data-tilt]").forEach((el) => {
        const max = Number(el.dataset.tilt) || 5;
        const move = (e) => {
          const r = el.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width - 0.5;
          const py = (e.clientY - r.top) / r.height - 0.5;
          el.style.transform = `perspective(1000px) rotateX(${-py * max}deg) rotateY(${px * max}deg)`;
          el.style.setProperty("--mx", `${(px + 0.5) * 100}%`);
          el.style.setProperty("--my", `${(py + 0.5) * 100}%`);
        };
        const leave = () => { el.style.transform = ""; };
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        cleanups.push(() => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); });
      });
    }

    return () => { cancelled = true; ctx?.revert(); cleanups.forEach((fn) => fn()); };
  }, [pathname]);

  return null;
}
