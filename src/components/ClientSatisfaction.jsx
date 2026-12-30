
import React from 'react';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faAngleRight,
    faBullseye,
    faHandshake,
    faChartLine,
    faHeadset
} from "@fortawesome/free-solid-svg-icons";

const ClientSatisfaction = () => {
    const stats = [
        {
            value: "50+",
            label: "Projects Delivered"
        },
        {
            value: "20+",
            label: "Clients Served"
        },
        {
            value: "98%",
            label: "Client Satisfaction"
        },
        {
            value: "24/7",
            label: "Online Support"
        }
    ];

    return (
        <section className="flex items-center justify-center py-16 px-4 sm:px-6 lg:py-24 lg:px-8 font-poppins w-full overflow-hidden">
            <div className="flex flex-col items-center justify-center gap-16 lg:gap-20 max-w-7xl mx-auto w-full">

                {/* Main Content */}
                <div className="flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-16 w-full">

                    {/* Image Section */}
                    <div className="relative w-full lg:w-1/2 flex justify-center lg:justify-start min-w-0">
                        <div className="relative w-full max-w-md lg:max-w-none">

                            <div className="relative w-full h-72 sm:h-96 lg:h-[28rem] rounded-3xl shadow-lg overflow-hidden">
                                <img
                                    src="/client-satisfaction-img1-lets-teamb.webp"
                                    alt="Let'sTeamB team delivering digital marketing and creative solutions"
                                    title="Let'sTeamB Digital Solutions"
                                    loading="lazy"
                                    decoding="async"
                                    className="object-cover w-full h-full rounded-3xl"
                                />
                            </div>

                            {/* Secondary Image */}
                            <div className="hidden sm:block absolute -bottom-6 -right-6 w-28 h-36 md:w-48 md:h-56 lg:bottom-8 lg:right-[-2rem] lg:w-[12rem] lg:h-[14rem] rounded-3xl bg-gray-100 shadow-xl border-4 border-white overflow-hidden">
                                <img
                                    src="/client-satisfaction-img2-lets-teamb.webp"
                                    alt="Creative teamwork and collaboration at Let'sTeamB"
                                    loading="lazy"
                                    decoding="async"
                                    className="object-cover w-full h-full rounded-2xl"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Text Section */}
                    <div className="flex flex-col items-start justify-start gap-5 w-full lg:w-1/2 mt-8 lg:mt-0 min-w-0">

                        <div className="px-6 py-1.5 bg-purple-200 text-purple-800 rounded-full font-lato text-sm">
                            Client Satisfaction
                        </div>

                        <h2 className="font-lato text-3xl md:text-4xl lg:text-[2.8rem] leading-tight font-semibold text-[#101a4b]">
                            <FontAwesomeIcon
                                icon={faAngleRight}
                                className="text-[#B589D6] mr-1"
                            />
                            Building Trust Through Every Digital Experience
                        </h2>

                        <p className="text-base text-gray-600 leading-relaxed">
                            At Let'sTeamB, we believe meaningful business growth
                            starts with understanding our clients' goals. As a
                            growing digital marketing and technology agency in
                            Pune, we work with businesses across India to build
                            their digital presence through creative ideas,
                            smart strategies, and reliable solutions.
                        </p>

                        <p className="text-base text-gray-600 leading-relaxed">
                            Whether it's website development, SEO, Google and
                            Meta Ads, social media marketing, graphic design,
                            video editing, or UGC video creation, our focus is
                            on delivering solutions that support your business
                            objectives.
                        </p>

                        {/* Sub Points */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-4 w-full">

                            <div className="flex items-start gap-4">
                                <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center">
                                    <FontAwesomeIcon icon={faBullseye} />
                                </div>

                                <div>
                                    <h3 className="font-bold text-lg text-[#101a4b]">
                                        Goal-Oriented Approach
                                    </h3>
                                    <p className="text-gray-600 text-sm leading-relaxed mt-1">
                                        Every solution is planned around your
                                        business goals and target audience.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center">
                                    <FontAwesomeIcon icon={faHandshake} />
                                </div>

                                <div>
                                    <h3 className="font-bold text-lg text-[#101a4b]">
                                        Transparent Collaboration
                                    </h3>
                                    <p className="text-gray-600 text-sm leading-relaxed mt-1">
                                        We value clear communication,
                                        collaboration, and dependable service.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center">
                                    <FontAwesomeIcon icon={faChartLine} />
                                </div>

                                <div>
                                    <h3 className="font-bold text-lg text-[#101a4b]">
                                        Growth-Focused Solutions
                                    </h3>
                                    <p className="text-gray-600 text-sm leading-relaxed mt-1">
                                        We combine creativity and technology
                                        to support sustainable growth.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center">
                                    <FontAwesomeIcon icon={faHeadset} />
                                </div>

                                <div>
                                    <h3 className="font-bold text-lg text-[#101a4b]">
                                        Dedicated Support
                                    </h3>
                                    <p className="text-gray-600 text-sm leading-relaxed mt-1">
                                        We stay connected throughout the
                                        project to keep things moving forward.
                                    </p>
                                </div>
                            </div>

                        </div>

                    </div>
                </div>

                {/* Divider */}
                <div className="w-full h-[1px] bg-gray-200 my-2"></div>

                {/* Statistics */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-8 justify-between w-full text-center">
                    {stats.map((stat) => (
                        <div
                            key={stat.label}
                            className="flex flex-col items-center justify-center"
                        >
                            <h3 className="bg-gradient-to-b from-purple-500 to-purple-300 inline-block text-transparent bg-clip-text text-4xl sm:text-5xl lg:text-6xl font-bold">
                                {stat.value}
                            </h3>

                            <p className="text-gray-600 text-sm md:text-base mt-2">
                                {stat.label}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Location Positioning */}
                <p className="text-gray-500 text-sm text-center -mt-10">
                    Growing in Pune. Building for businesses across India.
                </p>

            </div>
        </section>
    );
};

export default ClientSatisfaction;
