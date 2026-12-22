
import { useState } from "react";
import {
  Sun,
  Moon,
  ArrowUpRight,
  Menu,
  X
} from "lucide-react";

export default function Navbar({ theme, toggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <a href="#home" className="brand" onClick={closeMenu}>
        AB<span>.</span>
      </a>

      <div
        id="portfolio-navigation"
        className={`nav-links ${menuOpen ? "active" : ""}`}
      >
        <a href="#about" onClick={closeMenu}>About</a>
        <a href="#work" onClick={closeMenu}>Work</a>
        <a href="#skills" onClick={closeMenu}>Skills</a>
        <a href="#resume" onClick={closeMenu}>Resume</a>
        <a href="#contact" onClick={closeMenu}>Contact</a>
      </div>

      <div className="nav-actions">
        <button
          type="button"
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label="Toggle colour theme"
        >
          {theme === "dark" ? <Sun /> : <Moon />}
        </button>

        <a className="nav-cta" href="#contact">
          Let's talk <ArrowUpRight size={16} />
        </a>

        <button
          type="button"
          className="mobile-menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="portfolio-navigation"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </nav>
  );
}
