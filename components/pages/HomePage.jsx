"use client";
import { useState, useEffect } from "react";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Service from "@/components/Service";
import Fleet from "@/components/Fleet";
import Route from "@/components/Route";
import WhyUs from "@/components/WhyUs";
import Memory from "@/components/Memory";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import {
    ArrowUp,
    Bus,
} from 'lucide-react';

export default function HomePage() {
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

    return (
        <div>
            <Hero />
            <About />
            <Service />
            <Fleet />
            <Route />
            <WhyUs />
            <Memory />
            <Contact />
            <Footer />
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