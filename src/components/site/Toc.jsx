"use client";

import { useEffect, useState } from "react";

export default function Toc({ items }) {
  const [active, setActive] = useState(items[0]?.id);
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return undefined;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: "-20% 0px -70% 0px" },
    );
    items.forEach(({ id }) => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav className="toc" aria-label="Case study sections">
      <p>On this page</p>
      <ol>
        {items.map((item, i) => (
          <li key={item.id}>
            <a href={`#${item.id}`} aria-current={active === item.id ? "true" : undefined}>
              <span>{String(i + 1).padStart(2, "0")}</span>{item.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
