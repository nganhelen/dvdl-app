"use client";
import { Globe } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function Navbar() {
  const { lang, toggleLang, t } = useLanguage();

  return (
    <nav className="navbar">
      <div className="nav-links">
        <a className="text-link" href="#hero-section">{t.nav.home}</a>
        <a className="text-link" href="#about">{t.nav.about}</a>
        <a className="text-link" href="#service">{t.nav.services}</a>
        <a className="text-link" href="#fleet">{t.nav.fleet}</a>
        <a className="text-link" href="#route">{t.nav.routes}</a>
        <a className="text-link" href="#contact">Liên hệ</a>
      </div>

      {/* VI / EN Switcher */}
      <div className="lang-switch">
        <Globe size={16} />
        <button type="button" onClick={() => toggleLang("vi")} className="vi-lang">VI</button>
        <span>/</span>
        <button type="button" onClick={() => toggleLang("en")} className="en-lang">EN</button>
      </div>
      <span>Hotline</span>
    </nav>
  )
}
