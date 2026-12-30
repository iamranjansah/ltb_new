
import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faAngleRight,
    faLocationArrow,
    faStar
} from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet";
import seoConfig from "@/seo/seoConfig.js";

const AboutUsSection = () => {
    const seo = seoConfig.about;

    return (
        <>
            <Helmet>
                <meta
                    name="description"
                    content={seo.description}
                />
                <meta
                    name="keywords"
                    content={seo.keywords}
                />
            </Helmet>

            <section
                className="w-full px-6 sm:px-10 lg:px-20 py-16 lg:py-28 font-poppins bg-white"
                aria-labelledby="about-section-heading"
            >
                <div className="max-w-screen-xl mx-auto flex flex-col lg:flex-row items-center lg:items-start justify-between gap-10">

                    {/* Text Section */}
                    <div className="w-full lg:w-2/3 flex flex-col gap-8">

                        {/* Heading */}
                        <div className="flex flex-col gap-4">

                            <div className="text-purple-700 px-4 py-2 bg-purple-100 rounded-full font-lato text-sm sm:text-base w-fit">
                                About Let'sTeamB
                            </div>

                            <div className="flex flex-col gap-4">

                                <h2
                                    id="about-section-heading"
                                    className="text-[2rem] sm:text-[2.5rem] lg:text-[3rem] font-lato font-semibold text-[#101a4b] leading-snug"
                                >
                                    <FontAwesomeIcon
                                        icon={faAngleRight}
                                        className="text-[#B589D6] mr-2"
                                    />
                                    Your Growth Partner for Digital Success
                                </h2>

                                <p className="text-sm sm:text-base lg:text-lg text-gray-700 w-full md:w-[90%] lg:w-[85%] leading-relaxed">
                                    Let'sTeamB is a growing digital marketing and technology agency in Pune, helping businesses build a powerful digital presence and achieve sustainable growth. We bring together creativity, technology, and data-driven strategies to deliver complete digital solutions under one roof.

                                    <br /><br />

                                    From website development, SEO, and Google & Meta Ads to social media marketing, graphic designing, video editing, and UGC video creation, we help brands connect with their audiences, generate quality leads, and grow their business.

                                    <br /><br />

                                    With Pune as our growing business hub and a vision to serve businesses across India, we focus on creating meaningful digital experiences that turn ideas into opportunities.
                                </p>

                            </div>
                        </div>

                        {/* Brand Positioning */}
                        <div className="border-l-4 border-purple-500 pl-5 py-2">
                            <h3 className="text-[#101a4b] font-semibold text-lg sm:text-xl">
                                Growing in Pune. Building for India.
                            </h3>
                            <p className="text-gray-500 text-sm mt-1">
                                A Digital Marketing & Technology Agency
                            </p>
                        </div>

                        {/* Button */}
                        <Link
                            to="/about"
                            className="text-purple-600 font-semibold mt-2 group transition-all text-lg hover:underline underline-offset-8 w-fit"
                            aria-label="Learn more about Let'sTeamB"
                        >
                            Know More

                            <FontAwesomeIcon
                                icon={faLocationArrow}
                                className="ml-2 transform group-hover:rotate-45 transition-transform duration-300"
                            />
                        </Link>

                    </div>

                    {/* Image Section */}
                    <div className="relative w-full lg:w-1/3">

                        <div className="lg:aspect-[8/9] w-full rounded-3xl shadow-lg shadow-purple-300 overflow-hidden">

                            <img
                                src="/about-section.webp"
                                alt="Let'sTeamB digital marketing and creative agency in Pune"
                                title="About Let'sTeamB"
                                loading="lazy"
                                decoding="async"
                                className="object-cover w-full h-full"
                            />

                        </div>

                        {/* Floating Badge */}
                        <div className="absolute -top-8 left-4 sm:top-10 sm:-left-14 lg:top-24 lg:-left-20 bg-white hidden lg:flex items-center gap-4 py-2 pr-5 pl-2 rounded-full shadow-md">

                            <div className="bg-purple-200 text-purple-700 rounded-full w-11 h-11 flex items-center justify-center text-xl">
                                <FontAwesomeIcon icon={faStar} />
                            </div>

                            <div className="flex flex-col items-start justify-center">
                                <h4 className="font-bold text-lg sm:text-xl text-[#101a4b]">
                                    5 Star
                                </h4>

                                <p className="text-xs text-black/60 -mt-1">
                                    Client Reviews
                                </p>
                            </div>

                        </div>

                    </div>

                </div>
            </section>
        </>
    );
};

export default AboutUsSection;
