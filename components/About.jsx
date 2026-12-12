import styles from "./About.module.css";
import aboutImg from "../assets/about.jpg";
import { useLanguage } from "@/context/LanguageContext"
import { ArrowRight } from 'lucide-react';
console.log("Styles:", styles);
console.log("About class:", styles.about);

export default function About() {
    const { t } = useLanguage();

    return (
        <div
            className={styles.about}
            id="about"
            data-test="about-module-test"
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