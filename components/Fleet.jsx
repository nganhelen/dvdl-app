"use client";
import styles from "./Fleet.module.css";
import { useLanguage } from "@/context/LanguageContext";
import service1Img from "@/assets/service1.jpg";
import service2Img from "@/assets/service2.jpg";
import service3Img from "@/assets/service3.jpg";
import service4Img from "@/assets/service4.jpg";
import Reveal from "@/components/ScrollReveal";
import Image from "next/image";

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
            <Reveal variant="up" delay={0}>
                <div className={styles.fleetContent}>
                    <p className={styles.eyebrow}>{t.fleet.eyebrow}</p>
                    <h2>{t.fleet.title}</h2>
                    <p>{t.fleet.description}</p>
                </div>
            </Reveal>

            <div className={styles.fleetImage}>
                {fleetItems.map((item, index) => (
                    <Reveal variant="up" key={item.id} delay={index * 200}>
                        <Image src={item.img} alt={item.label} />
                        <p>{item.label}</p>
                    </Reveal>
                ))}
            </div>
        </div>)
};