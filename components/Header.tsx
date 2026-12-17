import { profile } from "@/lib/profile";
import { ThemeToggle } from "@/components/ThemeToggle";

const navItems = [
  { href: "#projects", label: "Projects" },
  { href: "#process", label: "How I work" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
] as const;

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur supports-[backdrop-filter]:bg-bg/75">
      <div className="mx-auto flex h-14 w-full max-w-container items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="inline-flex min-h-11 items-center font-display text-lg font-semibold tracking-tight active:opacity-70"
        >
          {profile.name}
        </a>

        <div className="flex items-center gap-2">
          <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="inline-flex min-h-11 select-none items-center rounded-md px-3 text-sm text-muted transition-colors hover:text-fg active:bg-accent-soft active:text-fg"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <ThemeToggle />
          <a href="#contact" className="btn btn-primary btn-sm ml-1 hidden sm:inline-flex">
            Contact
          </a>
        </div>
      </div>
    </header>
  );
}