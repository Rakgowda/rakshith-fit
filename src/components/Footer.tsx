import Link from "next/link";
import { menu, site } from "@/content/site";
import { Container } from "./ui";
import { Logo } from "./Logo";
import { InstallAppButton } from "./InstallApp";

export function Footer() {
  const socials = [
    { label: "Instagram", href: site.contact.instagram },
    { label: "YouTube", href: site.contact.youtube },
    { label: "WhatsApp", href: `https://wa.me/${site.contact.whatsapp}` },
  ].filter((s) => s.href);

  return (
    <footer className="border-t border-line bg-subtle">
      <Container className="flex flex-col gap-8 py-12 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <p className="font-display text-xl font-semibold tracking-wide uppercase">
            <Logo />
          </p>
          <p className="mt-3 text-sm text-muted">{site.tagline}</p>
          <InstallAppButton />
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
          {menu.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-fg">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex gap-4 text-sm">
          {socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-accent">
              {s.label}
            </a>
          ))}
        </div>
      </Container>
      <Container className="border-t border-line py-6 text-xs text-muted">
        © {new Date().getFullYear()} {site.brand}. All rights reserved.
      </Container>
    </footer>
  );
}
