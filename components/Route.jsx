"use client";
import styles from "./Route.module.css";
import { useLanguage } from "@/context/LanguageContext"
import routeImg from "../assets/route.jpg";
import { MapPin, Phone, Zap } from 'lucide-react';
import Reveal from "@/components/ScrollReveal";

export default function Route() {
    const { t } = useLanguage();

    return (
        <div className={styles.route} id="route">
            <Reveal variant="right" delay={0}>
                <img src={routeImg.src} alt="" />
            </Reveal>

            <div className={styles.routeContent}>
                <Reveal variant="up" delay={0}>
                    <h1 className="eyebrow">{t.route.eyebrow}</h1>
                    <h2>{t.route.titleLine1}
                        <br />
                        <em>{t.route.titleLine2}</em>
                    </h2>
                    <p>{t.route.description}</p>
                </Reveal>

                <div className={styles.routeList}>
                    <Reveal variant="up" delay={80}>
                        <MapPin size={20} />
                        <span><small>{t.route.departureLabel}</small>{t.route.departureValue}</span>
                    </Reveal>
                    <Reveal variant="up" delay={80}>
                        <Zap size={20} />
                        <span><small>{t.route.destinationLabel}</small>{t.route.destinationValue}</span>
                    </Reveal>
                </div>

                <Reveal variant="up" delay={160}>
                    <button className={styles.callAction}>
                        <span>{t.route.quoteBtn}</span>
                        <Phone size={16} />
                    </button>
                    <p className={styles.routeNote}>{t.route.note}</p>
                </Reveal>
            </div>
        </div >)
};