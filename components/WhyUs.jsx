"use client";
import styles from "./WhyUs.module.css";
import aboutImg from "../assets/about.jpg";
import { useLanguage } from "@/context/LanguageContext"
import { Check } from 'lucide-react';

export default function WhyUs() {
    const { t } = useLanguage();

    return (
        <div className={styles.whyUs} id="whyUs">
            <img src={aboutImg.src} alt="" />
            <div className={styles.whyUsContent}>
                <h1>{t.whyUs.eyebrow}</h1>
                <h2>{t.whyUs.titleLine1}</h2>
                <h3>{t.whyUs.titleLine2}</h3>
                <div className={styles.benefits}>
                    {t.whyUs.benefits.map(({ title, text }) =>
                        <div className={styles.benefit} key={title}>
                            <span className={styles.checkBadge}><Check size={20} /></span>
                            <div><strong>{title}</strong><p>{text}</p></div>
                        </div>)}
                </div>
            </div>
        </div>)
};