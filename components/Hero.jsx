"use client";
import styles from "./Hero.module.css";
import { useLanguage } from "@/context/LanguageContext"
import heroImg from "../assets/hero.jpg";
import logo from "../assets/logo.png";
import Navbar from "@/components/Navbar";
import { ArrowRight, Phone } from 'lucide-react';

export default function Hero() {
    const { t } = useLanguage();

    return (
        <div className={styles.heroSection} id="hero-section">
            <Navbar />
            <img src={logo.src} alt="" className={styles.heroLogo} />
            <img src={heroImg.src} alt="" className={styles.heroImg} />
            <div className={styles.heroContent}>
                <h1>{t.hero.companyName}</h1>
                <h2>{t.hero.slogan}</h2>
                <p>{t.hero.description}</p>
                <div className={styles.heroButtons}>
                    <button className={styles.callAction}>
                        <span>{t.hero.callNow}</span>
                        <Phone size={16} />
                    </button>
                    <button className={styles.exploreAction}>
                        <span>{t.hero.exploreServices}</span>
                        <ArrowRight size={16} />
                    </button>
                </div>
            </div>
        </div>)
};