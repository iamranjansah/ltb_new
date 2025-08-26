import React from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faFacebookF,
    faXTwitter,
    faLinkedinIn,
    faInstagram
} from "@fortawesome/free-brands-svg-icons";
import { faEnvelope, faPhone } from "@fortawesome/free-solid-svg-icons";

const Footer = () => {
    return (
        <footer className="bg-gradient-to-r from-[#101a4b] to-purple-400 text-white font-poppins w-full">
            {/* Main Footer Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">

                {/* Logo & About + Social Links */}
                <div className="flex flex-col items-start gap-6">
                    <div className="w-[150px]">
                        <img src="logo.png" alt="logo" className="w-full" />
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
                            href="tel:+919876547894"
                            className="flex items-center gap-2 text-lg sm:text-base font-normal text-white/80 hover:text-purple-200 transition-colors"
                        >
                            <FontAwesomeIcon icon={faPhone} className="text-white/70" />
                            +91 98765 47894
                        </a>
                    </div>

                    {/* Google Map */}
                    <div className="mt-4 w-full h-40 rounded-lg overflow-hidden shadow-lg">
                        <iframe
                            title="Google Map"
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3559.398409205573!2d80.94616621504442!3d26.84670878315782!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399957f4e7ff0b2b%3A0xa9f07ec7ae95e3e9!2sLucknow%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1678183247089!5m2!1sen!2sin"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        ></iframe>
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
                    <a href="/privacy-policy" className="text-sm hover:text-white transition-colors">Privacy Policy</a>
                    <a href="/terms-and-conditions" className="text-sm hover:text-white transition-colors">Terms Of Use</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
