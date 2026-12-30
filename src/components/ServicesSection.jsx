
import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faCode,
    faChartColumn,
    faPenRuler,
    faChartLine,
    faVideo,
    faBullhorn,
    faArrowRight,
    faCheck,
} from "@fortawesome/free-solid-svg-icons";
import { usePopup } from "../context/PopupContext.jsx";

const ServicesSection = () => {
    const { openPopup } = usePopup();

    const services = [
        {
            name: "Web Development",
            description:
                "Building responsive, modern, and high-performance websites that help businesses grow.",
            icon: faCode,
            number: "01",
            features: ["Business Websites", "Custom Web Applications"],
        },
        {
            name: "Google and Meta Ads",
            description:
                "Generating quality leads and increasing sales through targeted advertising campaigns.",
            icon: faChartColumn,
            number: "02",
            features: ["Google Ads", "Facebook & Instagram Ads"],
        },
        {
            name: "Video and Reels Editing",
            description:
                "Creating engaging videos and reels that capture attention and strengthen your brand.",
            icon: faVideo,
            number: "03",
            features: ["Social Media Reels", "Promotional Videos"],
        },
        {
            name: "UGC Video Creation & Video Ads",
            description:
                "Creating authentic product videos, testimonials, demos, and promotional ad creatives.",
            icon: faBullhorn,
            number: "04",
            features: ["Creator-Style Videos", "Performance Ad Creatives"],
        },
        {
            name: "Graphic Designing",
            description:
                "Designing creative brand identities, social media graphics, and marketing materials.",
            icon: faPenRuler,
            number: "05",
            features: ["Brand Identity", "Social Media Creatives"],
        },
        {
            name: "SEO Optimization",
            description:
                "Improving your search engine visibility to attract relevant traffic and organic leads.",
            icon: faChartLine,
            number: "06",
            features: ["On-Page SEO", "Technical & Local SEO"],
        },
    ];

    return (
        <section
            className="relative w-full overflow-hidden px-5 sm:px-8 lg:px-12 py-20 lg:py-28 font-poppins bg-gradient-to-br from-[#f8f7ff] via-white to-[#f1ebff]"
            aria-labelledby="services-heading"
        >
            {/* Background Effects */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute -top-24 left-0 w-80 h-80 bg-[#c4a5ff]/20 rounded-full blur-[110px]" />
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#8054b8]/10 rounded-full blur-[120px]" />

                <div
                    className="absolute inset-0 opacity-[0.025]"
                    style={{
                        backgroundImage:
                            "linear-gradient(#29205f 1px, transparent 1px), linear-gradient(90deg, #29205f 1px, transparent 1px)",
                        backgroundSize: "55px 55px",
                    }}
                />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto">

                {/* Section Heading */}
                <div className="text-center max-w-3xl mx-auto">

                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#8054b8]/10 border border-[#8054b8]/15 text-[#8054b8] mb-6">
                        <span className="w-2 h-2 rounded-full bg-[#8054b8]" />
                        <span className="font-semibold text-xs sm:text-sm uppercase tracking-[0.18em]">
                            What We Do
                        </span>
                    </div>

                    <h2
                        id="services-heading"
                        className="font-lato text-3xl sm:text-4xl lg:text-5xl xl:text-[3.5rem] leading-tight font-bold text-[#101a4b]"
                    >
                        Complete Digital Solutions

                        <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-[#8054b8] via-[#65419b] to-[#29205f]">
                            To Grow Your Business.
                        </span>
                    </h2>

                    <p className="text-gray-600 text-sm sm:text-base lg:text-lg mt-6 leading-relaxed">
                        From building your online presence to reaching the
                        right audience, we bring creativity, technology and
                        strategic thinking together to help your business move forward.
                    </p>
                </div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 mt-14 lg:mt-20">

                    {services.map((service) => (
                        <article
                            key={service.name}
                            className="group relative flex flex-col bg-white/90 backdrop-blur-xl border border-[#e9e2f7] rounded-3xl p-7 sm:p-8 shadow-lg shadow-[#29205f]/[0.04] hover:shadow-2xl hover:shadow-[#8054b8]/15 hover:-translate-y-2 hover:border-[#c4a5ff] transition-all duration-500 overflow-hidden"
                        >
                            {/* Hover Background */}
                            <div className="absolute inset-0 bg-gradient-to-br from-[#f3eeff] via-white to-[#f8f7ff] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            {/* Card Content */}
                            <div className="relative z-10 flex flex-col h-full">

                                {/* Top Row */}
                                <div className="flex items-center justify-between mb-7">

                                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#29205f] to-[#8054b8] flex items-center justify-center text-white text-2xl shadow-lg shadow-[#8054b8]/25 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                                        <FontAwesomeIcon icon={service.icon} />
                                    </div>

                                    <span className="text-4xl font-bold font-lato text-[#8054b8]/10 group-hover:text-[#8054b8]/25 transition-colors duration-300">
                                        {service.number}
                                    </span>
                                </div>

                                {/* Service Title */}
                                <h3 className="text-xl sm:text-2xl font-bold font-lato text-[#101a4b] leading-snug group-hover:text-[#65419b] transition-colors">
                                    {service.name}
                                </h3>

                                {/* Description */}
                                <p className="text-gray-500 text-sm sm:text-[15px] leading-relaxed mt-4">
                                    {service.description}
                                </p>

                                {/* Features */}
                                <div className="flex flex-col gap-3 mt-6 mb-8">
                                    {service.features.map((feature) => (
                                        <div
                                            key={feature}
                                            className="flex items-center gap-3 text-sm text-[#29205f]/80"
                                        >
                                            <span className="w-5 h-5 rounded-full bg-[#8054b8]/10 flex items-center justify-center shrink-0">
                                                <FontAwesomeIcon
                                                    icon={faCheck}
                                                    className="text-[#8054b8] text-[10px]"
                                                />
                                            </span>

                                            {feature}
                                        </div>
                                    ))}
                                </div>

                                {/* CTA */}
                                <div className="mt-auto pt-5 border-t border-[#eee8f7]">
                                    <button
                                        type="button"
                                        onClick={() => openPopup(service.name)}
                                        aria-label={`Get started with ${service.name}`}
                                        className="w-full flex items-center justify-between text-[#65419b] font-semibold text-sm group/button"
                                    >
                                        <span className="group-hover/button:text-[#29205f] transition-colors">
                                            Let's Discuss
                                        </span>

                                        <span className="w-9 h-9 rounded-full bg-[#f1ebff] flex items-center justify-center group-hover/button:bg-gradient-to-r group-hover/button:from-[#29205f] group-hover/button:to-[#8054b8] group-hover/button:text-white group-hover/button:translate-x-1 transition-all duration-300">
                                            <FontAwesomeIcon
                                                icon={faArrowRight}
                                                className="text-xs"
                                            />
                                        </span>
                                    </button>
                                </div>
                            </div>
                        </article>
                    ))}

                </div>

                {/* Bottom CTA Banner */}
                <div className="relative mt-16 lg:mt-20 overflow-hidden rounded-3xl bg-gradient-to-r from-[#101a4b] via-[#29205f] to-[#8054b8] p-7 sm:p-10 lg:p-12 shadow-xl shadow-[#29205f]/15">

                    {/* Decorative Elements */}
                    <div className="absolute -right-10 -top-20 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
                    <div className="absolute -left-10 -bottom-20 w-64 h-64 bg-[#c4a5ff]/15 rounded-full blur-3xl" />

                    <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-7">

                        <div className="text-center md:text-left">
                            <p className="text-[#c4a5ff] text-xs sm:text-sm uppercase tracking-[0.2em] font-semibold mb-3">
                                Have a Project in Mind?
                            </p>

                            <h3 className="text-white text-2xl sm:text-3xl lg:text-4xl font-bold font-lato">
                                Let's Build Something Great.
                            </h3>

                            <p className="text-white/70 text-sm sm:text-base mt-3 max-w-xl">
                                Tell us about your goals. Let's explore how
                                the right digital solutions can help your business.
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={() => openPopup("General Enquiry")}
                            className="shrink-0 inline-flex items-center gap-3 bg-white text-[#29205f] px-7 py-4 rounded-full font-bold text-sm sm:text-base shadow-lg hover:bg-[#f1ebff] hover:-translate-y-1 transition-all duration-300 group"
                        >
                            Start a Conversation

                            <FontAwesomeIcon
                                icon={faArrowRight}
                                className="group-hover:translate-x-1 transition-transform"
                            />
                        </button>
                    </div>
                </div>

                {/* Location Positioning */}
                <div className="flex flex-wrap justify-center items-center gap-2 mt-10 text-center">
                    <span className="w-2 h-2 rounded-full bg-[#8054b8]" />

                    <p className="text-sm text-gray-500">
                        Growing in Pune. Building for businesses across India.
                    </p>
                </div>

            </div>
        </section>
    );
};

export default ServicesSection;
