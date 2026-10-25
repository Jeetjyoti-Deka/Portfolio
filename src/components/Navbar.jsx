import { useEffect, useState } from "react";
import { NAV_LINKS, PROFILE } from "../lib/constants";
import { cn } from "@/lib/utils";
import Clock from "./Clock";
import ThemeToggle from "./ThemeToggle";
import MobileNav from "./MobileNav";

// Tracks which section is under the top third of the viewport.
const useActiveSection = (ids) => {
  const [active, setActive] = useState(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-30% 0px -65% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids]);

  return active;
};

const SECTION_IDS = NAV_LINKS.map((link) => link.route.slice(1));

const Navbar = () => {
  const active = useActiveSection(SECTION_IDS);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled
          ? "bg-paper/85 backdrop-blur-md border-b border-rule"
          : "border-b border-transparent",
      )}
    >
      <nav className="page flex h-16 items-center justify-between gap-6">
        <a href="#top" className="flex items-baseline gap-3">
          <span className="font-semibold tracking-tight">{PROFILE.name}</span>
          <span className="hidden md:inline label">Backend · Go</span>
        </a>

        <div className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => {
            const isActive = active === link.route.slice(1);
            return (
              <a
                key={link.route}
                href={link.route}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "relative text-sm transition-colors",
                  isActive ? "text-ink" : "text-muted hover:text-ink",
                )}
              >
                {link.label}
                <span
                  className={cn(
                    "absolute -bottom-1 left-0 h-px bg-accent transition-all duration-300",
                    isActive ? "w-full" : "w-0",
                  )}
                />
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-5">
          <span className="hidden sm:inline">
            <Clock />
          </span>
          <ThemeToggle />
          <MobileNav active={active} />
        </div>
      </nav>
    </header>
  );
};
export default Navbar;
