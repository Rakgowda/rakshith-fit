import Link from "next/link";
import { instagramHandle, menu, site } from "@/content/site";
import { Container, InstagramIcon, buttonStyles } from "./ui";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/60 bg-canvas/85 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" className="font-display text-xl font-semibold tracking-wide uppercase">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 whitespace-nowrap lg:flex">
          {menu.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="relative text-sm text-muted transition hover:text-fg after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-fg after:transition-transform after:duration-300 hover:after:scale-x-100"
            >
              {item.label}
            </Link>
          ))}
          {site.contact.instagram ? (
            <a
              href={site.contact.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram ${instagramHandle}`}
              title={`Instagram ${instagramHandle}`}
              className="-mx-2 flex size-9 items-center justify-center rounded-full text-muted transition hover:text-accent"
            >
              <InstagramIcon />
            </a>
          ) : null}
          <Link href="/#contact" className={`${buttonStyles.primary} px-5 py-2 text-sm`}>
            Free consult
          </Link>
        </nav>

        {/* Mobile menu: a <details> element, so it works even before JavaScript loads. */}
        <MobileMenu
          summary={
            <summary
              aria-label="Menu"
              className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-line"
            >
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path className="group-open:hidden" d="M4 7h16M4 12h16M4 17h16" />
                <path className="hidden group-open:block" d="M6 6l12 12M18 6L6 18" />
              </svg>
            </summary>
          }
        >
          <div className="absolute right-0 mt-3 w-60 rounded-2xl border border-line bg-surface p-3 shadow-[0_16px_40px_-16px_rgb(0_0_0/0.2)]">
            {menu.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block rounded-lg px-3 py-2.5 text-muted hover:bg-subtle hover:text-fg"
              >
                {item.label}
              </Link>
            ))}
            {site.contact.instagram ? (
              <a
                href={site.contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-muted hover:bg-subtle hover:text-fg"
              >
                <InstagramIcon className="size-4" />
                Instagram
              </a>
            ) : null}
            <Link href="/#contact" className={`${buttonStyles.primary} mt-2 w-full py-2.5 text-sm`}>
              Book a free consult
            </Link>
          </div>
        </MobileMenu>
      </Container>
    </header>
  );
}
