import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PI hub · Pistora",
};

// Every app runs on the Raspberry Pi (repo pistora-homelab) and has its own
// login there. This page is public and only holds links.
// An app without an href shows as a disabled button.
const apps: { name: string; href?: string }[] = [
  { name: "Photos", href: "https://photos.pistora.se" },
  { name: "Files", href: "https://files.pistora.se" },
  { name: "Status", href: "https://status.pistora.se" },
  { name: "AdGuard", href: "https://adblock.pistora.se" },
  { name: "LED" }, // not built yet; will be https://led.pistora.se
  { name: "Docker", href: "https://docker.pistora.se" },
  // Authelia: the one login for the apps above.
  { name: "Admin", href: "https://auth.pistora.se" },
];

export default function Hub() {
  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center gap-20 p-8 text-center">
      <h1 className="text-5xl">PI hub</h1>

      <nav aria-label="Apps" className="grid w-full max-w-xs grid-cols-2 gap-3">
        {apps.map((app) =>
          app.href ? (
            <a
              key={app.name}
              href={app.href}
              target="_blank"
              rel="noopener noreferrer"
              className="last:odd:col-span-2 rounded border border-foreground/20 px-2 py-4 text-sm uppercase tracking-wide transition hover:bg-foreground/10"
            >
              {app.name}
            </a>
          ) : (
            <button
              key={app.name}
              type="button"
              disabled
              className="last:odd:col-span-2 cursor-not-allowed rounded border border-foreground/20 px-2 py-4 text-sm uppercase tracking-wide opacity-40"
            >
              {app.name}
            </button>
          ),
        )}
      </nav>
    </main>
  );
}
