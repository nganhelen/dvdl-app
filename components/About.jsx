"use client";
import { useEffect, useRef, useState } from "react";
import styles from "./About.module.css";
import aboutImg from "../assets/about.jpg";
import { useLanguage } from "@/context/LanguageContext"
import { ArrowRight } from 'lucide-react';

export default function About() {
    const { t } = useLanguage();
    const sectionRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const el = sectionRef.current;
        if (!el) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.unobserve(el);
                }
            },
            {
                threshold: 0.15,
                rootMargin: "0px 0px -40px 0px",
            }
        );
        observer.observe(el);

        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={sectionRef}
            className={`${styles.about} ${isVisible ? styles.isVisible : ""}`}
            id="about"
        >
            <div className={styles.aboutImage}>
                <img src={aboutImg.src} alt="" />
                <div className={styles.sinceTag}>
                    <div className={styles.since}>SINCE</div>
                    <div>2001</div>
                </div>
            </div>
            <div className={styles.aboutContent}>
                <p className={styles.aboutLine1}>{t.about.eyebrow}</p>
                <h2 className={styles.aboutLine2}>
                    {t.about.titleLine1}
                    <br />
                    <em>{t.about.titleLine2}</em>
                </h2>
                <p className={styles.aboutLine3}>{t.about.paragraph1}</p>
                <p className={styles.aboutLine4}>{t.about.paragraph2}</p>
                <a className={styles.textLink} href="#contact">{t.about.learnMore} <ArrowRight size={20} /></a>
            </div>
        </div>)
};