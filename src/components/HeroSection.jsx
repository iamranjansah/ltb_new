import React from 'react';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleRight, faCircleArrowDown, faLocationArrow } from "@fortawesome/free-solid-svg-icons";
import Header from "./Header.jsx";

const HeroSection = () => {
    return (
        <>
            <div className="flex flex-col items-center justify-center w-full">
                <div className="flex flex-col items-center justify-start font-poppins bg-gradient-to-b from-[#101a4b] to-purple-400 pt-4 px-4 sm:px-8 md:px-16 lg:px-28 pb-20 sm:pb-28 md:pb-32 h-auto lg:h-[90vh] curved-bottom relative w-full">

                    {/* Header */}
                    <Header />

                    {/* Hero Section */}
                    <div className="flex flex-col items-center justify-center gap-6 sm:gap-8 w-full">
                        <div className="flex flex-col items-center justify-center text-white gap-4 w-full">
                            <div className="flex items-start gap-2 w-full sm:w-[90%] md:w-[80%] lg:w-[75%] relative text-[1.6rem] xs:text-[2rem] md:text-[3rem] lg:text-[4rem]">
                                <FontAwesomeIcon icon={faAngleRight} className="absolute text-[#B589D6] rotate-25 -top-4 left-0 md:-left-5 lg:left-0" />
                                <h1 className="font-lato text-center leading-tight md:leading-[3.5rem] lg:leading-[4.5rem]">
                                    Ready to Build Your Complete Digital Presence?
                                </h1>
                            </div>
                            <p className="text-[0.9rem] sm:text-base text-center">
                                Get websites, SEO, Ads, Graphics & Videos that actually drive business growth.
                            </p>
                            <p className="text-xs sm:text-sm text-gray-300 mt-3 flex items-center justify-center gap-2">
                                <img src={`verified.png`} alt="verified-icon" className="w-5 sm:w-6 md:w-8" />
                                Trusted by 20+ Growing Indian Businesses
                            </p>
                        </div>

                        <div className="flex flex-col md:flex-row items-center justify-center gap-4 sm:gap-6 md:gap-10">
                            <button
                                className="rounded-full px-6 py-3 bg-gradient-to-tr from-purple-500 to-purple-300 text-white text-sm sm:text-base md:text-lg shadow-md hover:opacity-90 transition-all duration-300 hover:cursor-pointer"
                                onClick={() => window.open('https://calendly.com/letsteamb/quick-chat', '_blank')}
                            >
                                Free Consultation
                                <FontAwesomeIcon icon={faLocationArrow} className="ml-2" />
                            </button>
                            <a href="/about" className="text-white text-base sm:text-lg md:text-xl transition-all hover:underline underline-offset-8">
                                See Our Work
                                <FontAwesomeIcon icon={faCircleArrowDown} className="ml-2 transform animate-bounce transition-transform duration-300" />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Video Box (Visible only in desktop) */}
                <div className="relative w-fit mx-auto mt-[-10rem] mb-[5rem] hidden lg:block z-30">
                    <div className="absolute left-1/2 top-10 -translate-x-1/2 w-[700px] h-[410px] rounded-2xl bg-purple-200 z-10 blur-[0.08rem] shadow-md"></div>
                    <div className="absolute left-1/2 top-5 -translate-x-1/2 w-[750px] h-[405px] rounded-2xl bg-purple-300 z-20 blur-[0.04rem] shadow-md"></div>
                    <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[800px] h-[400px] rounded-2xl bg-purple-600 z-30 shadow-md"></div>
                    <div className="relative w-[800px] h-[400px] rounded-2xl border-10 border-purple-600 z-50 flex items-center justify-center shadow-2xl">
                        <iframe
                            src="https://www.youtube.com/embed/vB2LCDN4Hag?autoplay=0&mute=0&loop=0&playlist=vB2LCDN4Hag&controls=0&modestbranding=1&showinfo=0"
                            title="YouTube video"
                            allow="autoplay; encrypted-media"
                            allowFullScreen
                            className="h-[380px] w-[780px] rounded-2xl"
                        />
                    </div>
                </div>
            </div>
        </>
    );
};

export default HeroSection;
