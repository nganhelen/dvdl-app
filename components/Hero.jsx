"use client";
import styles from "./Hero.module.css";
import { useLanguage } from "@/context/LanguageContext"
import logo from "@/assets/logo.png";
import heroImg from "@/assets/hero.jpg";
import Navbar from "@/components/Navbar";
import { ArrowRight, Phone } from 'lucide-react';
import { siteConfig } from "@/data/siteConfig";
import Image from "next/image";

export default function Hero() {
    const { t } = useLanguage();

    return (
        <div className={styles.heroSection} id="hero-section">
            <Navbar />
            <Image src={logo} alt="Logo" className={styles.heroLogo} />
            <Image src={heroImg} alt="Hero banner" className={styles.heroImg} loading="eager" />
            <div className={styles.heroContent}>
                <h1>{t.hero.companyName}</h1>
                <h2>{t.hero.slogan}</h2>
                <p>{t.hero.description}</p>
                <div className={styles.heroButtons}>
                    <a href={`tel:${siteConfig.phone}`} className={styles.callAction}>
                        <span>{t.hero.callNow}</span>
                        <Phone size={16} />
                    </a>
                    <a href="#service" className={styles.exploreAction}>
                        <span>{t.hero.exploreServices}</span>
                        <ArrowRight size={16} />
                    </a>
                </div>
            </div>
        </div>)
};