import React from 'react';
import { logos } from '../data/logoTestimonial.json';

const LogoTestimonial = () => {
    // Duplicate logos for seamless scrolling
    const duplicatedLogos = [...logos, ...logos];

    return (
        <section className={`text-center mt-16`}>
            <h2 className="text-2xl sm:text-3xl font-lato font-bold text-[#101a4b] mb-10">
                Trusted By Leading Brands
            </h2>
            <div className={`relative bg-gradient-to-br from-gray-50 to-white py-4 sm:py-6 overflow-hidden`}>
                {/* Subtle background elements */}
                <div className="absolute inset-0">
                    <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-50 rounded-full mix-blend-multiply filter blur-xl opacity-40"></div>
                    <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-50 rounded-full mix-blend-multiply filter blur-xl opacity-40"></div>
                </div>

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    {/* Auto-scrolling Logo Container */}
                    <div className="relative w-full overflow-hidden">
                        {/* === MODIFIED: Slightly smaller fades on mobile === */}
                        <div className="absolute left-0 top-0 bottom-0 w-10 sm:w-20 bg-gradient-to-r from-gray-50 to-transparent z-10 pointer-events-none"></div>
                        <div className="absolute right-0 top-0 bottom-0 w-10 sm:w-20 bg-gradient-to-l from-gray-50 to-transparent z-10 pointer-events-none"></div>

                        {/* Scrolling container */}
                        <div
                            // === MODIFIED: Tighter spacing on mobile ===
                            className="flex items-center space-x-4 sm:space-x-16"
                            style={{
                                width: 'fit-content',
                                animation: 'logoScroll 30s linear infinite',
                            }}
                            onMouseEnter={(e) => { e.currentTarget.style.animationPlayState = 'paused'; }}
                            onMouseLeave={(e) => { e.currentTarget.style.animationPlayState = 'running'; }}
                        >
                            {duplicatedLogos.map((logo, index) => (
                                <div
                                    key={`${logo.brandName}-${index}`}
                                    // === MODIFIED: Larger min-width for logos on mobile ===
                                    className="group relative flex items-center justify-center flex-shrink-0 min-w-[140px] sm:min-w-[180px]"
                                >
                                    {/* Logo container */}
                                    <div className="relative p-6 w-full h-20 flex items-center justify-center">
                                        <img
                                            src={`/${logo.url}`}
                                            alt={logo.altText}
                                            className="
                                                max-h-18 max-w-[130px] sm:max-w-[140px] w-full h-auto
                                                object-contain
                                                filter grayscale opacity-50
                                                transition-all duration-400 ease-out
                                                group-hover:grayscale-0 group-hover:opacity-100
                                                group-hover:scale-105
                                                transform
                                            "
                                            loading="lazy"
                                        />
                                    </div>

                                    {/* Optional tooltip */}
                                    <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 translate-y-full opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none">
                                        <div className="bg-gray-800 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                                            {logo.brandName}
                                            <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-gray-800 rotate-45"></div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default LogoTestimonial;