import React from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faFacebookF,
    faXTwitter,
    faLinkedinIn,
    faInstagram
} from "@fortawesome/free-brands-svg-icons";
import {faEnvelope, faLocationDot, faPhone} from "@fortawesome/free-solid-svg-icons";

const Footer = () => {
    return (
        <footer className="bg-gradient-to-r from-[#101a4b] to-purple-400 text-white font-poppins w-full">
            {/* Main Footer Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">

                {/* Logo & About + Social Links */}
                <div className="flex flex-col items-start gap-6">
                    <div className="w-[150px]">
                        <img src="/logo-lets-teamb.webp" alt="logo" className="w-full" />
                    </div>
                    <p className="text-white/80 leading-relaxed">
                        A digital agency focused on creating unique and impactful online experiences to grow your business.
                    </p>
                    {/* Social Links */}
                    <div className="flex items-center gap-4 mt-2">
                        <a href="https://www.facebook.com/letsteamb" target="_blank" rel="noopener noreferrer" className="hover:text-purple-200 transition-colors">
                            <FontAwesomeIcon icon={faFacebookF} />
                        </a>
                        <a href="https://www.x.com/letsteamb" target="_blank" rel="noopener noreferrer" className="hover:text-purple-200 transition-colors">
                            <FontAwesomeIcon icon={faXTwitter} />
                        </a>
                        <a href="https://www.linkedin.com/company/letsteamb" target="_blank" rel="noopener noreferrer" className="hover:text-purple-200 transition-colors">
                            <FontAwesomeIcon icon={faLinkedinIn} />
                        </a>
                        <a href="https://www.instagram.com/letsteamb" target="_blank" rel="noopener noreferrer" className="hover:text-purple-200 transition-colors">
                            <FontAwesomeIcon icon={faInstagram} />
                        </a>
                    </div>
                </div>

                {/* Services Section */}
                <div className="flex flex-col items-start gap-4">
                    <h3 className="text-xl font-semibold mb-2">Services</h3>
                    <ul className="flex flex-col gap-2 text-white/80">
                        <li><Link to="/#services" className="hover:text-purple-200 transition-colors">Web Development</Link></li>
                        <li><Link to="/#services" className="hover:text-purple-200 transition-colors">Google & Meta Ads</Link></li>
                        <li><Link to="/#services" className="hover:text-purple-200 transition-colors">Video & Reels Editing</Link></li>
                        <li><Link to="/#services" className="hover:text-purple-200 transition-colors">Graphic Designing</Link></li>
                        <li><Link to="/#services" className="hover:text-purple-200 transition-colors">SEO Optimization</Link></li>
                    </ul>
                </div>

                {/* Get in Touch + Map */}
                <div className="flex flex-col items-start gap-4">
                    {/* Heading */}
                    <h3 className="text-2xl font-semibold mb-2">Get in Touch</h3>

                    {/* Contact */}
                    <div className="flex flex-col gap-2">
                        <a
                            href="mailto:hello@letsteamb.com"
                            className="flex items-center gap-2 text-lg sm:text-base font-normal text-white/80 hover:text-purple-200 transition-colors"
                        >
                            <FontAwesomeIcon icon={faEnvelope} className="text-white/70" />
                            hello@letsteamb.com
                        </a>
                        <a
                            href="tel:+918084887770"
                            className="flex items-center gap-2 text-lg sm:text-base font-normal text-white/80 hover:text-purple-200 transition-colors"
                        >
                            <FontAwesomeIcon icon={faPhone} className="text-white/70" />
                            +91 80848 87770
                        </a>
                        <div className={`w-[70%] text-white/70 flex items-start justify-start gap-2`}>
                            <FontAwesomeIcon icon={faLocationDot} className={`mt-[0.1rem]`}/>
                            <span>Jagatipota, Kolkata, West Bengal - 700099</span>
                        </div>
                    </div>
                </div>

            </div>

            {/* Divider */}
            <div className="w-full border-t border-white/20 max-w-7xl mx-auto"></div>

            {/* Bottom Bar */}
            <div className="flex flex-col-reverse sm:flex-row items-center justify-between py-6 w-full gap-4 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <p className="text-sm text-white/60 text-center sm:text-left">
                    &copy; Let'sTeamB. Copyright 2025 All Rights Reserved
                </p>
                <div className="flex items-end justify-center gap-6 sm:gap-8">
                    <Link to="/privacy-policy" className="text-sm hover:text-white transition-colors">Privacy Policy</Link>
                    <Link to="/terms-and-conditions" className="text-sm hover:text-white transition-colors">Terms Of Use</Link>
                    <a href="/sitemap.xml" className="text-sm hover:text-white transition-colors">Site Map</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
