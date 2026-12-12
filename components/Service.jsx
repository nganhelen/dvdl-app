import styles from "./Service.module.css";
import { useLanguage } from "@/context/LanguageContext"
import { ArrowRight } from 'lucide-react';
import service1Img from "../assets/service1.jpg";
import service2Img from "../assets/service2.jpg";
import service3Img from "../assets/service3.jpg";
import service4Img from "../assets/service4.jpg";

export default function Service() {
    const { t } = useLanguage();

    return (
        <div className={styles.service} id="service">
            <div className={styles.serviceContent}>
                <h1>{t.service.eyebrow}</h1>
                <h2>{t.service.title}</h2>
                <p>{t.service.description}</p>
            </div>
            <div className={styles.serviceType}>
                <div className={styles.service1}>
                    <img src={service1Img.src} alt="" />
                    <h2 className="">{t.service.items.tourism.title}</h2>
                    <p className="">{t.service.items.tourism.description}</p>
                    <a className="text-link" href="#contact">{t.service.cta} <ArrowRight size={16} /></a>
                </div>
                <div className={styles.service2}>
                    <img src={service2Img.src} alt="" />
                    <h2 className="">{t.service.items.airport.title}</h2>
                    <p className="">{t.service.items.airport.description}</p>
                    <a className="text-link" href="#contact">{t.service.cta} <ArrowRight size={16} /></a>
                </div>
                <div className={styles.service3}>
                    <img src={service3Img.src} alt="" />
                    <h2 className="">{t.service.items.shuttle.title}</h2>
                    <p className="">{t.service.items.shuttle.description}</p>
                    <a className="text-link" href="#contact">{t.service.cta} <ArrowRight size={16} /></a>
                </div>
                <div className={styles.service4}>
                    <img src={service4Img.src} alt="" />
                    <h2 className="">{t.service.items.events.title}</h2>
                    <p className="">{t.service.items.events.description}</p>
                    <a className="text-link" href="#contact">{t.service.cta} <ArrowRight size={16} /></a>
                </div>
            </div>
        </div>)
};