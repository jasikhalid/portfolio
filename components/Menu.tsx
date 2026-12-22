"use client";

import { X } from "lucide-react";
import { useEffect, useRef } from "react";
import { contact, nav } from "@/content/site";
import ThemeToggle from "./ThemeToggle";

const quick = [
  { label: "Email", href: `mailto:${contact.email}` },
  { label: "WhatsApp", href: contact.whatsapp },
  { label: "LinkedIn", href: contact.linkedin },
  { label: "GitHub", href: contact.github },
  { label: "Résumé (PDF)", href: contact.resume },
];

// Full-screen menu for phones and tablets. A modal <dialog> gives the focus trap and Esc for free.
export default function Menu() {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();

  // The desktop header takes over at 1024px, so don't leave the menu open behind it.
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 1024px)");
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, []);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        aria-haspopup="dialog"
        className="flex min-h-11 items-center gap-3 rounded-sm bg-ink px-4 text-sm font-medium text-paper"
      >
        Menu
        <span aria-hidden="true" className="grid gap-[5px]"><span className="h-0.5 w-4 bg-paper" /><span className="h-0.5 w-4 bg-paper" /></span>
      </button>

      <dialog ref={dialog} aria-label="Menu" className="menu invert-tone m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto p-0">
        <div className="page flex min-h-full flex-col pb-8">
          <div className="flex h-14 items-center justify-between">
            <ThemeToggle className="-ml-3 px-3 text-sm">Theme</ThemeToggle>
            <button type="button" onClick={close} className="flex min-h-11 items-center gap-2 rounded-sm bg-ink px-4 text-sm font-medium text-paper">
              Close <X size={18} aria-hidden="true" />
            </button>
          </div>
          <nav aria-label="Menu" className="my-auto py-8">
            <ul className="border-t border-rule">
              {nav.map((item, i) => (
                <li key={item.href} className="menu-item border-b border-rule" style={{ "--d": `${80 + i * 50}ms` } as React.CSSProperties}>
                  <a href={item.href} onClick={close} className="flex items-baseline justify-between py-3 text-[clamp(2.25rem,11vw,4rem)] font-semibold leading-tight tracking-[-0.04em] hover:text-signal">
                    {item.label}
                    <span className="font-mono text-sm font-normal tracking-normal text-signal">{item.code}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <ul className="flex flex-wrap gap-x-6">
            {quick.map((link) => (
              <li key={link.label}><a href={link.href} className="flex min-h-11 items-center"><span className="link">{link.label}</span></a></li>
            ))}
          </ul>
        </div>
      </dialog>
    </div>
  );
}
