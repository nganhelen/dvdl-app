"use client";
import { useState } from "react";
import styles from "./Contact.module.css";
import { useLanguage } from "@/context/LanguageContext"
import { ArrowRight, Bus } from 'lucide-react';
import Reveal from "@/components/ScrollReveal";

export default function Contact() {
    const { t } = useLanguage();
    const [status, setStatus] = useState("idle");

    const handleSubmit = async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        setStatus("sending");

        try {
            const res = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: new FormData(form),
            });
            const data = await res.json();
            if (!data.success) throw new Error(data.message);

            form.reset();
            setStatus("sent");
        } catch {
            setStatus("error");
        }
    };
    return (
        <div className={styles.contact} id="contact">
            <div className={styles.contactContent}>
                <Reveal variant="right" delay={0}>
                    <p className={styles.eyebrow}>{t.contact.eyebrow}</p>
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

                        <button type="submit" disabled={status === "sending"}>
                            <span>{status === "sending" ? t.contact.sendingBtn : t.contact.submitBtn}</span>
                            <ArrowRight size={18} />
                        </button>
                        {status === "sent" && (
                            <p className={styles.successMsg} role="status">
                                {t.contact.sentMsg}
                            </p>
                        )}

                        {status === "error" && (
                            <p className={styles.errorMsg} role="alert">
                                {t.contact.errorMsg}
                            </p>
                        )}
                    </form>
                </Reveal>
            </div>
            {status === "sending" && (
                <div className={styles.sendingOverlay} role="status" aria-live="polite">
                    <div className={styles.sendingStage}>
                        <div className={styles.drivingBus}>
                            <Bus size={50} />
                        </div>
                        <p className={styles.sendingText}>
                            Sending<span className={styles.dots}><span>.</span><span>.</span><span>.</span></span>
                        </p>
                    </div>
                </div>
            )}
        </div>
    )
};