"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/brand/Logo";
import { Icon } from "@/components/ui/Icon";
import { COMPANY } from "@/lib/content";
type Menu = {
  label: string;
  href: string;
  links: { label: string; href: string }[];
};
export function Header({ menus }: { menus: Menu[] }) {
  const [mobile, setMobile] = useState(false);
  const [open, setOpen] = useState("");
  const head = useRef<HTMLElement>(null),
    toggle = useRef<HTMLButtonElement>(null);
  const path = usePathname();
  function close() {
    setOpen("");
    setMobile(false);
  }
  useEffect(close, [path]);
  useEffect(() => {
    const away = (e: Event) => {
      if (!head.current?.contains(e.target as Node)) close();
    };
    const resize = () => {
      if (matchMedia("(min-width: 1150px)").matches) close();
    };
    document.addEventListener("pointerdown", away);
    document.addEventListener("focusin", away);
    window.addEventListener("resize", resize);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("focusin", away);
      window.removeEventListener("resize", resize);
    };
  }, []);
  useEffect(() => {
    if (mobile) document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobile]);
  return (
    <>
      <div
        className="utility"
        role="region"
        aria-label="Company and contact links"
      >
        <div className="container-x">
          <a href={COMPANY.phoneHref}>
            <Icon name="phone" size={15} />
            {COMPANY.phone}
          </a>
          <a href={"mailto:" + COMPANY.email}>
            <Icon name="mail" size={15} />
            {COMPANY.email}
          </a>
          <Link prefetch={false} href="/about">
            About us
          </Link>
          <Link prefetch={false} href="/case-studies">
            Case studies
          </Link>
          <Link prefetch={false} href="/contact">
            Contact
          </Link>
        </div>
      </div>
      <header
        ref={head}
        className="mast"
        onKeyDown={(e) => {
          if (e.key !== "Escape") return;
          if (open) {
            document.getElementById("button" + open)?.focus();
            setOpen("");
          } else if (mobile) {
            close();
            toggle.current?.focus();
          }
        }}
      >
        <div className="container-x">
          <Link prefetch={false} href="/" className="identity" onClick={close}>
            <Logo tone="dark" markSize={48} />
          </Link>
          <button
            className="burger"
            ref={toggle}
            aria-label={mobile ? "Close menu" : "Open menu"}
            aria-expanded={mobile}
            aria-controls="mobile-menu"
            onClick={() => {
              setOpen("");
              setMobile(!mobile);
            }}
          >
            <Icon name={mobile ? "x" : "menu"} />
          </button>
          <nav
            id="mobile-menu"
            aria-label="Primary"
            className={mobile ? "expanded" : ""}
            onClick={(e) => {
              if ((e.target as Element).closest("a")) close();
            }}
          >
            <Link
              prefetch={false}
              href="/"
              aria-current={path === "/" ? "page" : undefined}
            >
              Home
            </Link>
            {menus.map(({ label, href, links }) => (
              <div
                key={href}
                className="navgroup"
                onBlur={(e) => {
                  if (
                    !e.currentTarget.contains(e.relatedTarget) &&
                    open === href
                  )
                    setOpen("");
                }}
              >
                <Link
                  prefetch={false}
                  href={href}
                  aria-current={path === href ? "page" : undefined}
                >
                  {label}
                </Link>
                <button
                  id={"button" + href}
                  aria-label={label + " menu"}
                  aria-controls={"links" + href}
                  aria-expanded={open === href}
                  onClick={() => setOpen(open === href ? "" : href)}
                >
                  <svg width="13" height="8" aria-hidden="true">
                    <path
                      d="M1 1l5.5 5.5L12 1"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                    />
                  </svg>
                </button>
                <div
                  className="drop"
                  hidden={open !== href}
                  id={"links" + href}
                >
                  {links.map((l) => (
                    <a key={l.href} href={l.href}>
                      {l.label}
                    </a>
                  ))}
                </div>
              </div>
            ))}
            <Link
              prefetch={false}
              href="/live-demos"
              aria-current={path === "/live-demos" ? "page" : undefined}
            >
              Live Demos
            </Link>
            <Link prefetch={false} href="/resources">
              Resources
            </Link>
            <Link className="smallnav" prefetch={false} href="/about">
              About us
            </Link>
            <Link className="smallnav" prefetch={false} href="/case-studies">
              Case studies
            </Link>
            <Link prefetch={false} href="/contact">
              Contact
            </Link>
            <a className="smallnav" href={COMPANY.phoneHref}>
              {COMPANY.phone}
            </a>
            <Link prefetch={false} href="/contact" className="action light">
              Book a free audit <Icon name="arrow-right" size={18} />
            </Link>
          </nav>
        </div>
      </header>
    </>
  );
}
