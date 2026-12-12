"use client";
import { useEffect, useRef, useState } from "react";
import { Globe, Menu, Phone, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import logo from "../assets/logo.png";
import styles from "./Navbar.module.css";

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
    <nav ref={headerRef} className={`${styles.navbar} ${isScrolled ? styles.scrolled : ""}`}>
      {navItems.map((item) => (
        <div key={item.id}>
          <a href={item.href} onClick={handleLinkClick}>{item.label}</a>
        </div>
      ))}
      <div className={styles.langSwitch}>
        <Globe size={16} />
        <button
          type="button"
          onClick={() => toggleLang("vi")}
          className="vi-lang"
          style={{ color: lang === "vi" ? "#990000" : "inherit" }}>VI</button>
        <span style={{ fontSize: 15 }}>/</span>
        <button
          type="button"
          onClick={() => toggleLang("en")}
          className="en-lang"
          style={{ color: lang === "en" ? "#990000" : "inherit" }}>EN</button>
      </div>
      <span>Hotline</span>
    </nav>
  );
}
