import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/content/site";
import Menu from "./Menu";
import NavLinks from "./NavLinks";
import ThemeToggle from "./ThemeToggle";

// Desktop shows the links, theme switch and command palette (passed as children). Smaller screens get a full-screen menu.
export default function Header({ children }: { children: ReactNode }) {
  return (
    <header className="sticky top-0 z-40 border-b border-rule backdrop-blur-md" style={{ background: "color-mix(in srgb, var(--paper) 94%, transparent)" }}>
      <div className="page flex h-14 items-center justify-between gap-6">
        <Link href="/" className="group flex min-h-11 items-center gap-3 font-medium tracking-tight">
          <span aria-hidden="true" className="grid h-7 w-7 place-items-center rounded-sm bg-ink font-mono text-[11px] font-medium text-paper transition-colors duration-fast group-hover:bg-signal group-hover:text-on-signal">
            JK
          </span>
          {site.name}
        </Link>
        <nav aria-label="Main" className="hidden lg:block"><NavLinks /></nav>
        <div className="flex items-center gap-2">
          <ThemeToggle className="hidden lg:flex" />
          {children}
          <Menu />
        </div>
      </div>
    </header>
  );
}
