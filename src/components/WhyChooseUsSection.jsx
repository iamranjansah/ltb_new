import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faGlobeAsia,
    faChartLine,
    faPaintBrush,
    faBolt,
} from "@fortawesome/free-solid-svg-icons";
import { Link } from 'react-router-dom'

const reasons = [
    {
        id: 1,
        title: "Pan-India Expertise",
        description:
            "From our base in Kolkata, we help startups, SMEs, and enterprises grow their online presence nationwide.",
        icon: faGlobeAsia,
        color: "text-yellow-300",
    },
    {
        id: 2,
        title: "ROI-Driven SEO & Ads",
        description:
            "Our SEO strategies rank your business higher on Google, while our Google & Meta ad campaigns generate consistent, high-quality leads.",
        icon: faChartLine,
        color: "text-green-300",
    },
    {
        id: 3,
        title: "Creative Branding & Videos",
        description:
            "We design eye-catching graphics and engaging video content that connect with your audience and boost conversions.",
        icon: faPaintBrush,
        color: "text-pink-300",
    },
    {
        id: 4,
        title: "Scalable Tech Solutions",
        description:
            "From responsive websites to automation tools, we build future-ready digital solutions that grow with your business.",
        icon: faBolt,
        color: "text-blue-300",
    },
];

const WhyChooseUs = () => {
    return (
        <section className="w-full bg-gradient-to-b from-[#101a4b] to-purple-400 py-24 px-6 sm:px-10 lg:px-20 relative overflow-hidden">
            {/* Section Heading */}
            <div className="max-w-7xl mx-auto text-center mb-16 relative z-10">
                <h2 className="text-4xl sm:text-5xl font-bold text-white">
                    Why Choose Let’s Team B
                </h2>
                <p className="text-white/80 text-base sm:text-lg mt-4 max-w-3xl mx-auto">
                    Choosing the right digital marketing partner can make all the
                    difference for your business growth. At Let’s Team B, we combine
                    creativity, strategy, and technology to deliver measurable results for
                    brands across India.
                </p>
            </div>

            {/* Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto relative z-10">
                {reasons.map((reason) => (
                    <div
                        key={reason.id}
                        className="bg-white/10 backdrop-blur-md rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 text-center flex flex-col items-center"
                    >
                        <FontAwesomeIcon
                            icon={reason.icon}
                            size="2x"
                            className={`${reason.color} mb-4`}
                        />
                        <h4 className="text-xl font-semibold text-white mb-2">
                            {reason.title}
                        </h4>
                        <p className="text-white/80 text-sm">{reason.description}</p>
                    </div>
                ))}
            </div>

            {/* CTA */}
            <div className="text-center mt-12 relative z-10">
                <Link
                    to="/portfolio"
                    className="inline-flex items-center justify-center rounded-full px-6 py-3
                     bg-gradient-to-tr from-purple-500 to-purple-300 text-white
                     text-sm sm:text-base md:text-lg shadow-md hover:opacity-90 hover:scale-105
                     transition-all duration-300 hover:cursor-pointer"
                >
                    👉 View Our Portfolio
                </Link>
            </div>
        </section>
    );
};

export default WhyChooseUs;
