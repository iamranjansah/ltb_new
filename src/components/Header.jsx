import React, { useState } from 'react';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faTimes } from "@fortawesome/free-solid-svg-icons";
import {usePopup} from "../context/PopupContext.jsx";
import {useNavigate} from "react-router-dom";
import {Link} from "react-router-dom"

const Header = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    const { openPopup } = usePopup();
    const navigate = useNavigate();

    return (
        <div className="flex flex-col items-center justify-center w-full text-white relative gap-5 font-poppins">
            {/* Top Row */}
            <div className="flex items-center justify-between w-full py-2">
                <div className="w-[100px] lg:w-[150px] hover:cursor-pointer" onClick={() => navigate('/')}>
                    <img src="./logo.png" alt="logo" className="w-full" />
                </div>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center justify-center gap-10 text-base">
                    <Link to="/about">About</Link>
                    <Link to="/portfolio">Porfolio</Link>
                    <Link to="/services">Services</Link>
                    <Link to="/ad-estimator">Ad Estimator</Link>
                </div>

                {/* Desktop Button */}
                <div className="relative py-[0.06rem] hidden md:block">
                    <div className="absolute left-0 bottom-0 rounded-full bg-gradient-to-l from-white via-white via-20% to-[#1d2158] to-80% h-full w-[101.5%]"></div>
                    <button
                        onClick={() => openPopup(null)}
                        className="relative rounded-full px-8 py-2 text-base text-white bg-[#1d2158] flex items-center hover:cursor-pointer"
                    >
                        Let's talk <span className="ml-2">↗</span>
                    </button>
                </div>

                {/* Mobile Hamburger */}
                <div className="md:hidden z-50" onClick={() => setMenuOpen(!menuOpen)}>
                    <FontAwesomeIcon icon={menuOpen ? faTimes : faBars} size="lg" />
                </div>
            </div>

            {/* Separator */}
            <div className="bg-gradient-to-r from-transparent via-[#6d589d] to-transparent h-[1px] w-full md:mb-16"></div>

            {/* Mobile Menu */}
            {menuOpen && (
                <div className="md:hidden absolute top-[100%] left-0 w-full bg-[#1d2158] text-white flex flex-col items-center py-6 gap-6 shadow-lg z-40 animate-slide-down">
                    <Link to="/about" onClick={() => setMenuOpen(false)}>About</Link>
                    <Link to="/portfolio" onClick={() => setMenuOpen(false)}>Portfolio</Link>
                    <Link to="/services" onClick={() => setMenuOpen(false)}>Services</Link>
                    <Link to="/ad-estimator" onClick={() => setMenuOpen(false)}>Ad Estimator</Link>
                    <button
                        className="mt-4 rounded-full px-6 py-2 text-white bg-purple-600 hover:bg-purple-700"
                        onClick={() => openPopup(null)}
                    >
                        Let's talk ↗
                    </button>
                </div>
            )}
        </div>
    );
};

export default Header;
