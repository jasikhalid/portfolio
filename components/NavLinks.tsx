"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/content/site";

// Header links, with the section currently on screen marked.
export default function NavLinks() {
  const path = usePathname();
  const [active, setActive] = useState("");

  useEffect(() => {
    setActive("");
    const sections = nav.flatMap((item) => document.getElementById(item.href.slice(2)) ?? []);
    if (!sections.length) return;
    const inView = new Set<string>();
    // A one-pixel band just above the middle of the window: at most one section crosses it at a time.
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? inView.add(e.target.id) : inView.delete(e.target.id)));
        setActive([...inView][0] ?? "");
      },
      { rootMargin: "-45% 0px -54.9% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [path]);

  return (
    <ul className="flex items-center">
      {nav.map((item) => {
        const on = active === item.href.slice(2);
        return (
          <li key={item.href}>
            <a
              href={item.href}
              aria-current={on ? "location" : undefined}
              className={`group relative flex min-h-11 items-center gap-1.5 px-3 text-sm transition-colors duration-fast hover:text-ink ${on ? "text-ink" : "text-muted"}`}
            >
              <span className={`font-mono text-[11px] transition-colors duration-fast group-hover:text-signal ${on ? "text-signal" : ""}`}>{item.code}</span>
              {item.label}
              <span aria-hidden="true" className={`absolute inset-x-3 bottom-1.5 h-0.5 origin-left bg-signal transition-transform duration-base ease-out ${on ? "scale-x-100" : "scale-x-0"}`} />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
