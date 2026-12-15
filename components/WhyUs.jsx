"use client";
import styles from "./WhyUs.module.css";
import aboutImg from "@/assets/about.jpg";
import { useLanguage } from "@/context/LanguageContext"
import { Check } from 'lucide-react';
import Reveal from "@/components/ScrollReveal";
import Image from "next/image";

export default function WhyUs() {
    const { t } = useLanguage();

    return (
        <div className={styles.whyUs} id="whyUs">
            <Reveal variant="zoom" delay={0}>
                <Image src={aboutImg} alt="" />
            </Reveal>


            <div className={styles.whyUsContent}>
                <Reveal variant="left" delay={80}>
                    <p className={styles.eyebrow}>{t.whyUs.eyebrow}</p>
                    <h2>{t.whyUs.titleLine1}</h2>
                    <h3>{t.whyUs.titleLine2}</h3>
                </Reveal>

                <div className={styles.benefits}>
                    {t.whyUs.benefits.map(({ title, text }, index) =>
                        <Reveal variant="zoom" delay={index * 200} className={styles.benefit} key={title}>
                            <span className={styles.checkBadge}><Check size={20} /></span>
                            <div><strong>{title}</strong><p>{text}</p></div>
                        </Reveal>)}
                </div>
            </div>
        </div>)
};