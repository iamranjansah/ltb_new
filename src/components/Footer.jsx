
import React from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
    faFacebookF,
    faXTwitter,
    faLinkedinIn,
    faInstagram
} from "@fortawesome/free-brands-svg-icons";

import {
    faEnvelope,
    faLocationDot,
    faPhone,
    faArrowRight
} from "@fortawesome/free-solid-svg-icons";

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const services = [
        "Web Development",
        "Google & Meta Ads",
        "Video & Reels Editing",
        "UGC Video Creation & Video Ads",
        "Graphic Designing",
        "SEO Optimization"
    ];

    const socialLinks = [
        {
            name: "Facebook",
            url: "https://www.facebook.com/letsteamb",
            icon: faFacebookF
        },
        {
            name: "X",
            url: "https://www.x.com/letsteamb",
            icon: faXTwitter
        },
        {
            name: "LinkedIn",
            url: "https://www.linkedin.com/company/letsteamb",
            icon: faLinkedinIn
        },
        {
            name: "Instagram",
            url: "https://www.instagram.com/letsteamb",
            icon: faInstagram
        }
    ];

    return (
        <footer className="bg-gradient-to-r from-[#101a4b] to-purple-500 text-white font-poppins w-full">

            {/* Main Footer */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">

                    {/* Brand Section */}
                    <div className="flex flex-col items-start gap-6">

                        <Link to="/" className="w-[150px]">
                            <img
                                src="/logo-lets-teamb.webp"
                                alt="Let'sTeamB - Digital Marketing Agency"
                                title="Let'sTeamB"
                                className="w-full h-auto"
                            />
                        </Link>

                        <p className="text-white/80 leading-relaxed text-sm">
                            Let'sTeamB is a growing digital marketing and
                            technology agency helping businesses build
                            their online presence through creativity,
                            technology, and result-focused strategies.
                        </p>

                        <div className="border-l-2 border-purple-300 pl-4">
                            <p className="font-semibold text-sm">
                                Growing in Pune.
                            </p>
                            <p className="text-white/70 text-sm">
                                Building for India.
                            </p>
                        </div>

                        {/* Social Links */}
                        <div className="flex items-center gap-4 mt-1">
                            {socialLinks.map((social) => (
                                <a
                                    key={social.name}
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`Visit Let'sTeamB on ${social.name}`}
                                    className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white hover:text-purple-700 transition-all duration-300"
                                >
                                    <FontAwesomeIcon icon={social.icon} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Services */}
                    <div className="flex flex-col items-start gap-5">

                        <h3 className="text-xl font-semibold">
                            Our Services
                        </h3>

                        <ul className="flex flex-col gap-3 text-white/80 text-sm">
                            {services.map((service) => (
                                <li key={service}>
                                    <Link
                                        to="/#services"
                                        className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300"
                                    >
                                        {service}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Quick Links */}
                    <div className="flex flex-col items-start gap-5">

                        <h3 className="text-xl font-semibold">
                            Quick Links
                        </h3>

                        <ul className="flex flex-col gap-3 text-white/80 text-sm">
                            <li>
                                <Link to="/" className="hover:text-white transition-colors">
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link to="/about" className="hover:text-white transition-colors">
                                    About Us
                                </Link>
                            </li>
                            <li>
                                <Link to="/portfolio" className="hover:text-white transition-colors">
                                    Our Portfolio
                                </Link>
                            </li>
                            <li>
                                <Link to="/#services" className="hover:text-white transition-colors">
                                    Services
                                </Link>
                            </li>
                            <li>
                                <Link to="/#contact" className="hover:text-white transition-colors">
                                    Contact Us
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Section */}
                    <div className="flex flex-col items-start gap-5">

                        <h3 className="text-xl font-semibold">
                            Get in Touch
                        </h3>

                        <div className="flex flex-col gap-4 text-sm">

                            {/* Email */}
                            <a
                                href="mailto:hello@letsteamb.com"
                                className="flex items-center gap-3 text-white/80 hover:text-white transition-colors"
                            >
                                <FontAwesomeIcon
                                    icon={faEnvelope}
                                    className="text-purple-200 text-base"
                                />
                                <span>hello@letsteamb.com</span>
                            </a>

                            {/* Phone */}
                            <a
                                href="tel:+918084887770"
                                className="flex items-center gap-3 text-white/80 hover:text-white transition-colors"
                            >
                                <FontAwesomeIcon
                                    icon={faPhone}
                                    className="text-purple-200 text-base"
                                />
                                <span>+91 80848 87770</span>
                            </a>

                            {/* Location */}
                            <div className="flex items-start gap-3 text-white/80">
                                <FontAwesomeIcon
                                    icon={faLocationDot}
                                    className="text-purple-200 text-base mt-1"
                                />
                                <span>
                                    Growing our presence in Pune,
                                    Maharashtra, India.
                                    <br />
                                    Serving businesses across India.
                                </span>
                            </div>
                        </div>

                        {/* Contact CTA */}
                        <Link
                            to="/#contact"
                            className="inline-flex items-center gap-2 text-sm font-semibold text-purple-100 hover:text-white transition-colors mt-2"
                        >
                            Let's Talk
                            <FontAwesomeIcon icon={faArrowRight} />
                        </Link>
                    </div>

                </div>
            </div>

            {/* Divider */}
            <div className="w-full border-t border-white/20"></div>

            {/* Bottom Footer */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">

                <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-5">

                    <p className="text-sm text-white/70 text-center sm:text-left">
                        © {currentYear} Let'sTeamB. All Rights Reserved.
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-7">

                        <Link
                            to="/privacy-policy"
                            className="text-sm text-white/80 hover:text-white transition-colors"
                        >
                            Privacy Policy
                        </Link>

                        <Link
                            to="/terms-and-conditions"
                            className="text-sm text-white/80 hover:text-white transition-colors"
                        >
                            Terms & Conditions
                        </Link>

                        <a
                            href="/sitemap.xml"
                            className="text-sm text-white/80 hover:text-white transition-colors"
                        >
                            Sitemap
                        </a>

                    </div>
                </div>
            </div>

        </footer>
    );
};

export default Footer;
