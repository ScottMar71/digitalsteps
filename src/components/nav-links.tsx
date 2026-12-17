"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { links, nav } from "@/content/site";

function isCurrent(path: string, href: string) {
  return path === href || path.startsWith(`${href}/`);
}

export function NavLinks() {
  const path = usePathname();

  return (
    <nav className="nav-desktop" aria-label="Primary">
      {nav.map((item) => (
        <Link key={item.href} href={item.href} aria-current={isCurrent(path, item.href) ? "page" : undefined}>
          {item.label}
        </Link>
      ))}
      <Link href={links.rateCard} className="button nav-cta">
        Request Rate Card
      </Link>
    </nav>
  );
}

export function MobileNav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [path]);

  useEffect(() => {
    if (!open) return;

    const main = document.getElementById("main");
    const footer = document.querySelector("footer");
    main?.setAttribute("inert", "");
    footer?.setAttribute("inert", "");
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const sheet = sheetRef.current;
    const links = sheet ? Array.from(sheet.querySelectorAll<HTMLElement>("a")) : [];
    const focusable = [buttonRef.current, ...links].filter((node): node is HTMLElement => node !== null);
    (focusable[1] ?? focusable[0])?.focus();

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
        return;
      }
      if (event.key !== "Tab" || focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      main?.removeAttribute("inert");
      footer?.removeAttribute("inert");
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <div className="nav-mobile">
      <button
        ref={buttonRef}
        type="button"
        className="menu-button"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? "Close" : "Menu"}
      </button>
      {open && mounted
        ? createPortal(
            <div ref={sheetRef} id={menuId} className="nav-sheet" role="dialog" aria-modal="true" aria-label="Menu">
              <nav aria-label="Primary">
                <Link href="/" aria-current={path === "/" ? "page" : undefined}>
                  Home
                </Link>
                {nav.map((item) => (
                  <Link key={item.href} href={item.href} aria-current={isCurrent(path, item.href) ? "page" : undefined}>
                    {item.label}
                  </Link>
                ))}
                <Link href={links.rateCard} className="button">
                  Request Rate Card
                </Link>
              </nav>
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}
