import React, {useState} from 'react';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleRight, faCircleArrowDown, faLocationArrow } from "@fortawesome/free-solid-svg-icons";
import Header from "./Header.jsx";
import {useCalendly} from "@/context/CalendlyContext.jsx";

const HeroSection = () => {
    const { openCalendlyPopup } = useCalendly();
    const [isPlaying, setIsPlaying] = useState(false);

    const handlePlayClick = () => {
        setIsPlaying(true);
    };

    return (
        <>
            <div className="flex flex-col items-center justify-center w-full">
                <div className="flex flex-col items-center justify-start font-poppins bg-gradient-to-b from-[#101a4b] to-purple-400 pt-4 px-4 sm:px-8 md:px-16 lg:px-28 pb-32 md:pb-48 lg:pb-40 h-auto lg:h-[90vh] curved-bottom relative w-full">

                    {/* Header */}
                    <Header />

                    {/* Hero Section Content */}
                    <div className="flex flex-col items-center justify-center gap-6 mt-10 sm:mt-0 sm:gap-8 w-full">
                        <div className="flex flex-col items-center justify-center text-white gap-4 w-full">
                            <div className="flex items-start gap-2 w-full sm:w-[90%] md:w-[95%] lg:[70%] relative text-[1.6rem] xs:text-[2rem] md:text-[3rem] lg:text-[4rem]">
                                <FontAwesomeIcon icon={faAngleRight} className="absolute text-[#B589D6] rotate-25 -top-6 sm:-top-4 left-0 lg:left-5" />
                                <h1 className="font-lato text-center leading-tight md:leading-[3.5rem] lg:leading-[4.5rem]">
                                    Ready to Build Your Complete Digital Presence?
                                </h1>
                            </div>
                            <p className="text-[0.8rem] sm:text-[0.9rem] sm:text-base text-center">
                                Websites, SEO, Ads, Graphics & Videos – All in One Place to Drive Real Business Growth in Kolkata & Beyond.
                            </p>
                            <p className="text-xs sm:text-sm text-gray-300 mt-3 flex items-center justify-center gap-2">
                                <img src={`/verified.webp`} alt="verified-icon" className="w-5 sm:w-6 md:w-8" />
                                Trusted by 10+ Growing Indian Businesses
                            </p>
                        </div>

                        <div className="flex flex-col md:flex-row items-center justify-center gap-4 sm:gap-6 md:gap-10">
                            <button
                                onClick={openCalendlyPopup}
                                className="rounded-full px-6 py-3 bg-gradient-to-tr from-purple-500 to-purple-300
                                 text-white text-sm sm:text-base md:text-lg shadow-md
                                 hover:opacity-90 transition-all duration-300 hover:cursor-pointer
                                 flex items-center justify-center"
                            >
                                Free Consultation
                                <FontAwesomeIcon icon={faLocationArrow} className="ml-2" />
                            </button>
                            <a href="https://drive.google.com/file/d/1CdZH0ACV2eDdKxxNHqRLNP_n3AdBDIdd/view?usp=sharing"
                               target="_blank"
                               className="text-white text-base sm:text-lg md:text-xl transition-all hover:underline underline-offset-8">
                                Download Brochure
                                <FontAwesomeIcon icon={faCircleArrowDown} className="ml-2 transform animate-bounce transition-transform duration-300" />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Video Box */}
                <div className="relative w-full max-w-xs sm:max-w-lg md:max-w-2xl lg:max-w-none lg:w-fit mx-auto mt-[-6rem] sm:mt-[-8rem] lg:mt-[-10rem] mb-8 sm:mb-12 lg:mb-[5rem] z-30">
                    {/* Responsive background layers */}
                    <div className="absolute left-1/2 top-6 sm:top-8 md:top-10 -translate-x-1/2 w-[90%] sm:w-[95%] lg:w-[700px] h-[180px] sm:h-[280px] md:h-[350px] lg:h-[410px] rounded-2xl bg-purple-200 z-10 blur-[0.08rem] shadow-md"></div>
                    <div className="absolute left-1/2 top-3 sm:top-4 md:top-5 -translate-x-1/2 w-[95%] sm:w-[100%] lg:w-[750px] h-[180px] sm:h-[280px] md:h-[350px] lg:h-[405px] rounded-2xl bg-purple-300 z-20 blur-[0.04rem] shadow-md"></div>
                    <div className="absolute left-1/2 top-0 -translate-x-1/2 w-full lg:w-[800px] h-[180px] sm:h-[280px] md:h-[350px] lg:h-[400px] rounded-2xl bg-purple-600 z-30 shadow-md"></div>

                    <div className="relative w-full lg:w-[800px] h-[180px] sm:h-[280px] md:h-[350px] lg:h-[400px] rounded-2xl bg-purple-600 p-1 lg:p-[10px] z-50 shadow-2xl">
                        <div className="w-full h-full rounded-xl lg:rounded-lg overflow-hidden bg-black relative group cursor-pointer">

                            {/* Video iframe - conditionally rendered */}
                            <iframe
                                id="vimeoPlayer"
                                src={`https://player.vimeo.com/video/1115069254?autoplay=${isPlaying ? 1 : 0}&muted=0&controls=1&title=0&byline=0&portrait=0&pip=0&dnt=1`}
                                className={`w-full h-full absolute top-0 left-0 transition-opacity duration-500 ${isPlaying ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                                frameBorder="0"
                                allow="autoplay; fullscreen"
                                allowFullScreen
                                style={{
                                    display: 'block',
                                    border: 'none'
                                }}
                            ></iframe>

                            {/* Custom thumbnail overlay - conditionally rendered */}
                            {!isPlaying && (
                                <div
                                    id="thumbnail"
                                    className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                                    style={{backgroundImage: 'url("/hero-section-img-lets-teamb.webp")'}}
                                    onClick={handlePlayClick}
                                >
                                    {/* Overlay gradient */}
                                    <div className="absolute inset-0 bg-black/30"></div>

                                    {/* Play button */}
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="bg-white bg-opacity-90 rounded-full p-4 lg:p-6 shadow-lg transform group-hover:scale-110 transition-transform duration-300">
                                            <svg className="w-8 h-8 lg:w-12 lg:h-12 text-purple-600 ml-1" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M8 5v14l11-7z"/>
                                            </svg>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default HeroSection;
