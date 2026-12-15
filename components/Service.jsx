"use client";
import styles from "./Service.module.css";
import { useLanguage } from "@/context/LanguageContext"
import { ArrowRight } from 'lucide-react';
import service1Img from "@/assets/service1.jpg";
import service2Img from "@/assets/service2.jpg";
import service3Img from "@/assets/service3.jpg";
import service4Img from "@/assets/service4.jpg";
import Reveal from "@/components/ScrollReveal";
import Image from "next/image";

export default function Service() {
    const { t } = useLanguage();
    const serviceItems = [
        { id: "service1", image: service1Img, title: t.service.items.tourism.title, description: t.service.items.tourism.description },
        { id: "service2", image: service2Img, title: t.service.items.airport.title, description: t.service.items.airport.description },
        { id: "service3", image: service3Img, title: t.service.items.shuttle.title, description: t.service.items.shuttle.description },
        { id: "service4", image: service4Img, title: t.service.items.events.title, description: t.service.items.events.description },
    ];

    return (
        <div className={styles.service} id="service">
            <div className={styles.serviceContent}>
                <Reveal variant="up" delay={0}>
                    <p className={styles.eyebrow}>{t.service.eyebrow}</p>
                    <h2>{t.service.title}</h2>
                    <p>{t.service.description}</p>
                </Reveal>

            </div>
            <div className={styles.serviceType}>
                {serviceItems.map((item, index) => (
                    <Reveal className={styles[item.id]} variant="up" key={item.id} delay={index * 200}>
                        <Image src={item.image} alt="" />
                        <h2>{item.title}</h2>
                        <p>{item.description}</p>
                        <a href="#contact">{t.service.cta} <ArrowRight size={16} /></a>
                    </Reveal>
                ))}
            </div>
        </div>)
};
