import HeroSection from "../components/HeroSection.jsx";
import AboutUsSection from "../components/AboutUsSection.jsx";
import ServicesSection from "../components/ServicesSection.jsx";
import CaseStudies from "../components/CaseStudies.jsx";
import ClientSatisfaction from "../components/ClientSatisfaction.jsx";
import Blog from "../components/Blog.jsx";
import FAQ from "../components/FAQ.jsx";
import Footer from "../components/Footer.jsx";
import Loader from "../components/Loader.jsx";
import LogoTestimonial from "../components/logoTestimonial.jsx";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import TestimonialSection from "@/components/TestimonialSection.jsx";
import WhyChooseUs from "@/components/WhyChooseUsSection.jsx";

const Homepage = () => {
    const location = useLocation();
    const [isLoading, setIsLoading] = useState(true);
    const [showContent, setShowContent] = useState(false);

    // Smooth scroll if hash exists
    useEffect(() => {
        if (location.hash) {
            const el = document.getElementById(location.hash.replace("#", ""));
            if (el) {
                el.scrollIntoView({ behavior: "smooth", block: "start" });
            }
        }
    }, [location]);

    useEffect(() => {
        const minLoadTime = 1000; // At least 1s
        const startTime = Date.now();

        const handleLoad = () => {
            const elapsed = Date.now() - startTime;
            const remaining = Math.max(0, minLoadTime - elapsed);

            setTimeout(() => {
                setIsLoading(false);
                setTimeout(() => setShowContent(true), 100); // smooth fade-in
            }, remaining);
        };

        if (document.readyState === "complete") {
            handleLoad();
        } else {
            window.addEventListener("load", handleLoad);
        }

        return () => {
            window.removeEventListener("load", handleLoad);
        };
    }, []);

    // 🚀 Show ONLY loader until done
    if (isLoading) {
        return (
            <div className="fixed inset-0 flex items-center justify-center bg-white z-50">
                <Loader />
            </div>
        );
    }

    return (
        <div
            className={`transition-opacity duration-1000 ${
                showContent ? "opacity-100" : "opacity-0"
            }`}
        >
            <HeroSection />
            <LogoTestimonial />
            <AboutUsSection />
            <ServicesSection />
            <WhyChooseUs />
            <CaseStudies />
            <ClientSatisfaction />
            <TestimonialSection />
            <FAQ />
            <Footer />
        </div>
    );
};

export default Homepage;
