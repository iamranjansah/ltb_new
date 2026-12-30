
import React from "react";
import { logos } from "../data/logoTestimonial.json";

const LogoTestimonial = () => {
    const duplicatedLogos = [...logos, ...logos];

    return (
        <section className="relative w-full overflow-hidden bg-gradient-to-br from-[#101a4b] via-[#29205f] to-[#8054b8] py-16 sm:py-20">

            {/* Background Effects */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute -top-20 left-[15%] w-80 h-80 bg-[#c4a5ff]/20 rounded-full blur-[120px]" />
                <div className="absolute bottom-0 right-[15%] w-80 h-80 bg-blue-300/15 rounded-full blur-[120px]" />

                <div
                    className="absolute inset-0 opacity-[0.04]"
                    style={{
                        backgroundImage:
                            "linear-gradient(rgba(255,255,255,.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.3) 1px, transparent 1px)",
                        backgroundSize: "60px 60px",
                    }}
                />
            </div>

            <div className="relative z-10 max-w-[1450px] mx-auto">

                {/* Heading */}
                <div className="text-center px-5 mb-10 sm:mb-14">

                    <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 mb-5 backdrop-blur-md">
                        <span className="w-2 h-2 rounded-full bg-[#c4a5ff]" />
                        <span className="text-purple-100 text-[10px] sm:text-xs uppercase tracking-[0.22em] font-semibold">
                            The Brands We Work With
                        </span>
                    </div>

                    <h2 className="font-lato text-white text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
                        Good Company.
                        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#c4a5ff] via-white to-[#d6c5ff] mt-2">
                            Great Collaborations.
                        </span>
                    </h2>

                    <p className="text-white/75 text-sm sm:text-base mt-5 max-w-2xl mx-auto leading-relaxed">
                        Every brand has a story. We help bring those stories
                        to life through thoughtful design, technology and
                        digital marketing.
                    </p>
                </div>

                {/* Logo Showcase */}
                <div className="relative w-full">

                    <div className="h-px w-full bg-gradient-to-r from-transparent via-white/40 to-transparent" />

                    <div className="relative py-8 sm:py-10 overflow-hidden">

                        {/* Side Fade */}
                        <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-32 bg-gradient-to-r from-[#101a4b] via-[#29205f]/90 to-transparent z-20 pointer-events-none" />

                        <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-32 bg-gradient-to-l from-[#8054b8] via-[#8054b8]/90 to-transparent z-20 pointer-events-none" />

                        {/* Scrolling Track */}
                        <div
                            className="flex w-max items-center logo-marquee"
                            onMouseEnter={(e) => {
                                e.currentTarget.style.animationPlayState = "paused";
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.animationPlayState = "running";
                            }}
                        >
                            {duplicatedLogos.map((logo, index) => (
                                <div
                                    key={`${logo.brandName}-${index}`}
                                    className="group relative flex-shrink-0 w-[165px] sm:w-[220px] md:w-[240px] px-3 sm:px-5"
                                >
                                    {/* White Logo Card */}
                                    <div className="relative h-24 sm:h-28 flex items-center justify-center rounded-2xl bg-white border border-white/80 shadow-lg shadow-[#101a4b]/20 px-4 transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-2xl group-hover:shadow-[#c4a5ff]/20">

                                        {/* Soft Card Glow */}
                                        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white via-white to-[#f3eeff] opacity-100" />

                                        <img
                                            src={`/${logo.url}`}
                                            alt={logo.altText || `${logo.brandName} logo`}
                                            loading="lazy"
                                            className="relative z-10 max-h-14 sm:max-h-16 max-w-[130px] sm:max-w-[165px] w-auto h-auto object-contain opacity-100 transition-transform duration-500 group-hover:scale-110"
                                        />

                                        {/* Decorative Corner */}
                                        <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#8054b8]/20 group-hover:bg-[#8054b8] transition-colors" />
                                    </div>

                                    {/* Brand Tooltip */}
                                    <div className="absolute left-1/2 -bottom-1 -translate-x-1/2 translate-y-full opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none z-30">
                                        <div className="relative bg-white text-[#29205f] font-semibold border border-purple-100 text-[10px] sm:text-xs px-3 py-2 rounded-lg shadow-xl whitespace-nowrap">
                                            {logo.brandName}
                                            <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-white border-l border-t border-purple-100 rotate-45" />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="h-px w-full bg-gradient-to-r from-transparent via-white/40 to-transparent" />
                </div>

                {/* Bottom Text */}
                <div className="flex items-center justify-center gap-3 mt-9 px-5">
                    <div className="h-px w-8 sm:w-14 bg-gradient-to-r from-transparent to-[#c4a5ff]" />

                    <p className="text-white/75 text-[10px] sm:text-xs tracking-[0.15em] uppercase text-center">
                        Built on creativity. Driven by collaboration.
                    </p>

                    <div className="h-px w-8 sm:w-14 bg-gradient-to-l from-transparent to-[#c4a5ff]" />
                </div>
            </div>

            {/* Scrolling Animation */}
            <style>{`
                .logo-marquee {
                    animation: logoScroll 35s linear infinite;
                    will-change: transform;
                }

                @keyframes logoScroll {
                    from {
                        transform: translateX(0);
                    }
                    to {
                        transform: translateX(-50%);
                    }
                }

                @media (prefers-reduced-motion: reduce) {
                    .logo-marquee {
                        animation: none;
                    }
                }
            `}</style>
        </section>
    );
};

export default LogoTestimonial;
