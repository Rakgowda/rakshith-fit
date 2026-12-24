import Link from "next/link";
import { instagramHandle, site } from "@/content/site";
import { localeHref, localeNames, locales, type Content, type Locale } from "@/content/i18n";
import { languageHref, menuFor } from "./menu";
import { CheckIcon, Container, InstagramIcon, buttonStyles } from "./ui";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";

function GlobeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
      className="size-4 shrink-0"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3Z" />
    </svg>
  );
}

/**
 * Links to this page in each language. `data-set-lang` remembers the choice
 * (see the script in RootShell), so English pages open in it next time.
 */
function LanguageLinks({
  lang,
  path,
  className,
  itemClassName,
}: {
  lang: Locale;
  path: string;
  className: string;
  itemClassName: (on: boolean) => string;
}) {
  return (
    <div className={className}>
      {locales.map((l) => (
        <a
          key={l}
          href={languageHref(l, path)}
          hrefLang={l}
          lang={l}
          data-set-lang={l}
          aria-current={l === lang ? "true" : undefined}
          className={itemClassName(l === lang)}
        >
          {localeNames[l]}
          {l === lang ? <CheckIcon className="size-4 text-accent" /> : null}
        </a>
      ))}
    </div>
  );
}

export function Navbar({ c, lang, path }: { c: Content; lang: Locale; path: string }) {
  const menu = menuFor(c, lang);
  const home = localeHref(lang, "/");
  const contact = localeHref(lang, "/#contact");
  return (
    <header className="sticky top-0 z-50 border-b border-line/60 bg-canvas/85 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link href={home} className="font-display text-xl font-semibold tracking-wide uppercase">
          <Logo />
        </Link>

        <nav aria-label={c.ui.nav.main} className="hidden items-center gap-7 whitespace-nowrap lg:flex">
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
        </nav>

        <div className="flex items-center gap-1 min-[360px]:gap-2">
          {/* Language menu, on every screen size. */}
          <MobileMenu
            className="group relative"
            summary={
              <summary
                aria-label={c.ui.nav.language}
                title={c.ui.nav.language}
                className="flex h-10 min-w-10 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-line px-2.5 text-sm text-muted transition hover:border-fg hover:text-fg sm:px-3"
              >
                <GlobeIcon />
                <span lang={lang} className="hidden sm:inline">
                  {lang === "en" ? "EN" : localeNames[lang]}
                </span>
              </summary>
            }
          >
            <LanguageLinks
              lang={lang}
              path={path}
              className="absolute right-0 z-10 mt-3 w-44 rounded-2xl border border-line bg-surface p-2 shadow-[0_16px_40px_-16px_rgb(0_0_0/0.2)]"
              itemClassName={(on) =>
                `flex items-center justify-between rounded-lg px-3 py-2.5 ${on ? "font-semibold text-fg" : "text-muted hover:bg-subtle hover:text-fg"}`
              }
            />
          </MobileMenu>

          <Link href={contact} className={`${buttonStyles.primary} px-4 py-2 text-sm sm:px-5`}>
            {c.ui.nav.freeConsult}
          </Link>

          {/* Phone and tablet menu: a <details> element, so it works even before JavaScript loads. */}
          <MobileMenu
            className="group relative lg:hidden"
            summary={
              <summary
                aria-label={c.ui.nav.menu}
                className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-line"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="size-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path className="group-open:hidden" d="M4 7h16M4 12h16M4 17h16" />
                  <path className="hidden group-open:block" d="M6 6l12 12M18 6L6 18" />
                </svg>
              </summary>
            }
          >
            <div className="absolute right-0 mt-3 w-64 rounded-2xl border border-line bg-surface p-3 shadow-[0_16px_40px_-16px_rgb(0_0_0/0.2)]">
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
              <Link href={contact} className={`${buttonStyles.primary} mt-2 w-full py-2.5 text-sm`}>
                {c.ui.nav.bookConsult}
              </Link>
            </div>
          </MobileMenu>
        </div>
      </Container>
    </header>
  );
}
