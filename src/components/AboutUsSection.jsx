import React from 'react'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleRight, faLocationArrow, faStar } from "@fortawesome/free-solid-svg-icons";
import {Link} from "react-router-dom"


const AboutUsSection = () => {
    return (
        <div className="w-full px-6 sm:px-10 lg:px-20 py-16 lg:py-28 font-poppins bg-white">
            <div className="max-w-screen-xl mx-auto flex flex-col lg:flex-row items-center lg:items-start justify-between gap-10">

                {/* Text Section */}
                <div className="w-full lg:w-2/3 flex flex-col gap-8">
                    {/* Heading */}
                    <div className="flex flex-col gap-4">
                        <div className="text-center sm:text-left px-4 py-1 bg-purple-200 rounded-full font-lato text-sm sm:text-base w-fit">
                            About us
                        </div>
                        <div className="flex flex-col gap-4">
                            <h1 className="text-[2rem] sm:text-[2.5rem] lg:text-[3rem] font-lato font-semibold text-[#101a4b] leading-snug">
                                <FontAwesomeIcon icon={faAngleRight} className="text-[#B589D6] mr-2" />
                                Our Journey, Vision, And Values
                            </h1>
                            <p className="text-sm sm:text-base lg:text-lg text-gray-700 w-full md:w-[90%] lg:w-[80%]">
                                At <span className={`font-semibold`}>Let’s Team B</span>, we are a Kolkata-based digital marketing agency dedicated to helping businesses build their <span className={`font-semibold`}>complete digital presence</span>. From <span className={`font-semibold`}>web design and development</span> to <span className={`font-semibold`}>SEO, Google & Meta ads, content, graphics, and video editing</span>, we provide an all-in-one solution so you can focus on scaling your business.
                                <br/>
                                    To become the most trusted digital marketing partner in Kolkata and India, helping businesses of all sizes leverage technology and creativity to grow faster, smarter, and stronger in today’s competitive market.
                            </p>
                        </div>
                    </div>

                    {/* Button */}
                    <Link to="/about" className="text-purple-600 font-semibold mt-4 group transition-all text-lg hover:underline underline-offset-8">
                        Know More
                        <FontAwesomeIcon icon={faLocationArrow} className="ml-2 transform group-hover:rotate-45 transition-transform duration-300" />
                    </Link>
                </div>

                {/* Image Section */}
                <div className="relative w-full lg:w-1/3">
                    <div className="lg:aspect-[8/9] w-full rounded-4xl shadow-lg shadow-purple-300 overflow-hidden">
                        <img src="about-section.webp" alt="about-us-img" className="object-cover w-full h-full" />
                    </div>


                    {/* Floating Badge */}
                    <div className="absolute -top-8 left-4 sm:top-10 sm:-left-14 lg:top-24 lg:-left-20 bg-white hidden lg:flex items-center gap-4 py-[4px] pr-5 pl-1 rounded-full shadow-sm">
                        <div className="bg-purple-200 text-white rounded-full py-1 px-2 text-xl">
                            <FontAwesomeIcon icon={faStar} />
                        </div>
                        <div className="flex flex-col items-start justify-center">
                            <h4 className="font-bold text-lg sm:text-xl">5 Star</h4>
                            <p className="text-xs text-black/60 -mt-1">Review</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutUsSection;
