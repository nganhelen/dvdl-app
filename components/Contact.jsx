"use client";
import { useState } from "react";
import styles from "./Contact.module.css";
import { useLanguage } from "@/context/LanguageContext"
import { ArrowRight } from 'lucide-react';
import Reveal from "@/components/ScrollReveal";

export default function Contact() {
    const { t } = useLanguage();

    const [isSending, setIsSending] = useState(false);
    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSending(true);

        try {
            const formData = new FormData(e.currentTarget);

            const res = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData,
            });
            const data = await res.json();
            if (data.success) {
                e.currentTarget.reset();
            }
        } finally {
            setIsSending(false);
        }
    };
    return (
        <div className={styles.contact} id="contact">
            <div className={styles.contactContent}>
                <Reveal variant="right" delay={0}>
                    <h1>{t.contact.eyebrow}</h1>
                    <h2>
                        {t.contact.titleLine1} <br />
                        <span>{t.contact.titleLine2}</span>
                    </h2>
                    <p>{t.contact.descriptionLine1} <br /> {t.contact.descriptionLine2}</p>
                </Reveal>
            </div>
            <div className={styles.contactForm}>
                <Reveal variant="left" delay={0}>
                    <h3>{t.contact.formTitle}</h3>
                    <form onSubmit={handleSubmit}>
                        <input type="hidden" name="access_key" value="1bdee418-d71e-43a6-af68-3ef8437ee135" />
                        <div className={styles.formGroup}>
                            <label htmlFor="username">{t.contact.nameLabel}</label>
                            <input type="text" id="username" name="username" placeholder={t.contact.namePlaceholder} />
                        </div>
                        <div className={styles.formGroup}>
                            <label htmlFor="phone">{t.contact.phoneLabel}</label>
                            <input type="tel" id="phone" name="phone" placeholder={t.contact.phonePlaceholder} required />
                        </div>
                        <div className={styles.formGroup}>
                            <label htmlFor="message">{t.contact.messageLabel}</label>
                            <textarea id="message" name="message" rows={3}
                                placeholder={t.contact.messagePlaceholder} />
                        </div>

                        <button type="submit" className="submit" disabled={isSending}>
                            <span>{t.contact.submitBtn}</span>
                            <ArrowRight size={18} />
                        </button>
                    </form>
                </Reveal>
            </div>
        </div>)
};