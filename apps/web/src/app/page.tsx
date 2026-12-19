import Link from "next/link";

const pages = [
  { name: "PI hub", href: "/hub" },
  { name: "Links", href: "/links" },
];

const footer = [
  { name: "joel@pistora.se", href: "mailto:joel@pistora.se" },
  { name: "joel.pistora.se", href: "https://joel.pistora.se" },
  { name: "nils@pistora.se", href: "mailto:nils@pistora.se" },
];

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col items-center p-8 text-center">
      <div className="flex w-full flex-1 flex-col items-center justify-center gap-20">
        <h1 className="text-5xl">Pistora.se</h1>

        <nav aria-label="Pages" className="flex w-full max-w-xs flex-col gap-3">
          {pages.map((page) => (
            <Link
              key={page.name}
              href={page.href}
              target="_blank"
              className="rounded bg-accent px-5 py-2.5 text-sm uppercase tracking-wide text-accent-foreground transition hover:opacity-90"
            >
              {page.name}
            </Link>
          ))}
        </nav>
      </div>

      <footer className="flex flex-col items-center gap-x-2 gap-y-1 pb-4 text-sm text-foreground/60 sm:flex-row">
        {footer.map((link, i) => (
          <span key={link.name} className="flex gap-x-2">
            {i > 0 && (
              <span aria-hidden className="hidden sm:inline">
                ·
              </span>
            )}
            <a
              href={link.href}
              target={link.href.startsWith("https:") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="hover:text-accent hover:underline"
            >
              {link.name}
            </a>
          </span>
        ))}
      </footer>
    </main>
  );
}
