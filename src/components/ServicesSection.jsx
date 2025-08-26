import React from 'react';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faAngleRight,
    faLocationArrow,
    faCode,
    faChartColumn,
    faPenRuler,
    faChartLine,
    faVideo
} from "@fortawesome/free-solid-svg-icons";
import {usePopup} from "../context/PopupContext.jsx";

const ServicesSection = () => {
    const services = [
        {
            name: 'Web Development',
            description: 'Building responsive and high-performance websites.',
            icon: faCode
        },
        {
            name: 'Google and Meta Ads',
            description: 'Expanding your reach with targeted ad marketing strategies.',
            icon: faChartColumn
        },
        {
            name: 'Video and Reels Editing',
            description: 'Crafting polished and engaging videos for social media and marketing.',
            icon: faVideo
        },
        {
            name: 'Graphic Designing',
            description: 'Creating stunning visuals for your brand, from logos to social media content.',
            icon: faPenRuler
        },
        {
            name: 'SEO Optimization',
            description: 'Improving your visibility on search engines to attract more traffic.',
            icon: faChartLine
        }
    ];
    const {openPopup} = usePopup();

    return (
        <div className="flex items-center justify-center bg-[#f1f1f3] w-full px-4 sm:px-6 lg:px-8 py-16 lg:py-24 font-poppins" id={'services'}>
            <div className="flex flex-col items-center justify-center gap-4 w-full max-w-7xl mx-auto">
                <div className="text-center px-6 py-1.5 bg-purple-200 text-purple-800 rounded-full font-lato text-sm">
                    Services
                </div>

                <div className="flex flex-col items-center gap-5 text-center">
                    <h1 className="font-lato text-3xl sm:text-4xl lg:text-5xl leading-tight font-semibold w-full lg:w-3/4 text-[#101a4b]">
                        <FontAwesomeIcon icon={faAngleRight} className="text-[#B589D6] mr-1" />
                        We Offer A Wide Range Of Design Services
                    </h1>
                </div>

                {/* Grid on mobile, horizontal scroll on tablet and desktop */}
                <div className="mt-12 lg:mt-16 w-full">
                    {/* Mobile Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:hidden">
                        {services.map((service, index) => (
                            <div
                                key={index}
                                className="flex flex-col items-center justify-center text-center bg-white rounded-2xl p-8 gap-4 border-2 border-transparent hover:border-purple-400 hover:shadow-2xl hover:shadow-purple-300 transition-all duration-300"
                            >
                                <div className="flex items-center justify-center bg-gradient-to-t from-purple-600 to-purple-400 rounded-full p-5 text-white text-2xl">
                                    <FontAwesomeIcon icon={service.icon} />
                                </div>
                                <h4 className="text-xl font-bold font-lato text-[#101a4b]">{service.name}</h4>
                                <p className="text-base text-gray-600">{service.description}</p>
                                <button className="text-purple-600 font-semibold mt-4 group transition-all hover:cursor-pointer" onClick={() => openPopup(service.name)}>
                                    Get Started
                                    <FontAwesomeIcon icon={faLocationArrow} className="ml-2 transform group-hover:rotate-45 transition-transform duration-300" />
                                </button>
                            </div>
                        ))}
                    </div>

                    {/* Horizontal Scroll on tablet and desktop */}
                    <div className="hidden md:flex overflow-x-auto gap-6 scrollbar-hide py-2">
                        {services.map((service, index) => (
                            <div
                                key={index}
                                className="min-w-[260px] max-w-xs flex-shrink-0 flex flex-col items-center justify-center text-center bg-white rounded-2xl p-8 gap-4 border-2 border-transparent hover:border-purple-400 hover:shadow-2xl hover:shadow-purple-300 transition-all duration-300 transform hover:-translate-y-2"
                            >
                                <div className="flex items-center justify-center bg-gradient-to-t from-purple-600 to-purple-400 rounded-full p-5 text-white text-2xl">
                                    <FontAwesomeIcon icon={service.icon} />
                                </div>
                                <h4 className="text-xl font-bold font-lato text-[#101a4b]">{service.name}</h4>
                                <p className="text-base text-gray-600">{service.description}</p>
                                <button className="text-purple-600 font-semibold mt-4 group transition-all hover:cursor-pointer" onClick={() => openPopup(service.name)}>
                                    Get Started
                                    <FontAwesomeIcon icon={faLocationArrow} className="ml-2 transform group-hover:rotate-45 transition-transform duration-300" />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ServicesSection;
