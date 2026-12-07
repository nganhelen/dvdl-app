"use client";
import { translations } from "@/data/translations";
import { createContext, useContext, useState, useEffect } from "react";

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
    const [lang, setLang] = useState("vi");

    useEffect(() => {
        const savedLang = localStorage.getItem("site_lang");
        if (savedLang === "vi" || savedLang === "en") {
            setLang(savedLang);
        }
    }, []);

    const toggleLang = (selectedLang) => {
        setLang(selectedLang);
        localStorage.setItem("site_lang", selectedLang);
    }

    const t = translations[lang];

    return (
        <LanguageContext.Provider value={{ lang, toggleLang, t }}>{children}</LanguageContext.Provider>
    );
}

export function useLanguage() {
    return useContext(LanguageContext);
}