

import React from "react";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import { usePopup } from "@/context/PopupContext.jsx";
import { Helmet } from "react-helmet";
import seoConfig from "@/seo/seoConfig.js";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faArrowRight,
    faBullseye,
    faLightbulb,
    faRocket,
    faChartLine,
    faCheckCircle,
    faLocationDot,
    faHandshake,
} from "@fortawesome/free-solid-svg-icons";

const AboutUsPage = () => {
    const { openPopup } = usePopup();
    const seo = seoConfig.about;

    const values = [
        {
            icon: faLightbulb,
            title: "Creative Thinking",
            description:
                "We combine fresh ideas with thoughtful execution to help brands stand out in a competitive digital world.",
        },
        {
            icon: faBullseye,
            title: "Goal-Oriented",
            description:
                "Every solution starts with understanding your business objectives and building around what matters.",
        },
        {
            icon: faHandshake,
            title: "Strong Partnerships",
            description:
                "We believe in clear communication, collaboration, and building lasting relationships with our clients.",
        },
        {
            icon: faChartLine,
            title: "Growth Focused",
            description:
                "Our approach brings creativity, technology, and strategy together to support meaningful business growth.",
        },
    ];

    const services = [
        "Website & Web Application Development",
        "Search Engine Optimization (SEO)",
        "Google & Meta Advertising",
        "Social Media Marketing",
        "Graphic Design & Video Editing",
        "UGC Video Creation & Video Ads",
    ];

    return (
        <>
            <Helmet>
                <title>{seo.title}</title>
                <meta name="description" content={seo.description} />
                <meta name="keywords" content={seo.keywords} />
                <link rel="canonical" href={seo.canonical} />
            </Helmet>

            <main className="w-full overflow-hidden font-poppins bg-white">

                {/* ================= HERO SECTION ================= */}
                <section className="relative bg-gradient-to-br from-[#101a4b] via-[#29205f] to-[#8054b8] overflow-hidden">

                    {/* Background Effects */}
                    <div className="absolute inset-0 pointer-events-none">
                        <div className="absolute -top-32 -right-20 w-96 h-96 rounded-full bg-[#c4a5ff]/20 blur-[110px]" />
                        <div className="absolute bottom-0 -left-20 w-96 h-96 rounded-full bg-purple-400/20 blur-[110px]" />

                        <div
                            className="absolute inset-0 opacity-[0.07]"
                            style={{
                                backgroundImage:
                                    "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
                                backgroundSize: "55px 55px",
                            }}
                        />
                    </div>

                    {/* Header */}
                    <div className="relative z-20 px-5 sm:px-8 lg:px-20 py-4">
                        <Header />
                    </div>

                    {/* Hero Content */}
                    <div className="relative z-10 max-w-screen-xl mx-auto px-5 sm:px-8 lg:px-16 xl:px-20 pt-12 pb-20 lg:pt-16 lg:pb-28 grid grid-cols-1 lg:grid-cols-2 items-center gap-14">

                        <div className="text-white">

                            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-7">
                                <span className="w-2 h-2 rounded-full bg-[#c4a5ff]" />
                                <span className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-white/90">
                                    Get to Know Let'sTeamB
                                </span>
                            </div>

                            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold font-lato leading-[1.12] tracking-tight">
                                We Turn Ideas Into
                                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#c4a5ff] to-white mt-2">
                                    Digital Possibilities.
                                </span>
                            </h1>

                            <p className="mt-7 text-white/80 text-base sm:text-lg leading-[1.9] max-w-xl">
                                We help businesses build their digital presence,
                                connect with the right audience, and create
                                opportunities through creative ideas, technology,
                                and performance-focused digital strategies.
                            </p>

                            <div className="flex flex-wrap items-center gap-4 mt-9">
                                <button
                                    type="button"
                                    onClick={() => openPopup(null)}
                                    className="inline-flex items-center gap-3 bg-white text-[#29205f] px-7 py-4 rounded-full font-semibold text-sm sm:text-base hover:bg-[#f1ebff] hover:-translate-y-1 shadow-xl transition-all duration-300 group"
                                >
                                    Let's Work Together
                                    <FontAwesomeIcon
                                        icon={faArrowRight}
                                        className="group-hover:translate-x-1 transition-transform"
                                    />
                                </button>

                                <span className="text-white/70 text-sm">
                                    Creative minds. Meaningful growth.
                                </span>
                            </div>

                            <div className="flex items-center gap-3 mt-9 text-white/80 text-sm">
                                <FontAwesomeIcon
                                    icon={faLocationDot}
                                    className="text-[#c4a5ff]"
                                />
                                Pune, Maharashtra, India
                            </div>
                        </div>

                        {/* Hero Image */}
                        <div className="relative max-w-lg mx-auto w-full">
                            <div className="absolute inset-5 bg-[#c4a5ff]/30 blur-3xl rounded-full" />

                            <div className="relative p-3 rounded-[2rem] bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl">
                                <img
                                    src="/about-img.webp"
                                    alt="Let'sTeamB digital marketing and technology agency"
                                    loading="eager"
                                    decoding="async"
                                    className="w-full h-[350px] sm:h-[450px] object-cover rounded-[1.5rem]"
                                />

                                <div className="absolute bottom-7 left-7 right-7 p-5 rounded-2xl bg-[#101a4b]/80 backdrop-blur-lg border border-white/20">
                                    <p className="text-[#c4a5ff] text-xs uppercase tracking-[0.2em] font-semibold">
                                        Our Philosophy
                                    </p>
                                    <h2 className="text-white text-xl sm:text-2xl font-bold mt-2">
                                        Think Better. Create Better. Grow Together.
                                    </h2>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ================= INTRO SECTION ================= */}
                <section className="relative px-5 sm:px-8 lg:px-20 py-20 lg:py-28 bg-gradient-to-br from-[#f8f7ff] via-white to-[#f1ebff]">

                    <div className="max-w-5xl mx-auto text-center">
                        <span className="text-[#8054b8] text-xs sm:text-sm font-bold uppercase tracking-[0.2em]">
                            Who We Are
                        </span>

                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-lato text-[#101a4b] mt-5 leading-tight">
                            More Than an Agency.
                            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#8054b8] to-[#29205f] mt-2">
                                Your Digital Growth Partner.
                            </span>
                        </h2>

                        <p className="text-gray-600 text-base sm:text-lg leading-[1.9] mt-7 max-w-4xl mx-auto">
                            Let'sTeamB is a growing digital marketing and
                            technology agency in Pune. We bring together
                            marketing, design, content, and development to
                            help businesses build a strong and consistent
                            digital presence.
                        </p>

                        <p className="text-gray-600 text-base sm:text-lg leading-[1.9] mt-5 max-w-4xl mx-auto">
                            Whether you are starting a new business, building
                            your brand, or looking to strengthen your online
                            presence, we focus on creating solutions around
                            your goals. We are growing in Pune with a vision
                            to work with businesses across India.
                        </p>
                    </div>

                    {/* Services Grid */}
                    <div className="max-w-5xl mx-auto mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {services.map((service, index) => (
                            <div
                                key={index}
                                className="flex items-center gap-3 p-5 rounded-2xl bg-white border border-purple-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                            >
                                <FontAwesomeIcon
                                    icon={faCheckCircle}
                                    className="text-[#8054b8] shrink-0"
                                />
                                <span className="text-[#29205f] text-sm font-semibold">
                                    {service}
                                </span>
                            </div>
                        ))}
                    </div>
                </section>

                {/* ================= VISION & MISSION ================= */}
                <section className="px-5 sm:px-8 lg:px-20 py-20 lg:py-28 bg-white">

                    <div className="max-w-screen-xl mx-auto space-y-20">

                        {/* Vision */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12 lg:gap-20">

                            <div className="space-y-6">
                                <span className="inline-flex items-center gap-2 text-[#8054b8] font-bold uppercase tracking-[0.2em] text-xs sm:text-sm">
                                    <FontAwesomeIcon icon={faLightbulb} />
                                    Our Vision
                                </span>

                                <h2 className="text-4xl sm:text-5xl font-bold font-lato text-[#101a4b] leading-tight">
                                    Building a Digital Future Without Limits.
                                </h2>

                                <p className="text-gray-600 text-base sm:text-lg leading-[1.9]">
                                    Our vision is to become a trusted digital
                                    growth partner for businesses across India.
                                    We want to make creative, practical, and
                                    effective digital solutions accessible to
                                    businesses of different sizes and industries.
                                </p>

                                <p className="text-gray-600 text-base sm:text-lg leading-[1.9]">
                                    We believe every business deserves the
                                    opportunity to build a strong identity,
                                    reach the right audience, and grow in the
                                    digital world.
                                </p>
                            </div>

                            <div className="relative">
                                <div className="absolute -inset-3 bg-gradient-to-br from-[#8054b8]/20 to-[#c4a5ff]/20 rounded-[2rem] blur-xl" />
                                <img
                                    src="/vision-img.webp"
                                    alt="Let'sTeamB vision for digital growth"
                                    loading="lazy"
                                    decoding="async"
                                    className="relative w-full h-72 sm:h-96 object-cover rounded-[2rem] shadow-xl"
                                />
                            </div>
                        </div>

                        {/* Mission */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12 lg:gap-20">

                            <div className="relative order-last lg:order-first">
                                <div className="absolute -inset-3 bg-gradient-to-br from-[#c4a5ff]/20 to-[#8054b8]/20 rounded-[2rem] blur-xl" />
                                <img
                                    src="/mission-img.webp"
                                    alt="Let'sTeamB mission and digital solutions"
                                    loading="lazy"
                                    decoding="async"
                                    className="relative w-full h-72 sm:h-96 object-cover rounded-[2rem] shadow-xl"
                                />
                            </div>

                            <div className="space-y-6">
                                <span className="inline-flex items-center gap-2 text-[#8054b8] font-bold uppercase tracking-[0.2em] text-xs sm:text-sm">
                                    <FontAwesomeIcon icon={faRocket} />
                                    Our Mission
                                </span>

                                <h2 className="text-4xl sm:text-5xl font-bold font-lato text-[#101a4b] leading-tight">
                                    Turning Business Goals Into Digital Action.
                                </h2>

                                <p className="text-gray-600 text-base sm:text-lg leading-[1.9]">
                                    Our mission is to deliver creative,
                                    technology-driven, and goal-oriented
                                    solutions that help businesses solve
                                    real challenges and build stronger
                                    digital experiences.
                                </p>

                                <p className="text-gray-600 text-base sm:text-lg leading-[1.9]">
                                    Through collaboration, thoughtful
                                    execution, and continuous improvement,
                                    we aim to make every digital interaction
                                    more meaningful for the businesses we serve.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ================= CORE VALUES ================= */}
                <section className="relative px-5 sm:px-8 lg:px-20 py-20 lg:py-28 bg-gradient-to-br from-[#f8f7ff] via-white to-[#f1ebff] overflow-hidden">

                    <div className="absolute -top-20 right-0 w-80 h-80 bg-[#c4a5ff]/20 blur-[100px] rounded-full pointer-events-none" />

                    <div className="relative max-w-screen-xl mx-auto">

                        <div className="text-center max-w-3xl mx-auto mb-14">
                            <span className="text-[#8054b8] font-bold text-xs sm:text-sm uppercase tracking-[0.2em]">
                                What Drives Us
                            </span>

                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-lato text-[#101a4b] mt-5">
                                The Values Behind Our Work.
                            </h2>

                            <p className="text-gray-600 text-base sm:text-lg mt-5 leading-relaxed">
                                Our values shape the way we think, collaborate,
                                create, and approach every business challenge.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {values.map((value, index) => (
                                <div
                                    key={index}
                                    className="group bg-white rounded-3xl p-7 border border-purple-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
                                >
                                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#29205f] to-[#8054b8] flex items-center justify-center shadow-lg shadow-purple-900/15 group-hover:scale-110 transition-transform duration-300">
                                        <FontAwesomeIcon
                                            icon={value.icon}
                                            className="text-white text-xl"
                                        />
                                    </div>

                                    <h3 className="text-xl font-bold text-[#101a4b] mt-6">
                                        {value.title}
                                    </h3>

                                    <p className="text-gray-600 text-sm leading-[1.8] mt-3">
                                        {value.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ================= FOUNDER SECTION ================= */}
                <section className="px-5 sm:px-8 lg:px-20 py-20 lg:py-28 bg-white">

                    <div className="max-w-screen-xl mx-auto">

                        <div className="text-center mb-14">
                            <span className="text-[#8054b8] font-bold text-xs sm:text-sm uppercase tracking-[0.2em]">
                                The Person Behind the Vision
                            </span>

                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-lato text-[#101a4b] mt-5">
                                Meet Our Founder.
                            </h2>
                        </div>

                        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-5 items-center gap-10 bg-gradient-to-br from-[#f8f7ff] to-[#f1ebff] rounded-[2rem] p-7 sm:p-10 border border-purple-100 shadow-lg">

                            <div className="md:col-span-2 flex justify-center">
                                <div className="relative">
                                    <div className="absolute -inset-3 rounded-full bg-gradient-to-br from-[#8054b8]/40 to-[#c4a5ff]/40 blur-xl" />

                                    <img
                                        src="/ranjan-photo.webp"
                                        alt="Ranjan Kumar, Founder of Let'sTeamB"
                                        loading="lazy"
                                        decoding="async"
                                        className="relative w-48 h-48 sm:w-60 sm:h-60 rounded-full object-cover border-4 border-white shadow-xl"
                                    />
                                </div>
                            </div>

                            <div className="md:col-span-3 text-center md:text-left">
                                <span className="text-[#8054b8] font-semibold text-sm uppercase tracking-wider">
                                    Founder
                                </span>

                                <h3 className="text-2xl sm:text-3xl font-bold text-[#101a4b] mt-2">
                                    Ranjan Kumar
                                </h3>

                                <p className="text-gray-600 leading-[1.9] mt-5">
                                    Ranjan is passionate about digital
                                    marketing, technology, and building
                                    meaningful digital experiences. His
                                    interests include SEO, paid advertising,
                                    social media marketing, and web
                                    development. Through Let'sTeamB, he aims
                                    to bring creative ideas and practical
                                    digital solutions together to help
                                    businesses strengthen their online presence.
                                </p>

                                <button
                                    type="button"
                                    onClick={() => openPopup(null)}
                                    className="inline-flex items-center gap-3 mt-7 px-6 py-3 rounded-full text-white font-semibold text-sm bg-gradient-to-r from-[#29205f] to-[#8054b8] hover:-translate-y-1 hover:shadow-lg transition-all duration-300 group"
                                >
                                    Connect With Us
                                    <FontAwesomeIcon
                                        icon={faArrowRight}
                                        className="group-hover:translate-x-1 transition-transform"
                                    />
                                </button>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ================= FINAL CTA ================= */}
                <section className="px-5 sm:px-8 lg:px-20 py-20 bg-gradient-to-br from-[#101a4b] via-[#29205f] to-[#8054b8] relative overflow-hidden">

                    <div className="absolute -top-28 -right-20 w-80 h-80 bg-[#c4a5ff]/20 blur-[100px] rounded-full" />
                    <div className="absolute -bottom-28 -left-20 w-80 h-80 bg-purple-300/20 blur-[100px] rounded-full" />

                    <div className="relative max-w-4xl mx-auto text-center">
                        <span className="text-[#c4a5ff] text-xs sm:text-sm font-bold uppercase tracking-[0.2em]">
                            Let's Create Something Great
                        </span>

                        <h2 className="text-3xl sm:text-4xl lg:text-5xl text-white font-bold font-lato mt-5 leading-tight">
                            Your Next Big Idea Deserves a Digital Partner.
                        </h2>

                        <p className="text-white/75 text-base sm:text-lg leading-relaxed mt-6 max-w-2xl mx-auto">
                            Let's discuss your goals and explore how
                            creative thinking, technology, and digital
                            marketing can help move your business forward.
                        </p>

                        <button
                            type="button"
                            onClick={() => openPopup(null)}
                            className="inline-flex items-center gap-3 mt-9 px-8 py-4 rounded-full bg-white text-[#29205f] font-bold hover:bg-[#f1ebff] hover:-translate-y-1 shadow-xl transition-all duration-300 group"
                        >
                            Start a Conversation
                            <FontAwesomeIcon
                                icon={faArrowRight}
                                className="group-hover:translate-x-1 transition-transform"
                            />
                        </button>
                    </div>
                </section>
            </main>

            <Footer />
        </>
    );
};

export default AboutUsPage;

