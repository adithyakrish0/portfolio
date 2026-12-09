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
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-md supports-[backdrop-filter]:bg-bg/70">
      <div className="mx-auto flex h-16 w-full max-w-container items-center justify-between px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-2.5 font-semibold tracking-tight">
          <span
            aria-hidden="true"
            className="grid h-7 w-7 place-items-center rounded-md bg-accent text-[0.8rem] font-bold text-accent-ink"
          >
            A
          </span>
          <span className="text-[0.95rem]">{profile.name}</span>
        </a>

        <div className="flex items-center gap-1 sm:gap-2">
          <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-md px-3 py-2 text-sm text-muted transition-colors hover:bg-accent-soft hover:text-fg"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <ThemeToggle />
          <a href="#contact" className="btn btn-primary btn-sm ml-1 hidden sm:inline-flex">
            Contact me
          </a>
        </div>
      </div>
    </header>
  );
}
