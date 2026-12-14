"use client";
import styles from "./Fleet.module.css";
import { useLanguage } from "@/context/LanguageContext";
import service1Img from "../assets/service1.jpg";
import service2Img from "../assets/service2.jpg";
import service3Img from "../assets/service3.jpg";
import service4Img from "../assets/service4.jpg";

export default function Fleet() {
    const { t } = useLanguage();
    const fleetItems = [
        { id: "seat16", img: service2Img, label: t.fleet.seats.seat16 },
        { id: "seat29", img: service1Img, label: t.fleet.seats.seat29 },
        { id: "seat34", img: service3Img, label: t.fleet.seats.seat34 },
        { id: "seat45", img: service4Img, label: t.fleet.seats.seat45 },
    ];

    return (
        <div className={styles.fleet} id="fleet">
            <div className={styles.fleetContent}>
                <h1>{t.fleet.eyebrow}</h1>
                <h2>{t.fleet.title}</h2>
                <p>{t.fleet.description}</p>
            </div>
            <div className={styles.fleetImage}>
                {fleetItems.map((item) => (
                    <div key={item.id}>
                        <img src={item.img.src} alt={item.label} />
                        <p>{item.label}</p>
                    </div>
                ))}
            </div>
        </div>)
};