import Link from "next/link";
import { menu } from "@/content/site";
import { Container, buttonStyles } from "./ui";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/60 bg-ink/85 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" className="font-display text-xl font-semibold tracking-wide uppercase">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {menu.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm text-muted transition hover:text-white">
              {item.label}
            </Link>
          ))}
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
          <div className="absolute right-0 mt-3 w-60 rounded-2xl border border-line bg-panel p-3 shadow-2xl">
            {menu.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block rounded-lg px-3 py-2.5 text-muted hover:bg-line/50 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
            <Link href="/#contact" className={`${buttonStyles.primary} mt-2 w-full py-2.5 text-sm`}>
              Book a free consult
            </Link>
          </div>
        </MobileMenu>
      </Container>
    </header>
  );
}
