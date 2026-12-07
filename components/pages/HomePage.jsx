"use client";
import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import heroImg from "../../assets/hero.jpg";
import aboutImg from "../../assets/about.jpg";
import service1Img from "../../assets/service1.jpg";
import service2Img from "../../assets/service2.jpg";
import service3Img from "../../assets/service3.jpg";
import service4Img from "../../assets/service4.jpg";
import routeImg from "../../assets/route.jpg";
import mem1 from "../../assets/mem1.jpg";
import mem2 from "../../assets/mem2.jpg";
import mem3 from "../../assets/mem3.jpg";
import mem4 from "../../assets/mem4.jpg";
import mem5 from "../../assets/mem5.jpg";
import mem6 from "../../assets/mem6.jpg";
import footer from "../../assets/trang5.jpg";
import logo from "../../assets/logo.png";
import {
    ArrowRight,
    ArrowUp,
    Check,
    Globe,
    Mail,
    MapPin,
    Phone,
    Zap,
    Bus,
} from 'lucide-react';
import { useLanguage } from "@/context/LanguageContext"

const hotline = '[HOTLINE]'

export default function HomePage() {
    const { lang, toggleLang, t } = useLanguage();
    const [isSending, setIsSending] = useState(false);
    const [showScrollTop, setShowScrollTop] = useState(false);
    useEffect(() => {
        const handleScroll = () => {
            setShowScrollTop(window.scrollY > 300);
        }
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    }
    const NAVITEMS = [
        [t.nav.home, '#hero-section'],
        [t.nav.about, '#about'],
        [t.nav.service, '#service'],
        [t.nav.fleet, '#fleet'],
        [t.nav.route, '#route'],
        [t.nav.contact, '#contact'],
    ];

    const MEMORIES = [
        { id: 1, image: mem1, location: t.memory.locations.haGiang },
        { id: 2, image: mem2, location: t.memory.locations.nhaTrang },
        { id: 3, image: mem3, location: t.memory.locations.laoCai },
        { id: 4, image: mem4, location: t.memory.locations.caMau },
        { id: 5, image: mem5, location: t.memory.locations.phuYen },
        { id: 6, image: mem6, location: t.memory.locations.haNoi },
    ];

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
        <div>
            <div className="hero-section" id="hero-section">
                <nav className="navbar">
                    <a className="text-link" href="#hero-section">{t.nav.home}</a>
                    <a className="text-link" href="#about">{t.nav.about}</a>
                    <a className="text-link" href="#service">{t.nav.service}</a>
                    <a className="text-link" href="#fleet">{t.nav.fleet}</a>
                    <a className="text-link" href="#route">{t.nav.route}</a>
                    <a className="text-link" href="#contact">{t.nav.contact}</a>

                    {/* VI / EN Switcher */}
                    <div className="lang-switch">
                        <Globe size={16} />
                        <button
                            onClick={() => toggleLang("vi")}
                            className="vi-lang"
                            style={{ color: lang === "vi" ? "#990000" : "inherit" }}>VI</button>
                        <span style={{ fontSize: 15 }}>/</span>
                        <button
                            onClick={() => toggleLang("en")}
                            className="en-lang"
                            style={{ color: lang === "en" ? "#990000" : "inherit" }}>EN</button>
                    </div>
                    <span>Hotline</span>
                </nav>
                <img src={logo.src} alt="" className="hero-logo" />
                <img src={heroImg.src} alt="" className="hero-img" />
                <div className="hero-content">
                    <h1>{t.hero.companyName}</h1>
                    <h2>{t.hero.slogan}</h2>
                    <p>{t.hero.description}</p>
                    <div className="hero-buttons">
                        <button className="call-action">
                            <span>{t.hero.callNow}</span>
                            <Phone size={16} />
                        </button>
                        <button className="explore-action">
                            <span>{t.hero.exploreServices}</span>
                            <ArrowRight size={16} />
                        </button>
                    </div>
                </div>
            </div>

            <div className="about" id="about">
                <div className="about-image">
                    <img src={aboutImg.src} alt="" />
                    <div className="since-tag">
                        <div className="since">SINCE</div>
                        <div>2001</div>
                    </div>
                </div>
                <div className="about-content">
                    <p className="about-line1">{t.about.eyebrow}</p>
                    <h2 className="about-line2">
                        {t.about.titleLine1}
                        <br />
                        <em>{t.about.titleLine2}</em>
                    </h2>
                    <p className="about-line3">{t.about.paragraph1}</p>
                    <p className="about-line4">{t.about.paragraph2}</p>
                    <a className="text-link" href="#contact">{t.about.learnMore} <ArrowRight size={20} /></a>
                </div>
            </div>

            <div className="service" id="service">
                <div className="service-content">
                    <h1>{t.service.eyebrow}</h1>
                    <h2>{t.service.title}</h2>
                    <p>{t.service.description}</p>
                </div>
                <div className="service-type">
                    <div className="service1">
                        <img src={service1Img.src} alt="" className="" />
                        <h2 className="">{t.service.items.tourism.title}</h2>
                        <p className="">{t.service.items.tourism.description}</p>
                        <a className="text-link" href="#contact">{t.service.cta} <ArrowRight size={16} /></a>
                    </div>
                    <div className="service2">
                        <img src={service2Img.src} alt="" className="" />
                        <h2 className="">{t.service.items.airport.title}</h2>
                        <p className="">{t.service.items.airport.description}</p>
                        <a className="text-link" href="#contact">{t.service.cta} <ArrowRight size={16} /></a>
                    </div>
                    <div className="service3">
                        <img src={service3Img.src} alt="" className="" />
                        <h2 className="">{t.service.items.shuttle.title}</h2>
                        <p className="">{t.service.items.shuttle.description}</p>
                        <a className="text-link" href="#contact">{t.service.cta} <ArrowRight size={16} /></a>
                    </div>
                    <div className="service4">
                        <img src={service4Img.src} alt="" className="" />
                        <h2 className="">{t.service.items.events.title}</h2>
                        <p className="">{t.service.items.events.description}</p>
                        <a className="text-link" href="#contact">{t.service.cta} <ArrowRight size={16} /></a>
                    </div>
                </div>
            </div>

            <div className="fleet" id="fleet">
                <div className="fleet-content">
                    <h1>{t.fleet.eyebrow}</h1>
                    <h2>{t.fleet.title}</h2>
                    <p>{t.fleet.description}</p>
                </div>
                <div className="fleet-image">
                    <div className="type1">
                        <img src={service2Img.src} alt="" className="" />
                        <p>{t.fleet.seats.seat16}</p>
                    </div>
                    <div className="type2">
                        <img src={service1Img.src} alt="" className="" />
                        <p>{t.fleet.seats.seat29}</p>
                    </div>
                    <div className="stype3">
                        <img src={service3Img.src} alt="" className="" />
                        <p>{t.fleet.seats.seat34}</p>
                    </div>
                    <div className="type4">
                        <img src={service4Img.src} alt="" className="" />
                        <p>{t.fleet.seats.seat45}</p>
                    </div>
                </div>
            </div>
            <div className="route" id="route">
                <img src={routeImg.src} alt="" />
                <div className="route-content">
                    <h1 className="eyebrow">{t.route.eyebrow}</h1>
                    <h2>{t.route.titleLine1}
                        <br />
                        <em>{t.route.titleLine2}</em>
                    </h2>
                    <p>{t.route.description}</p>
                    <div className="route-list">
                        <div>
                            <MapPin size={19} />
                            <span><small>{t.route.departureLabel}</small>{t.route.departureValue}</span>
                        </div>
                        <div>
                            <Zap size={19} />
                            <span><small>{t.route.destinationLabel}</small>{t.route.destinationValue}</span>
                        </div>
                    </div>
                    <button className="call-action">
                        <span>{t.route.quoteBtn}</span>
                        <Phone size={16} />
                    </button>
                    <p className="route-note">{t.route.note}</p>
                </div>
            </div>
            <div className="whyUs" id="whyUs">
                <img src={aboutImg.src} alt="" />
                <div className="whyUs-content">
                    <h1>{t.whyUs.eyebrow}</h1>
                    <h2>{t.whyUs.titleLine1}</h2>
                    <h3>{t.whyUs.titleLine2}</h3>
                    <div className="benefits">
                        {t.whyUs.benefits.map(({ title, text }) =>
                            <div className="benefit" key={title}>
                                <span className="check-badge"><Check size={20} /></span>
                                <div><strong>{title}</strong><p>{text}</p></div>
                            </div>)}
                    </div>
                </div>
            </div>
            <div className="memory" id="memory">
                <div className="memory-title">
                    <h1>{t.memory.eyebrow}</h1>
                    <h2>{t.memory.title}</h2>
                </div>
                <div className="memory-image">
                    {MEMORIES.map(({ id, image, location }) => (
                        <figure className="gallery-item" key={id}>
                            <img src={image.src} alt={location} />
                            <figcaption>{location}</figcaption>
                        </figure>
                    ))}
                </div>
            </div>
            <div className="contact" id="contact">
                <div className="contact-content">
                    <h1>{t.contact.eyebrow}</h1>
                    <h2>
                        {t.contact.titleLine1} <br />
                        <span>{t.contact.titleLine2}</span>
                    </h2>
                    <p>{t.contact.descriptionLine1} <br /> {t.contact.descriptionLine2}</p>
                </div>
                <div className="contact-form">
                    <h3>{t.contact.formTitle}</h3>
                    <form onSubmit={handleSubmit}>
                        <input type="hidden" name="access_key" value="1bdee418-d71e-43a6-af68-3ef8437ee135" />
                        <div className="form-group">
                            <label htmlFor="username">{t.contact.nameLabel}</label>
                            <input type="text" id="username" name="username" placeholder={t.contact.namePlaceholder} />
                        </div>
                        <div className="form-group">
                            <label htmlFor="phone">{t.contact.phoneLabel}</label>
                            <input type="tel" id="phone" name="phone" placeholder={t.contact.phonePlaceholder} required />
                        </div>
                        <div className="form-group">
                            <label htmlFor="message">{t.contact.messageLabel}</label>
                            <textarea id="message" name="message" rows={3}
                                placeholder={t.contact.messagePlaceholder} />
                        </div>

                        <button type="submit" className="submit" disabled={isSending}>
                            <span>{t.contact.submitBtn}</span>
                            <ArrowRight size={18} />
                        </button>
                    </form>
                </div>
            </div>
            <footer className="footer">
                <div className="footer-main">
                    <div className="footer-brand">
                        <p>{t.footer.companyName}</p>
                        <span>{t.footer.slogan}</span>
                    </div>
                    <div>
                        <p className="footer-label">{t.footer.exploreLabel}</p>
                        {NAVITEMS.slice(0, 5).map(([label, href]) => <a href={href} key={href}>{label}</a>)}
                    </div>
                    <div>
                        <p className="footer-label">{t.footer.connectLabel}</p>
                        <a href={`tel:${+84913779549}`}><Phone size={15} /> 0913 779549</a>
                        <a href="mailto:nganhelen2@gmail.com"><Mail size={15} /> thuyhangtravel@gmail.com</a>
                        <a
                            href="https://maps.app.goo.gl/YOUR_SHORT_LINK"
                            target="_blank"
                            rel="noopener noreferrer"
                        ><MapPin size={15} />
                            {t.footer.address}
                        </a>
                    </div>
                </div>
                <div className="footer-bottom">
                    <span>{t.footer.copyright}</span>
                    <span>{t.footer.taxId}</span>
                    <a href="#hero-section">{t.footer.backToTop}</a>
                </div>
            </footer>
            {showScrollTop && (
                <button
                    id="scroll-top-button"
                    className="scroll-top"
                    onClick={scrollToTop}
                    aria-label="Scroll to top"
                ><ArrowUp size={30} /></button>
            )}
            {isSending && (
                <div className="sending-overlay" role="status" aria-live="polite">
                    <div className="sending-stage">
                        <div className="driving-bus">
                            <Bus size={50} />
                        </div>
                        <p className="sending-text">
                            Sending<span className="dots"><span>.</span><span>.</span><span>.</span></span>
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
};