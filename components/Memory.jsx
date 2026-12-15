"use client";
import styles from "./Memory.module.css";
import { useLanguage } from "@/context/LanguageContext";
import mem1 from "@/assets/mem1.jpg";
import mem2 from "@/assets/mem2.jpg";
import mem3 from "@/assets/mem3.jpg";
import mem4 from "@/assets/mem4.jpg";
import mem5 from "@/assets/mem5.jpg";
import mem6 from "@/assets/mem6.jpg";
import Reveal from "@/components/ScrollReveal";
import Image from "next/image";

export default function Memory() {
    const { t } = useLanguage();
    const MEMORIES = [
        { id: 1, image: mem1, location: t.memory.locations.haGiang },
        { id: 2, image: mem2, location: t.memory.locations.nhaTrang },
        { id: 3, image: mem3, location: t.memory.locations.laoCai },
        { id: 4, image: mem4, location: t.memory.locations.caMau },
        { id: 5, image: mem5, location: t.memory.locations.phuYen },
        { id: 6, image: mem6, location: t.memory.locations.haNoi },
    ];

    return (
        <div className={styles.memory} id="memory">
            <Reveal variant="up" delay={0}>
                <div className={styles.memoryTitle}>
                    <p className={styles.eyebrow}>{t.memory.eyebrow}</p>
                    <h2>{t.memory.title}</h2>
                </div>
            </Reveal>

            <div className={styles.memoryImage}>
                {MEMORIES.map(({ id, image, location }) => (
                    <figure className={styles.galleryItem} key={id}>
                        <Reveal variant="zoom" delay={0}>
                            <Image src={image} alt={location} />
                            <figcaption>{location}</figcaption>
                        </Reveal>
                    </figure>
                ))}
            </div>
        </div>)
};