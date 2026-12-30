
import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faArrowRight,
    faArrowUpRightFromSquare,
    faPlay,
    faBolt,
    faGlobe,
    faBullhorn,
    faCode,
    faPalette,
    faVideo,
    faMagnifyingGlass,
    faChartLine,
    faLocationDot,
    faCheck,
} from "@fortawesome/free-solid-svg-icons";

import Header from "./Header.jsx";
import { useCalendly } from "@/context/CalendlyContext.jsx";

const HeroSection = () => {
    const { openCalendlyPopup } = useCalendly();
    const [isPlaying, setIsPlaying] = useState(false);

    const services = [
        { name: "Web Development", icon: faCode },
        { name: "Performance Marketing", icon: faBullhorn },
        { name: "SEO", icon: faMagnifyingGlass },
        { name: "Video & UGC", icon: faVideo },
        { name: "Creative Design", icon: faPalette },
    ];

    return (
        <main className="w-full overflow-hidden bg-[#080914] text-white">

            {/* ================= HERO ================= */}
            <section className="relative min-h-screen bg-[#080914]">

                {/* Background effects */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden">
                    <div className="absolute w-[600px] h-[600px] rounded-full bg-violet-700/20 blur-[150px] -top-64 -left-40" />
                    <div className="absolute w-[550px] h-[550px] rounded-full bg-blue-600/15 blur-[150px] top-40 -right-60" />
                    <div className="absolute inset-0 opacity-[0.07]"
                        style={{
                            backgroundImage:
                                "linear-gradient(rgba(255,255,255,.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.3) 1px, transparent 1px)",
                            backgroundSize: "65px 65px",
                        }}
                    />
                </div>

                <div className="relative z-20 px-4 sm:px-8 md:px-12 lg:px-20 pt-4">
                    <Header />
                </div>

                {/* Main content */}
                <div className="relative z-10 max-w-[1450px] mx-auto px-5 sm:px-8 lg:px-20 pt-16 md:pt-24 lg:pt-28 pb-24">

                    <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-16 lg:gap-10">

                        {/* LEFT CONTENT */}
                        <div className="relative z-20">

                            {/* Location tag */}
                            <div className="inline-flex items-center gap-2 border border-white/10 bg-white/[0.05] rounded-full px-4 py-2 mb-8 backdrop-blur-xl">
                                <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_12px_#34d399]" />
                                <span className="text-xs sm:text-sm text-gray-300 tracking-wide">
                                    <FontAwesomeIcon icon={faLocationDot} className="mr-2 text-purple-300" />
                                    Growing in Pune · Working Across India
                                </span>
                            </div>

                            {/* Main heading */}
                            <h1 className="font-lato font-bold text-[3.2rem] sm:text-6xl md:text-7xl lg:text-[5.4rem] leading-[1.02] tracking-[-0.045em]">
                                We Make
                                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#c4a5ff] via-[#a78bfa] to-[#65c9ff]">
                                    Brands
                                </span>
                                <span className="block">Impossible</span>
                                <span className="block">to Ignore<span className="text-purple-400">.</span></span>
                            </h1>

                            {/* Description */}
                            <p className="mt-7 max-w-xl text-gray-400 text-sm sm:text-base md:text-lg leading-relaxed">
                                We combine technology, creativity and performance
                                marketing to help ambitious businesses build a
                                powerful digital presence and grow with confidence.
                            </p>

                            {/* CTA */}
                            <div className="flex flex-col sm:flex-row gap-4 mt-9">

                                <button
                                    onClick={openCalendlyPopup}
                                    className="group inline-flex items-center justify-center gap-3 rounded-full px-7 py-4 bg-gradient-to-r from-violet-600 to-indigo-500 text-white font-semibold text-sm sm:text-base shadow-[0_10px_40px_rgba(124,58,237,0.3)] hover:shadow-[0_10px_50px_rgba(124,58,237,0.5)] hover:-translate-y-1 transition-all duration-300"
                                >
                                    Let's Talk Growth
                                    <FontAwesomeIcon
                                        icon={faArrowRight}
                                        className="group-hover:translate-x-1 transition-transform"
                                    />
                                </button>

                                <a
                                    href="#agency-showreel"
                                    className="inline-flex items-center justify-center gap-3 rounded-full px-7 py-4 border border-white/15 bg-white/[0.04] text-white text-sm sm:text-base hover:bg-white/10 hover:border-white/30 transition-all duration-300"
                                >
                                    Explore Our Work
                                    <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="text-gray-400" />
                                </a>
                            </div>

                            {/* Trust line */}
                            <div className="flex items-center gap-3 mt-9">
                                <div className="flex -space-x-2">
                                    {["A", "B", "C"].map((letter, index) => (
                                        <div
                                            key={letter}
                                            className="w-8 h-8 rounded-full border-2 border-[#111322] flex items-center justify-center text-[10px] font-bold"
                                            style={{
                                                background: ["#7652bb", "#356c9b", "#9b5b87"][index],
                                            }}
                                        >
                                            {letter}
                                        </div>
                                    ))}
                                </div>
                                <p className="text-xs sm:text-sm text-gray-400">
                                    Creative thinking. Smart execution. Real collaboration.
                                </p>
                            </div>
                        </div>

                        {/* RIGHT VISUAL */}
                        <div className="relative w-full max-w-[590px] mx-auto lg:ml-auto mt-4 lg:mt-0">

                            {/* Main glow */}
                            <div className="absolute inset-10 bg-violet-600/25 blur-[100px] rounded-full" />

                            {/* Main visual card */}
                            <div className="relative rounded-[30px] border border-white/10 bg-[#111322]/90 backdrop-blur-2xl p-4 sm:p-6 shadow-[0_30px_100px_rgba(0,0,0,0.5)]">

                                {/* Card top bar */}
                                <div className="flex items-center justify-between pb-5 border-b border-white/10">
                                    <div className="flex items-center gap-2">
                                        <div className="flex gap-1.5">
                                            <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                                            <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                                            <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
                                        </div>
                                        <span className="text-xs text-gray-500 ml-2">
                                            letsteamb.digital
                                        </span>
                                    </div>
                                    <span className="text-[10px] text-emerald-300 border border-emerald-400/20 bg-emerald-400/10 rounded-full px-3 py-1">
                                        DIGITAL STUDIO
                                    </span>
                                </div>

                                {/* Central visual */}
                                <div className="relative mt-5 min-h-[260px] sm:min-h-[330px] rounded-2xl overflow-hidden bg-gradient-to-br from-[#211447] via-[#34206b] to-[#111b3c]">

                                    {/* Decorative circles */}
                                    <div className="absolute w-64 h-64 border border-white/10 rounded-full left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />
                                    <div className="absolute w-48 h-48 border border-white/10 rounded-full left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />
                                    <div className="absolute w-32 h-32 border border-white/10 rounded-full left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />

                                    {/* Center graphic */}
                                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                                        <div className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-[35px] rotate-[-12deg] bg-gradient-to-br from-violet-400 via-purple-600 to-indigo-700 shadow-[0_20px_70px_rgba(139,92,246,0.5)] flex items-center justify-center">
                                            <div className="absolute inset-2 rounded-[28px] border border-white/30" />
                                            <span className="text-6xl sm:text-7xl font-black tracking-tighter text-white drop-shadow-lg rotate-[12deg]">
                                                B<span className="text-purple-200">.</span>
                                            </span>
                                        </div>
                                    </div>

                                    {/* Floating top card */}
                                    <div className="absolute top-5 left-4 sm:left-7 rounded-xl border border-white/15 bg-[#17172b]/90 backdrop-blur-xl p-3 shadow-xl animate-[float_5s_ease-in-out_infinite]">
                                        <div className="flex items-center gap-2">
                                            <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
                                                <FontAwesomeIcon icon={faGlobe} className="text-blue-300 text-sm" />
                                            </div>
                                            <div>
                                                <p className="text-[10px] text-gray-400">WEB EXPERIENCE</p>
                                                <p className="text-xs font-semibold">Built to Impress</p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Floating bottom card */}
                                    <div className="absolute bottom-5 right-4 sm:right-7 rounded-xl border border-white/15 bg-[#17172b]/90 backdrop-blur-xl p-3 shadow-xl animate-[float_6s_ease-in-out_infinite]">
                                        <div className="flex items-center gap-2">
                                            <div className="w-8 h-8 rounded-lg bg-pink-500/20 flex items-center justify-center">
                                                <FontAwesomeIcon icon={faBolt} className="text-pink-300 text-sm" />
                                            </div>
                                            <div>
                                                <p className="text-[10px] text-gray-400">CREATIVE ENERGY</p>
                                                <p className="text-xs font-semibold">Ideas in Motion</p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Side decorative tag */}
                                    <div className="absolute top-1/2 right-3 -translate-y-1/2 hidden sm:block">
                                        <span className="text-[9px] tracking-[0.25em] text-white/40 [writing-mode:vertical-rl]">
                                            THINK · CREATE · GROW
                                        </span>
                                    </div>

                                    <div className="absolute top-5 right-5 text-white/40 text-xs">
                                        EST. FOR GROWTH
                                    </div>
                                </div>

                                {/* Services cards */}
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mt-4">
                                    {services.map((service) => (
                                        <div
                                            key={service.name}
                                            className="flex items-center gap-2 rounded-xl border border-white/[0.07] bg-white/[0.035] px-3 py-3 hover:bg-white/[0.08] hover:border-purple-400/30 transition-all duration-300"
                                        >
                                            <FontAwesomeIcon
                                                icon={service.icon}
                                                className="text-purple-300 text-sm"
                                            />
                                            <span className="text-[10px] sm:text-xs text-gray-300">
                                                {service.name}
                                            </span>
                                        </div>
                                    ))}
                                </div>

                                {/* Bottom card footer */}
                                <div className="flex items-center justify-between mt-5 pt-4 border-t border-white/10">
                                    <span className="text-[10px] sm:text-xs text-gray-500 tracking-wide">
                                        ONE PARTNER. COMPLETE DIGITAL SOLUTIONS.
                                    </span>
                                    <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="text-purple-300 text-xs" />
                                </div>
                            </div>

                            {/* Floating badge */}
                            <div className="absolute -bottom-8 -left-2 sm:-left-8 rounded-2xl border border-white/10 bg-[#17172b] shadow-2xl px-4 py-3 flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-500 flex items-center justify-center">
                                    <FontAwesomeIcon icon={faChartLine} className="text-white" />
                                </div>
                                <div>
                                    <p className="text-xs font-semibold text-white">Built Around Your Goals</p>
                                    <p className="text-[10px] text-gray-400">Strategy meets creativity</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom ticker */}
                <div className="relative z-10 border-y border-white/10 bg-white/[0.025] overflow-hidden">
                    <div className="flex items-center justify-center flex-wrap gap-x-7 gap-y-3 px-4 py-5 text-[10px] sm:text-xs tracking-[0.16em] text-gray-400 uppercase">
                        <span>Think Bold</span>
                        <span className="text-purple-400">✳</span>
                        <span>Create Better</span>
                        <span className="text-purple-400">✳</span>
                        <span>Market Smarter</span>
                        <span className="text-purple-400">✳</span>
                        <span>Grow Faster</span>
                        <span className="text-purple-400">✳</span>
                        <span>Stay Ahead</span>
                    </div>
                </div>
            </section>

            {/* ================= SHOWREEL ================= */}
            <section
                id="agency-showreel"
                className="relative bg-[#080914] px-4 sm:px-8 lg:px-20 py-24 sm:py-28"
            >
                <div className="max-w-[1200px] mx-auto">

                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
                        <div>
                            <p className="text-purple-300 text-xs tracking-[0.25em] uppercase mb-4">
                                A closer look at our world
                            </p>
                            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
                                Creativity in
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-blue-300"> Action.</span>
                            </h2>
                        </div>
                        <p className="text-gray-500 text-sm max-w-sm leading-relaxed">
                            Get to know our approach to building digital
                            experiences, creative campaigns and stronger brands.
                        </p>
                    </div>

                    {/* Video */}
                    <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-[#151326] shadow-[0_30px_100px_rgba(0,0,0,0.4)]">
                        <div className="relative aspect-video">
                            {isPlaying ? (
                                <iframe
                                    src="https://player.vimeo.com/video/1115069254?autoplay=1&muted=0&controls=1&title=0&byline=0&portrait=0&pip=0&dnt=1"
                                    title="Let'sTeamB Agency Showreel"
                                    className="absolute inset-0 w-full h-full"
                                    allow="autoplay; fullscreen; picture-in-picture"
                                    allowFullScreen
                                />
                            ) : (
                                <button
                                    type="button"
                                    onClick={() => setIsPlaying(true)}
                                    aria-label="Play Let'sTeamB showreel"
                                    className="absolute inset-0 w-full h-full group text-left"
                                >
                                    <img
                                        src="/hero-section-img-lets-teamb.webp"
                                        alt="Let'sTeamB creative agency showreel"
                                        className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-r from-[#080914]/80 via-[#080914]/20 to-transparent" />

                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="w-16 h-16 sm:w-24 sm:h-24 rounded-full bg-white text-purple-700 flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-300">
                                            <FontAwesomeIcon icon={faPlay} className="ml-1 text-xl sm:text-2xl" />
                                        </div>
                                    </div>

                                    <div className="absolute bottom-6 left-6 sm:bottom-10 sm:left-10">
                                        <p className="text-purple-200 text-[10px] sm:text-xs tracking-[0.25em] uppercase mb-2">
                                            Let'sTeamB Showreel
                                        </p>
                                        <p className="text-white text-xl sm:text-3xl font-bold">
                                            We create. You grow.
                                        </p>
                                    </div>
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Final CTA */}
                    <div className="mt-16 sm:mt-20 rounded-3xl border border-white/10 bg-gradient-to-r from-[#211644] via-[#17172c] to-[#10203d] p-7 sm:p-10 md:p-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-7">
                        <div>
                            <p className="text-purple-300 text-xs uppercase tracking-[0.2em] mb-3">
                                Your next move starts here
                            </p>
                            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-tight">
                                Ready to make your brand
                                <span className="text-purple-300"> stand out?</span>
                            </h3>
                            <p className="text-gray-400 text-sm mt-3">
                                Let's build something worth remembering.
                            </p>
                        </div>

                        <button
                            onClick={openCalendlyPopup}
                            className="shrink-0 inline-flex items-center gap-3 rounded-full px-7 py-4 bg-white text-[#17132e] font-semibold text-sm hover:bg-purple-100 hover:-translate-y-1 transition-all duration-300"
                        >
                            Start a Conversation
                            <FontAwesomeIcon icon={faArrowRight} />
                        </button>
                    </div>
                </div>
            </section>

            {/* Local animation keyframes */}
            <style>{`
                @keyframes float {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-10px); }
                }
            `}</style>
        </main>
    );
};

export default HeroSection;
