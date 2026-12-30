
import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faGlobeAsia,
    faChartLine,
    faPaintBrush,
    faBolt,
    faVideo,
    faBullseye,
    faArrowRight,
    faCheck,
} from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";

const reasons = [
    {
        id: 1,
        number: "01",
        title: "Pune-Based, Pan-India Reach",
        description:
            "Growing from Pune, we help startups, small businesses, and established brands strengthen their digital presence and reach customers across India.",
        icon: faGlobeAsia,
        highlight: "Local understanding. Wider reach.",
    },
    {
        id: 2,
        number: "02",
        title: "Performance-Driven Marketing",
        description:
            "We combine SEO, Google Ads, and Meta Ads strategies to improve online visibility, attract relevant audiences, and generate quality business leads.",
        icon: faChartLine,
        highlight: "Strategy backed by data.",
    },
    {
        id: 3,
        number: "03",
        title: "Creative Content & UGC Videos",
        description:
            "From eye-catching graphics and social media content to creator-style UGC videos and promotional ads, we create content that connects with your audience.",
        icon: faVideo,
        highlight: "Content that connects.",
    },
    {
        id: 4,
        number: "04",
        title: "Technology That Scales",
        description:
            "We build responsive websites and practical digital solutions designed to support your business goals and future growth.",
        icon: faBolt,
        highlight: "Built for your next stage.",
    },
    {
        id: 5,
        number: "05",
        title: "Creative Brand Identity",
        description:
            "We help businesses build a consistent brand image through thoughtful graphic design, visual communication, and creative marketing materials.",
        icon: faPaintBrush,
        highlight: "Make your brand memorable.",
    },
    {
        id: 6,
        number: "06",
        title: "Strategies Built Around Your Goals",
        description:
            "Every business is different. We focus on understanding your objectives and creating digital strategies aligned with your audience and growth priorities.",
        icon: faBullseye,
        highlight: "Your goals come first.",
    },
];

const WhyChooseUs = () => {
    return (
        <section
            className="relative w-full overflow-hidden bg-gradient-to-br from-[#f8f7ff] via-white to-[#f1ebff] py-20 lg:py-28 px-5 sm:px-8 lg:px-12 font-poppins"
            aria-labelledby="why-choose-heading"
        >
            {/* Background Effects */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute -top-28 -left-24 w-96 h-96 bg-[#c4a5ff]/20 rounded-full blur-[110px]" />
                <div className="absolute -bottom-28 -right-24 w-96 h-96 bg-[#8054b8]/10 rounded-full blur-[110px]" />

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
                <div className="max-w-3xl mx-auto text-center mb-14 lg:mb-20">

                    <div className="inline-flex items-center gap-2 bg-[#8054b8]/10 border border-[#8054b8]/15 text-[#8054b8] px-5 py-2 rounded-full text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] mb-6">
                        <span className="w-2 h-2 rounded-full bg-[#8054b8]" />
                        The Let'sTeamB Difference
                    </div>

                    <h2
                        id="why-choose-heading"
                        className="text-3xl sm:text-4xl lg:text-5xl xl:text-[3.5rem] font-bold font-lato text-[#101a4b] leading-tight"
                    >
                        Why Choose Let'sTeamB?

                        <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-[#8054b8] via-[#65419b] to-[#29205f]">
                            More Than Just an Agency.
                        </span>
                    </h2>

                    <p className="text-gray-600 text-sm sm:text-base lg:text-lg mt-6 leading-relaxed">
                        Your business deserves more than ordinary marketing.
                        We bring creativity, technology, and strategic thinking
                        together to help brands build a stronger digital presence
                        and move towards meaningful growth.
                    </p>
                </div>

                {/* Reasons Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">

                    {reasons.map((reason) => (
                        <article
                            key={reason.id}
                            className="group relative bg-white/90 backdrop-blur-xl border border-[#e9e2f7] rounded-3xl p-7 sm:p-8 shadow-lg shadow-[#29205f]/[0.04] hover:shadow-2xl hover:shadow-[#8054b8]/15 hover:-translate-y-2 hover:border-[#c4a5ff] transition-all duration-500 overflow-hidden"
                        >
                            {/* Hover Gradient */}
                            <div className="absolute inset-0 bg-gradient-to-br from-[#f3eeff] via-white to-[#f8f7ff] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            <div className="relative z-10">

                                {/* Icon & Number */}
                                <div className="flex items-center justify-between mb-7">

                                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#29205f] to-[#8054b8] flex items-center justify-center text-white shadow-lg shadow-[#8054b8]/25 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                                        <FontAwesomeIcon
                                            icon={reason.icon}
                                            className="text-2xl"
                                        />
                                    </div>

                                    <span className="text-4xl font-bold font-lato text-[#8054b8]/10 group-hover:text-[#8054b8]/25 transition-colors">
                                        {reason.number}
                                    </span>
                                </div>

                                {/* Title */}
                                <h3 className="text-xl sm:text-2xl font-bold font-lato text-[#101a4b] leading-snug group-hover:text-[#65419b] transition-colors">
                                    {reason.title}
                                </h3>

                                {/* Description */}
                                <p className="text-gray-500 text-sm sm:text-[15px] leading-relaxed mt-4">
                                    {reason.description}
                                </p>

                                {/* Highlight */}
                                <div className="flex items-center gap-3 mt-7 pt-5 border-t border-[#eee8f7]">
                                    <span className="w-6 h-6 rounded-full bg-[#8054b8]/10 flex items-center justify-center shrink-0">
                                        <FontAwesomeIcon
                                            icon={faCheck}
                                            className="text-[#8054b8] text-[10px]"
                                        />
                                    </span>

                                    <span className="text-[#65419b] text-xs sm:text-sm font-semibold">
                                        {reason.highlight}
                                    </span>
                                </div>
                            </div>
                        </article>
                    ))}

                </div>

                {/* CTA Banner */}
                <div className="relative mt-16 lg:mt-20 rounded-3xl overflow-hidden bg-gradient-to-r from-[#101a4b] via-[#29205f] to-[#8054b8] p-8 sm:p-10 lg:p-12 shadow-xl shadow-[#29205f]/15">

                    {/* Decorative Glow */}
                    <div className="absolute -right-10 -top-20 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
                    <div className="absolute -left-10 -bottom-20 w-64 h-64 bg-[#c4a5ff]/15 rounded-full blur-3xl" />

                    <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-7">

                        <div className="text-center md:text-left">
                            <p className="text-[#c4a5ff] text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] mb-3">
                                Let's Grow Together
                            </p>

                            <h3 className="text-white text-2xl sm:text-3xl lg:text-4xl font-bold font-lato">
                                Ready to Move Your Brand Forward?
                            </h3>

                            <p className="text-white/70 text-sm sm:text-base mt-3 max-w-xl">
                                Let's turn your business goals into a clear
                                digital growth plan.
                            </p>
                        </div>

                        <Link
                            to="/portfolio"
                            className="shrink-0 inline-flex items-center gap-3 bg-white text-[#29205f] rounded-full px-7 py-4 font-bold text-sm sm:text-base shadow-lg hover:bg-[#f1ebff] hover:-translate-y-1 transition-all duration-300 group"
                        >
                            Explore Our Work

                            <FontAwesomeIcon
                                icon={faArrowRight}
                                className="group-hover:translate-x-1 transition-transform"
                            />
                        </Link>
                    </div>
                </div>

                {/* Location */}
                <p className="text-center text-gray-500 text-sm mt-9">
                    Growing in Pune. Building for businesses across India.
                </p>
            </div>
        </section>
    );
};

export default WhyChooseUs;
