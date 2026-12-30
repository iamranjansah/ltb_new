
import React, { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faBars,
    faTimes,
    faArrowUpRightFromSquare,
    faChevronDown,
} from "@fortawesome/free-solid-svg-icons";
import { Link, useNavigate, useLocation } from "react-router-dom";

const Header = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    const navigate = useNavigate();
    const location = useLocation();

    const navLinks = [
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
        { name: "Portfolio", path: "/portfolio" },
        { name: "Services", path: "/services" },
        { name: "Cumtomise Service", path: "/price-cal" },
        { name: "Ad Estimator", path: "/ad-estimator" },
    ];

    // Detect page scroll
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };

        window.addEventListener("scroll", handleScroll);
        handleScroll();

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Close menu after route change
    useEffect(() => {
        setMenuOpen(false);
    }, [location.pathname]);

    // Prevent background scrolling when mobile menu is open
    useEffect(() => {
        document.body.style.overflow = menuOpen ? "hidden" : "";

        return () => {
            document.body.style.overflow = "";
        };
    }, [menuOpen]);

    const handleContact = () => {
        setMenuOpen(false);
        navigate("/contact");
    };

    return (
        <header className="relative z-50 w-full font-poppins">

            {/* Desktop + Mobile Navigation */}
            <nav
                className={`
                    relative flex items-center justify-between
                    w-full px-4 sm:px-6 lg:px-7 py-3
                    rounded-2xl border transition-all duration-300
                    ${
                        scrolled
                            ? "bg-[#111322]/95 border-white/15 shadow-[0_12px_40px_rgba(0,0,0,0.3)] backdrop-blur-2xl"
                            : "bg-white/[0.045] border-white/10 backdrop-blur-xl"
                    }
                `}
            >

                {/* Logo */}
                <Link
                    to="/"
                    aria-label="Let'sTeamB Home"
                    className="relative flex items-center shrink-0 group"
                >
                    <img
                        src="/logo-lets-teamb.webp"
                        alt="Let'sTeamB - Digital Marketing Agency"
                        className="w-[105px] sm:w-[125px] lg:w-[145px] object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden lg:flex items-center justify-center gap-1 xl:gap-2">

                    {navLinks.map((link) => {
                        const isActive =
                            link.path === "/"
                                ? location.pathname === "/"
                                : location.pathname.startsWith(link.path);

                        return (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`
                                    relative px-4 xl:px-5 py-2.5
                                    text-sm xl:text-[14px] font-medium
                                    rounded-full transition-all duration-300
                                    ${
                                        isActive
                                            ? "text-white bg-white/10"
                                            : "text-gray-400 hover:text-white hover:bg-white/[0.07]"
                                    }
                                `}
                            >
                                {link.name}

                                {isActive && (
                                    <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-purple-400" />
                                )}
                            </Link>
                        );
                    })}
                </div>

                {/* Desktop CTA */}
                <div className="hidden lg:block">
                    <button
                        onClick={handleContact}
                        className="group relative inline-flex items-center gap-3 rounded-full px-6 xl:px-7 py-3 text-sm font-semibold text-white bg-gradient-to-r from-violet-600 to-indigo-500 shadow-lg shadow-purple-900/20 hover:shadow-purple-500/30 hover:-translate-y-0.5 transition-all duration-300"
                    >
                        Let's Talk

                        <span className="flex items-center justify-center w-6 h-6 rounded-full bg-white/15 group-hover:bg-white/25 transition-colors">
                            <FontAwesomeIcon
                                icon={faArrowUpRightFromSquare}
                                className="text-[10px]"
                            />
                        </span>
                    </button>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    type="button"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                    aria-expanded={menuOpen}
                    className="lg:hidden flex items-center justify-center w-11 h-11 rounded-xl border border-white/10 bg-white/[0.06] text-white hover:bg-white/15 transition-all duration-300"
                >
                    <FontAwesomeIcon
                        icon={menuOpen ? faTimes : faBars}
                        className="text-lg"
                    />
                </button>
            </nav>

            {/* Mobile Navigation Overlay */}
            <div
                className={`
                    lg:hidden fixed inset-0 z-[-1]
                    bg-black/70 backdrop-blur-sm
                    transition-opacity duration-300
                    ${menuOpen ? "opacity-100 visible" : "opacity-0 invisible"}
                `}
                onClick={() => setMenuOpen(false)}
                aria-hidden="true"
            />

            {/* Mobile Menu Panel */}
            <div
                className={`
                    lg:hidden absolute top-[calc(100%+12px)] left-0
                    w-full rounded-2xl overflow-hidden
                    border border-white/10
                    bg-[#111322]/98 backdrop-blur-2xl
                    shadow-[0_25px_70px_rgba(0,0,0,0.5)]
                    transition-all duration-300 origin-top
                    ${
                        menuOpen
                            ? "opacity-100 translate-y-0 scale-100 visible"
                            : "opacity-0 -translate-y-3 scale-[0.98] invisible pointer-events-none"
                    }
                `}
            >

                <div className="p-4 sm:p-5">

                    {/* Mobile Menu Heading */}
                    <div className="flex items-center justify-between px-2 pb-4 border-b border-white/10">
                        <div>
                            <p className="text-white text-sm font-semibold">
                                Explore Let'sTeamB
                            </p>
                            <p className="text-gray-500 text-[11px] mt-1">
                                Your digital growth partner
                            </p>
                        </div>

                        <span className="text-[10px] tracking-widest text-purple-300 uppercase">
                            Navigation
                        </span>
                    </div>

                    {/* Mobile Links */}
                    <div className="flex flex-col mt-3">
                        {navLinks.map((link, index) => {
                            const isActive =
                                link.path === "/"
                                    ? location.pathname === "/"
                                    : location.pathname.startsWith(link.path);

                            return (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    onClick={() => setMenuOpen(false)}
                                    className={`
                                        flex items-center justify-between
                                        px-3 py-4 rounded-xl
                                        transition-all duration-300
                                        ${
                                            isActive
                                                ? "text-white bg-purple-500/15"
                                                : "text-gray-400 hover:text-white hover:bg-white/[0.05]"
                                        }
                                    `}
                                >
                                    <div className="flex items-center gap-4">
                                        <span className="text-[10px] text-purple-300/60 font-mono">
                                            0{index + 1}
                                        </span>

                                        <span className="text-sm font-medium">
                                            {link.name}
                                        </span>
                                    </div>

                                    <FontAwesomeIcon
                                        icon={faArrowUpRightFromSquare}
                                        className="text-[11px] text-gray-600"
                                    />
                                </Link>
                            );
                        })}
                    </div>

                    {/* Mobile CTA */}
                    <div className="mt-4 pt-4 border-t border-white/10">
                        <button
                            onClick={handleContact}
                            className="w-full flex items-center justify-center gap-3 rounded-xl px-6 py-4 bg-gradient-to-r from-violet-600 to-indigo-500 text-white text-sm font-semibold shadow-lg hover:opacity-90 transition-all duration-300"
                        >
                            Let's Talk About Your Project
                            <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
                        </button>

                        <p className="text-center text-[10px] text-gray-500 mt-4">
                            Growing in Pune. Serving Across India.
                        </p>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
