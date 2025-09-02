import React from 'react';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleRight } from "@fortawesome/free-solid-svg-icons";

const ClientSatisfaction = () => {
    const mainImage = "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&q=80";
    const decorationImage = "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800&q=80";

    return (
        <div className="flex items-center justify-center py-16 px-4 sm:px-6 lg:py-24 lg:px-8 font-poppins w-full overflow-hidden">
            <div className="flex flex-col items-center justify-center gap-16 lg:gap-20 max-w-7xl mx-auto">

                {/* Main content */}
                <div className="flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-16 w-full">

                    {/* Image Section */}
                    <div className="relative w-full lg:w-1/2 flex justify-center lg:justify-start min-w-0">
                        <div className="relative w-full max-w-md lg:max-w-none">
                            <div className="relative w-full h-72 sm:h-96 lg:h-[28rem] rounded-3xl shadow-lg overflow-hidden">
                                <img
                                    src={mainImage}
                                    alt="Client satisfaction"
                                    className="object-cover w-full h-full rounded-3xl"
                                />
                            </div>

                            {/* Decorative overlay - hidden on mobile */}
                            <div className="hidden sm:block absolute -bottom-6 -right-6 w-28 h-36 md:w-48 md:h-56 lg:bottom-8 lg:right-[-2rem] lg:w-[12rem] lg:h-[14rem] rounded-3xl bg-gray-100 shadow-xl border-4 border-white">
                                <img
                                    src={decorationImage}
                                    alt="Satisfied team"
                                    className="object-cover w-full h-full rounded-2xl"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Text Section */}
                    <div className="flex flex-col items-start justify-start gap-5 w-full lg:w-1/2 mt-8 lg:mt-0 min-w-0">
                        <div className="text-center px-6 py-1.5 bg-purple-200 text-purple-800 rounded-full font-lato text-sm">
                            Client Satisfaction
                        </div>
                        <h1 className="font-lato text-3xl md:text-4xl lg:text-[2.8rem] leading-tight font-semibold text-[#101a4b]">
                            <FontAwesomeIcon icon={faAngleRight} className="text-[#B589D6] mr-1" />
                            Client Satisfaction – Why Businesses Trust Let’s TeamB
                        </h1>
                        <p className="text-base text-gray-600">
                            At <span className={`font-semibold`}>Let’s TeamB</span>, we believe our success is measured by our clients’ success. That’s why businesses across Kolkata and beyond choose us as their <span className={`font-semibold`}>digital marketing partner</span>. Our dedicated team provides unparalleled support, reliable solutions, and high-quality services that ensure your brand keeps growing.
                        </p>

                        {/* Sub-points */}
                        <div className="flex flex-col sm:flex-row items-start justify-start gap-6 mt-4 w-full">
                            <div className="flex-1">
                                <h3 className="font-bold text-lg text-[#101a4b]">High Standard</h3>
                                <p className="text-gray-600 text-sm">We deliver top-tier digital solutions tailored to your business goals.</p>
                            </div>
                            <div className="flex-1">
                                <h3 className="font-bold text-lg text-[#101a4b]">Reliable Solutions</h3>
                                <p className="text-gray-600 text-sm">Our clients value us for our consistency, transparency, and dependability.</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Divider */}
                <div className="w-full h-[1px] bg-gray-200 my-4"></div>

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-8 justify-between w-full text-center">
                    <div className="flex flex-col items-center justify-center">
                        <h3 className="bg-gradient-to-b from-purple-500 to-purple-300 inline-block text-transparent bg-clip-text text-4xl sm:text-5xl lg:text-6xl font-bold">50+</h3>
                        <p className="text-gray-600 text-sm md:text-base">Realized Projects</p>
                    </div>
                    <div className="flex flex-col items-center justify-center">
                        <h3 className="bg-gradient-to-b from-purple-500 to-purple-300 inline-block text-transparent bg-clip-text text-4xl sm:text-5xl lg:text-6xl font-bold">98%</h3>
                        <p className="text-gray-600 text-sm md:text-base">Client Satisfaction</p>
                    </div>
                    <div className="flex flex-col items-center justify-center">
                        <h3 className="bg-gradient-to-b from-purple-500 to-purple-300 inline-block text-transparent bg-clip-text text-4xl sm:text-5xl lg:text-6xl font-bold">20+</h3>
                        <p className="text-gray-600 text-sm md:text-base">Happy Clients</p>
                    </div>
                    <div className="flex flex-col items-center justify-center">
                        <h3 className="bg-gradient-to-b from-purple-500 to-purple-300 inline-block text-transparent bg-clip-text text-4xl sm:text-5xl lg:text-6xl font-bold">24/7</h3>
                        <p className="text-gray-600 text-sm md:text-base">Dedicated Support</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ClientSatisfaction;
