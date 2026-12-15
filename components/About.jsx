"use client";
import styles from "./About.module.css";
import aboutImg from "@/assets/about.jpg";
import { useLanguage } from "@/context/LanguageContext"
import { ArrowRight } from 'lucide-react';
import Reveal from "@/components/ScrollReveal";
import { siteConfig } from "@/data/siteConfig";
import Image from "next/image";

export default function About() {
    const { t } = useLanguage();

    return (
        <div className={styles.about} id="about">

            <Reveal variant="right" delay={0}>
                <div className={styles.aboutImage}>
                    <Image src={aboutImg} alt="" />
                    <div className={styles.sinceTag}>
                        <div className={styles.since}>SINCE</div>
                        <div>{siteConfig.foundedYear}</div>
                    </div>
                </div>
            </Reveal>

            <div className={styles.aboutContent}>
                <Reveal variant="up" delay={80}>
                    <p className={styles.aboutLine1}>{t.about.eyebrow}</p>
                </Reveal>

                <Reveal variant="up" delay={160}>
                    <h2 className={styles.aboutLine2}>
                        {t.about.titleLine1}
                        <br />
                        <em>{t.about.titleLine2}</em>
                    </h2>
                </Reveal>

                <Reveal variant="up" delay={240}>
                    <p className={styles.aboutLine3}>{t.about.paragraph1}</p>
                </Reveal>

                <Reveal variant="up" delay={320}>
                    <p className={styles.aboutLine4}>{t.about.paragraph2}</p>
                </Reveal>
                <Reveal variant="up" delay={400}>
                    <a className={styles.textLink} href="#contact">
                        {t.about.learnMore} <ArrowRight size={20} />
                    </a>
                </Reveal>
            </div>
        </div>
    )
};