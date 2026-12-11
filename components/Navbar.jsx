"use client";
import { useEffect, useRef, useState } from "react";
import { Globe, Menu, Phone, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import logo from "../assets/logo.png";

export default function Navbar({ isScrolled = false }) {
  const { lang, toggleLang, t } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const headerRef = useRef(null);

  const navItems = [
    { label: t.nav.home, href: "#hero-section" },
    { label: t.nav.about, href: "#about" },
    { label: t.nav.service, href: "#service" },
    { label: t.nav.fleet, href: "#fleet" },
    { label: t.nav.route, href: "#route" },
    { label: t.nav.contact, href: "#contact" },
  ];

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    const handleClickOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setIsMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("resize", handleResize);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <header ref={headerRef} className="site-header">
      <nav
        className={`site-nav ${isScrolled ? "is-scrolled" : ""} ${isMenuOpen ? "is-menu-open" : ""}`}
        aria-label="Main navigation"
      >
        <a
          href="#hero-section"
          className="nav-logo-link"
          aria-label={t.nav.home}
          onClick={handleLinkClick}
        >
          <img src={logo.src} alt="Thúy Hằng Travel" className="nav-logo" />
        </a>

        <div className="nav-links">
          {navItems.map(({ label, href }) => (
            <a className="text-link" href={href} key={href}>
              {label}
            </a>
          ))}
        </div>

        <div className="nav-actions">
          <div className="lang-switch" role="group" aria-label="Language switcher">
            <Globe size={15} aria-hidden="true" />
            <button
              type="button"
              onClick={() => toggleLang("vi")}
              className={`vi-lang ${lang === "vi" ? "is-active" : ""}`}
              aria-pressed={lang === "vi"}
            >
              VI
            </button>
            <span className="lang-divider" aria-hidden="true">/</span>
            <button
              type="button"
              onClick={() => toggleLang("en")}
              className={`en-lang ${lang === "en" ? "is-active" : ""}`}
              aria-pressed={lang === "en"}
            >
              EN
            </button>
          </div>

          <a className="text-link nav-hotline" href="#contact" onClick={handleLinkClick}>
            <Phone size={13} aria-hidden="true" />
            <span>Hotline</span>
          </a>

          <button
            type="button"
            className="nav-menu-toggle"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav-dropdown"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-nav-dropdown"
        className={`nav-mobile-dropdown ${isMenuOpen ? "is-open" : ""} ${isScrolled ? "is-scrolled" : ""}`}
        aria-hidden={!isMenuOpen}
      >
        <div className="nav-mobile-links">
          {navItems.map(({ label, href }) => (
            <a
              className="nav-mobile-link"
              href={href}
              key={href}
              tabIndex={isMenuOpen ? 0 : -1}
              onClick={handleLinkClick}
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
