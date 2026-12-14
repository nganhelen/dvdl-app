"use client";
import styles from "./Route.module.css";
import { useLanguage } from "@/context/LanguageContext"
import routeImg from "../assets/route.jpg";
import { MapPin, Phone, Zap } from 'lucide-react';


export default function Route() {
    const { t } = useLanguage();

    return (
        <div className={styles.route} id="route">
            <img src={routeImg.src} alt="" />
            <div className={styles.routeContent}>
                <h1 className="eyebrow">{t.route.eyebrow}</h1>
                <h2>{t.route.titleLine1}
                    <br />
                    <em>{t.route.titleLine2}</em>
                </h2>
                <p>{t.route.description}</p>
                <div className={styles.routeList}>
                    <div>
                        <MapPin size={20} />
                        <span><small>{t.route.departureLabel}</small>{t.route.departureValue}</span>
                    </div>
                    <div>
                        <Zap size={20} />
                        <span><small>{t.route.destinationLabel}</small>{t.route.destinationValue}</span>
                    </div>
                </div>
                <button className={styles.callAction}>
                    <span>{t.route.quoteBtn}</span>
                    <Phone size={16} />
                </button>
                <p className={styles.routeNote}>{t.route.note}</p>
            </div>
        </div>)
};