"use client";
import { translations } from "@/data/translations";
import { createContext, useContext, useSyncExternalStore } from "react";

const LanguageContext = createContext(null);
const STORAGE_KEY = "site_lang";

function subscribe(callback) {
    window.addEventListener("storage", callback);
    return () => window.removeEventListener("storage", callback);
}

function getSnapshot() {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === "vi" || saved === "en" ? saved : "vi";
}

function getServerSnapshot() {
    return "vi";
}
export function LanguageProvider({ children }) {
    const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

    const toggleLang = (selectedLang) => {
        if (selectedLang !== "vi" && selectedLang !== "en") return;
        window.localStorage.setItem(STORAGE_KEY, selectedLang);
        window.dispatchEvent(new Event("storage"));
    };

    const t = translations[lang] ?? translations.vi;

    return (
        <LanguageContext.Provider value={{ lang, toggleLang, t }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const ctx = useContext(LanguageContext);
    if (!ctx) {
        throw new Error("useLanguage must be used within a LanguageProvider");
    }
    return ctx;
}