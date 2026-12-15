"use client";
import styles from "./Footer.module.css";
import { useLanguage } from "@/context/LanguageContext"
import {
    Mail,
    MapPin,
    Phone,
} from 'lucide-react';
import { siteConfig } from "@/data/siteConfig";

export default function Footer() {
    const { t } = useLanguage();
    const NAVITEMS = [
        [t.nav.home, '#hero-section'],
        [t.nav.about, '#about'],
        [t.nav.service, '#service'],
        [t.nav.fleet, '#fleet'],
        [t.nav.route, '#route'],
        [t.nav.contact, '#contact'],
    ];

    return (
        <footer className={styles.footer}>
            <div className={styles.footerBrand}>
                <p>{t.footer.companyName}</p>
                <span>{t.footer.slogan}</span>
            </div>
            <div className={styles.footerMain}>
                <div>
                    <p className={styles.footerLabel}>{t.footer.exploreLabel}</p>
                    {NAVITEMS.slice(0, 5).map(([label, href]) => <a href={href} key={href}>{label}</a>)}
                </div>
                <div>
                    <p className={styles.footerLabel}>{t.footer.connectLabel}</p>
                    <a href={`tel:${siteConfig.phone}`}><Phone size={16} /> {siteConfig.phoneDisplay}</a>
                    <a href={`mailto:${siteConfig.email}`}><Mail size={16} /> {siteConfig.email}</a>
                    <a
                        href="https://maps.app.goo.gl/1ag2zbNWnXMj4SPB7"
                        target="_blank"
                        rel="noopener noreferrer"
                    ><MapPin size={16} />
                        {t.footer.address}
                    </a>
                </div>
            </div>
            <div className={styles.footerBottom}>
                <span>{t.footer.copyright}</span>
                <span>{t.footer.taxId}</span>
                <a href="#hero-section">{t.footer.backToTop}</a>
            </div>
        </footer>)
};