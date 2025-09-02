import React from 'react'
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import {usePopup} from "@/context/PopupContext.jsx";

const AboutUsPage = () => {
    const {openPopup} = usePopup()

    return (
        <>
            <div className="flex flex-col items-center justify-center font-poppins">
                {/* Hero Section */}
                <div className="w-full bg-gradient-to-b from-[#101a4b] to-purple-400">
                    <div className="px-6 sm:px-10 lg:px-28 py-4">
                        <Header />
                    </div>
                    <div className="flex flex-col lg:flex-row items-center justify-between px-6 sm:px-10 lg:px-28 pb-16 gap-12">
                        {/* Text Content */}
                        <div className="w-full lg:w-1/2 flex flex-col items-start">
                            <h1 className="uppercase font-lato text-sm sm:text-base text-white">About Us</h1>
                            <h2 className="text-3xl sm:text-5xl font-semibold font-lato tracking-wide leading-tight text-white mt-3">
                                Helping businesses deliver exceptional buyer experiences.
                            </h2>
                            <p className="text-white mt-6 text-base sm:text-lg">
                                At Let'sTeamB, we believe technology should empower everyone to achieve extraordinary things. Our mission is to create innovative solutions that simplify complex challenges and unlock human potential.
                            </p>
                            <a className="inline-block px-6 py-3 bg-white text-[#101a4b] rounded-md mt-6 font-medium hover:bg-gray-200 transition-all hover:cursor-pointer" onClick={() => openPopup(null)}>
                                Get Started
                            </a>
                        </div>
                        {/* Image */}
                        <div className="w-full lg:w-1/2">
                            <img
                                src="about-img.webp"
                                alt="About Us"
                                className="w-full max-w-md mx-auto"
                            />
                        </div>
                    </div>
                </div>

                {/* Vision & Mission Section */}
                <div className="w-full bg-[#f9f9fb] px-6 sm:px-10 lg:px-20 py-20">
                    <div className="flex flex-col gap-24 max-w-7xl mx-auto">

                        {/* Vision */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12">
                            {/* Text */}
                            <div className="text-center lg:text-left space-y-6">
                                <h2 className="text-4xl sm:text-5xl font-lato font-bold text-[#101a4b]">
                                    Our Vision
                                </h2>
                                <p className="text-base sm:text-lg text-gray-700 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                                    To become <span className={`font-semibold`}>India’s most trusted digital marketing partner</span>, starting from our base in Kolkata. We envision a future where every business — from startups to enterprises — has access to smart, scalable, and affordable digital strategies that create lasting impact.
                                </p>
                            </div>
                            {/* Image */}
                            <div className="flex justify-center">
                                <img
                                    src="./vision-img.webp"
                                    alt="Vision"
                                    className="rounded-3xl shadow-md w-full max-w-md lg:max-w-lg h-72 sm:h-80 object-cover"
                                />
                            </div>
                        </div>

                        {/* Mission */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12">
                            {/* Image */}
                            <div className="flex justify-center order-last lg:order-first">
                                <img
                                    src="./mission-img.webp"
                                    alt="Mission"
                                    className="rounded-3xl shadow-md w-full max-w-md lg:max-w-lg h-72 sm:h-80 object-cover"
                                />
                            </div>
                            {/* Text */}
                            <div className="text-center lg:text-left space-y-6">
                                <h2 className="text-4xl sm:text-5xl font-lato font-bold text-[#101a4b]">
                                    Our Mission
                                </h2>
                                <p className="text-base sm:text-lg text-gray-700 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                                    Our mission is to deliver <span className={`font-semibold`}>innovative, affordable, and ROI-driven digital solutions</span> that solve real business challenges. While we serve businesses across India, our Kolkata roots keep us grounded in offering <span className={`font-semibold`}>personalized, reliable, and results-focused services</span>.
                                </p>
                            </div>
                        </div>

                    </div>
                </div>

                {/* Founders Section */}
                <div className="w-full bg-white px-6 sm:px-10 lg:px-20 py-24">
                    <div className="max-w-7xl mx-auto text-center mb-16">
                        <h2 className="text-4xl sm:text-5xl font-lato font-bold text-[#101a4b]">
                            Meet Our Founders
                        </h2>
                        <p className="text-base sm:text-lg text-gray-600 mt-4 max-w-2xl mx-auto">
                            The visionaries behind Let'sTeamB – leading with innovation, empathy, and a mission to build future-ready digital solutions.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 max-w-6xl mx-auto">
                        {/* Founder 1 */}
                        <div className="flex flex-col items-center text-center">
                            <img
                                src="ranjan-photo.webp"
                                alt="Ranjan Kumar"
                                className="w-44 h-44 rounded-full object-cover shadow-md mb-6"
                            />
                            <h3 className="text-xl sm:text-2xl font-semibold text-[#101a4b]">Ranjan Kumar</h3>
                            <p className="text-purple-600 font-medium">Co-Founder & Marketing Head</p>
                            <p className="text-gray-600 mt-3 px-4 sm:px-6">
                                Ranjan Kumar is a passionate <span className={`font-semibold`}>digital strategist in India</span>, specializing in <span className={`font-semibold`}>SEO, paid ads, and social media marketing</span>. He creates campaigns that not only promote brands but also <span className={`font-semibold`}>build trust, generate consistent leads, and ensure long-term success</span>. His vision is to make Let’s Team B the <span className={`font-semibold`}>go-to digital marketing agency in Kolkata and India</span>.
                            </p>
                        </div>

                        {/* Founder 2 */}
                        <div className="flex flex-col items-center text-center">
                            <img
                                src="nikhil-photo.webp"
                                alt="Nikhil Raj Barnwal"
                                className="w-44 h-44 rounded-full object-cover shadow-md mb-6"
                            />
                            <h3 className="text-xl sm:text-2xl font-semibold text-[#101a4b]">Nikhil Raj Barnwal</h3>
                            <p className="text-purple-600 font-medium">Co-Founder & Tech Lead</p>
                            <p className="text-gray-600 mt-3 px-4 sm:px-6">
                                Nikhil Raj Barnwal is the <span className={`font-semibold`}>tech brain behind Let’s Team B</span>, building <span className={`font-semibold`}>scalable websites, systems, and automation tools</span> that simplify digital transformation. With expertise in <span className={`font-semibold`}>web development, WordPress, and custom solutions</span>, his mission is to help Indian businesses <span className={`font-semibold`}>grow seamlessly from Kolkata to global markets</span>.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    )
}

export default AboutUsPage;
