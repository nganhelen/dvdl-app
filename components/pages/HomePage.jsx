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
} from 'lucide-react';

export default function HomePage() {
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
        </div>
    );
};