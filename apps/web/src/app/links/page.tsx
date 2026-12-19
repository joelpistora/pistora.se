import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Links · Pistora",
};

const links = [
  { name: "capitalpidesign.se", href: "https://capitalpidesign.se/" },
  { name: "Öltorget", href: "https://oltorget.nu/" },
  { name: "Blog", href: "https://pistora.wordpress.com/" },
];

export default function Links() {
  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center gap-20 p-8 text-center">
      <h1 className="text-5xl">Links</h1>

      <nav aria-label="Links" className="flex w-full max-w-xs flex-col gap-3">
        {links.map((link) => (
          <a
            key={link.name}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded border border-foreground/20 px-2 py-4 text-sm uppercase tracking-wide transition hover:bg-foreground/10"
          >
            {link.name}
          </a>
        ))}
      </nav>
    </main>
  );
}
