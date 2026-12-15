"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, Moon, Sun, X, Search } from "lucide-react";
import { useTheme } from "next-themes";
import { CommandPalette } from "@/components/CommandPalette";

const sections = [
  ["hero", "Home"], ["about", "About"], ["projects", "Projects"],
  ["skills", "Skills"], ["blog", "Blog"], ["contact", "Contact"],
];

const pageRoutes = {
  hero: "/",
  about: "/about",
  projects: "/projects",
  skills: "/#skills",
  blog: "/blog",
  contact: "/contact",
};

export function Navbar({ profile }) {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [hash, setHash] = useState("");
  const menuButton = useRef(null);
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const readHash = () => setHash(window.location.hash.slice(1));
    readHash();
    window.addEventListener("hashchange", readHash);
    return () => window.removeEventListener("hashchange", readHash);
  }, [pathname]);

  const isDark = mounted && resolvedTheme === "dark";
  const active = pathname === "/" ? (hash === "skills" ? "skills" : "hero") : pathname.split("/")[1];

  function closeMenuOnEscape(event) {
    if (event.key !== "Escape" || !menuOpen) return;
    setMenuOpen(false);
    menuButton.current?.focus();
  }

  return (
    <>
      <a className="portfolio-skip" href="#portfolio-main">Skip to content</a>
      <header className="portfolio-header" onKeyDown={closeMenuOnEscape}>
        <div className="portfolio-shell portfolio-header-inner">
          <Link className="portfolio-brand" href="/" onClick={() => setMenuOpen(false)}>
            <span className="portfolio-mark" aria-hidden="true"><span>B</span>D</span>
            <span>{profile.name || "Birendra Singh Dhami"}</span>
          </Link>
          <nav className="portfolio-nav" id="portfolio-navigation" aria-label="Main navigation" data-open={menuOpen}>
            {sections.map(([id, label]) => (
              <Link key={id} href={pageRoutes[id]}
                aria-current={active === id ? (pageRoutes[id] === pathname ? "page" : "location") : undefined}
                onClick={() => {
                  if (pathname === "/") setHash(id === "skills" ? "skills" : "");
                  setMenuOpen(false);
                }}>
                {label}
              </Link>
            ))}
          </nav>
          <div className="portfolio-header-actions">
            {/* Quick Command Palette Button */}
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="portfolio-icon"
              aria-label="Search and quick actions"
              aria-keyshortcuts="Control+K Meta+K"
              aria-haspopup="dialog"
              title="Search and quick actions (Ctrl+K / Cmd+K)"
            >
              <Search size={17} aria-hidden="true" />
            </button>

            <button className="portfolio-icon portfolio-theme" type="button" disabled={!mounted}
              aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
              onClick={() => setTheme(isDark ? "light" : "dark")}>
              {isDark ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
            </button>
            <Link className="portfolio-talk" href="/contact" onClick={() => setMenuOpen(false)}>
              <span className="portfolio-hire-dot" aria-hidden="true" />
              Hire Me <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <button ref={menuButton} className="portfolio-icon portfolio-menu" type="button" aria-controls="portfolio-navigation"
              aria-expanded={menuOpen} aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {/* Global Command Palette */}
      <CommandPalette profile={profile} open={paletteOpen} setOpen={setPaletteOpen} />
    </>
  );
}
