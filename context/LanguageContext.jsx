"use client";
import { translations } from "@/data/translations";
import { createContext, useCallback, useContext, useMemo, useSyncExternalStore } from "react";

const LanguageContext = createContext(null);
const STORAGE_KEY = "site_lang";

function subscribe(callback) {
    window.addEventListener("storage", callback);
    window.addEventListener("site_lang_change", callback);
    return () => {
        window.removeEventListener("storage", callback);
        window.removeEventListener("site_lang_change", callback);
    };
}

function readLangFromDocument() {
    if (typeof document === "undefined") return "vi";
    const match = document.cookie.match(/(?:^|;\s*)site_lang=(vi|en)/);
    if (match?.[1]) return match[1];
    try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        return saved === "vi" || saved === "en" ? saved : "vi";
    } catch {
        return "vi";
    }
}

function getSnapshot() {
    return readLangFromDocument();
}

function getServerSnapshot() {
    return "vi";
}

export function LanguageProvider({ children, initialLang = "vi" }) {
    const storeLang = useSyncExternalStore(
        subscribe,
        getSnapshot,
        () => initialLang || getServerSnapshot()
    );

    const toggleLang = useCallback((selectedLang) => {
        if (selectedLang !== "vi" && selectedLang !== "en") return;
        document.cookie = `${STORAGE_KEY}=${selectedLang}; path=/; max-age=31536000; SameSite=Lax`;
        try {
            window.localStorage.setItem(STORAGE_KEY, selectedLang);
        } catch {
        }
        window.dispatchEvent(new Event("site_lang_change"));
    }, []);

    const lang = storeLang || initialLang || "vi";
    const t = translations[lang] ?? translations.vi;

    const value = useMemo(() => ({ lang, toggleLang, t }), [lang, toggleLang, t]);

    return (
        <LanguageContext.Provider value={value}>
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