"use client";
import { useRef, useState } from "react";
import { Globe, Menu, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./Navbar.module.css";
import { siteConfig } from "@/data/siteConfig";

export default function Navbar({ isScrolled = false }) {
  const { lang, toggleLang, t } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const headerRef = useRef(null);

  const navItems = [
    { id: "home", label: t.nav.home, href: "#hero-section" },
    { id: "about", label: t.nav.about, href: "#about" },
    { id: "service", label: t.nav.service, href: "#service" },
    { id: "fleet", label: t.nav.fleet, href: "#fleet" },
    { id: "route", label: t.nav.route, href: "#route" },
    { id: "contact", label: t.nav.contact, href: "#contact" },
  ];

  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav
      ref={headerRef}
      aria-label="Main navigation"
      className={`${styles.navbar} ${isScrolled ? styles.scrolled : ""}`}
    >
      <button
        type="button"
        className={styles.menuToggle}
        onClick={() => setIsMenuOpen((prev) => !prev)}
        aria-expanded={isMenuOpen}
        aria-controls="primary-nav-links"
        aria-label={isMenuOpen ? "Close menu" : "Open menu"}
      >
        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>
      <div
        id="primary-nav-links"
        className={`${styles.navLinks} ${isMenuOpen ? styles.open : ""}`}
      >
        {navItems.map((item) => (
          <a key={item.id} href={item.href} onClick={handleLinkClick}>{item.label}</a>
        ))}
        <div className={styles.langSwitch} role="group" aria-label="Language switch">
          <Globe size={16} />
          <button
            type="button"
            className={lang === "vi" ? styles.active : ""}
            onClick={() => { toggleLang("vi"); }}>VI</button>
          <span>/</span>
          <button
            type="button"
            className={lang === "en" ? styles.active : ""}
            onClick={() => { toggleLang("en"); }}
          >EN</button>
        </div>
        <a href={`tel:${siteConfig.phone}`} onClick={handleLinkClick}>Hotline</a>
      </div>
    </nav>
  );
}