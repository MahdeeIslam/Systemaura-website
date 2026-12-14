import { menus } from "@/lib/navigation";
import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { Icon } from "@/components/ui/Icon";
import { NAV, COMPANY } from "@/lib/content";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy text-white">
      {/* Link columns */}
      <div className="container-x grid grid-cols-2 gap-10 py-14 lg:grid-cols-5">
        <div className="col-span-2 lg:col-span-1">
          <Logo idSuffix="footer" markSize={40} tone="dark" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
            Custom software, websites and business automation for teams in
            Melbourne and across Australia.
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-white/70">
            Explore
          </h2>
          <ul className="mt-4 space-y-3">
            {[
              ...NAV,
              { href: "/solutions", label: "Business solutions" },
              { href: "/resources", label: "Resources" },
              { href: "/privacy", label: "Privacy and terms" },
            ].map((item) => (
              <li key={item.href}>
                <Link
                  prefetch={false}
                  href={item.href}
                  className="text-sm text-white/75 transition-colors hover:text-copper-light"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          {menus.slice(0, 2).map((m) => (
            <nav className="footnav" key={m.href} aria-label={m.label}>
              {groupLinks(m)}
            </nav>
          ))}
        </div>
        <nav className="footnav" aria-label="Industries">
          {groupLinks(menus[2])}
        </nav>
        <div className="col-span-2 min-w-0 break-words lg:col-span-1">
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-white/70">
            Get in touch
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-white/75">
            <li className="flex items-center gap-2.5">
              <Icon name="mail" size={16} className="text-copper-light" />
              <a
                href={`mailto:${COMPANY.email}`}
                className="min-w-0 [overflow-wrap:anywhere] transition-colors hover:text-copper-light"
              >
                {COMPANY.email}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Icon name="phone" size={16} className="text-copper-light" />
              <a
                href={COMPANY.phoneHref}
                className="min-w-0 [overflow-wrap:anywhere] transition-colors hover:text-copper-light"
              >
                {COMPANY.phone}
              </a>
            </li>
            <li className="flex items-center gap-2.5 text-white/60">
              <Icon name="building" size={16} className="text-copper-light" />
              Based in {COMPANY.location}
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-6 text-xs text-white/50 sm:flex-row">
          <p>
            © {year} {COMPANY.name}. All rights reserved.
          </p>
          <p>Better operations, less manual work, more profits.</p>
        </div>
      </div>
    </footer>
  );
}

function groupLinks(m: (typeof menus)[number]) {
  return (
    <>
      <h2>{m.label}</h2>
      {m.links.map((l) => (
        <Link key={l.href} prefetch={false} href={l.href}>
          {l.label}
        </Link>
      ))}
    </>
  );
}
