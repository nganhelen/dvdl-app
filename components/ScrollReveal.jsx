"use client";
import { useEffect, useRef, useState } from "react";
import styles from "./ScrollReveal.module.css";


export default function Reveal({ children, variant = "up", delay = 0, className = "" }) {
    const sectionRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const el = sectionRef.current;
        if (!el) return;

        const observer = new IntersectionObserver(
            // ([entry]) => {
            //     setIsVisible(entry.isIntersecting);
            // },
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            {
                threshold: 0.15,
                rootMargin: "0px 0px -40px 0px",
            }
        );
        observer.observe(el);

        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={sectionRef}
            style={{ transitionDelay: `${delay}ms` }}
            className={`${styles.reveal} ${styles[variant] || ""} ${isVisible ? styles.isVisible : ""}
                ${className}`.trim()}
        >
            {children}
        </div>
    );
}; 