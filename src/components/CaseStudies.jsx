import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faAngleRight, faLocationArrow } from '@fortawesome/free-solid-svg-icons';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {topProjects} from "../data/topProjects.json"
import {useNavigate} from "react-router-dom";

const CaseStudies = () => {
    const navigate = useNavigate();

    const [currentSlide, setCurrentSlide] = useState(1);
    const [dimensions, setDimensions] = useState({ cardWidthRem: 30, gapRem: 5 });
    const [selectedCategory, setSelectedCategory] = useState("All");
    const categories = ["All", "Video Editing", "Graphic Designing", "Web"];

    const projects = selectedCategory === "All"
        ? topProjects
        : topProjects.filter(p => p.category === selectedCategory);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 768) {
                setDimensions({ cardWidthRem: 18, gapRem: 2 });
            } else if (window.innerWidth < 1024) {
                setDimensions({ cardWidthRem: 22, gapRem: 4 });
            } else {
                setDimensions({ cardWidthRem: 30, gapRem: 5 });
            }
        };
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev === 0 ? projects.length - 1 : prev - 1));
    };

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev === projects.length - 1 ? 0 : prev + 1));
    };

    const getSliderStyles = () => {
        const { cardWidthRem, gapRem } = dimensions;
        const totalSlideWidthRem = cardWidthRem + gapRem;
        const offsetToCenterRem = cardWidthRem / 2;
        return {
            transform: `translateX(calc(-${currentSlide * totalSlideWidthRem}rem + 50% - ${offsetToCenterRem}rem))`
        };
    };

    return (
        <div className="flex flex-col items-center justify-center w-full font-poppins overflow-x-hidden">
            <div className="flex flex-col items-center justify-center gap-8 w-full max-w-7xl px-4 py-16 md:py-24">
                <div className="flex flex-col md:flex-row items-center justify-between gap-8 w-full">
                    <div className="flex flex-col items-start justify-center gap-4 text-center md:text-left w-full">
                        <div className="px-6 py-1 bg-purple-200 rounded-full font-lato text-purple-800">
                            Case Studies
                        </div>
                        <h1 className="font-lato text-3xl md:text-4xl lg:text-5xl font-semibold text-[#101a4b]">
                            <FontAwesomeIcon icon={faAngleRight} className="text-[#B589D6] mr-1" />
                            Our Client Projects
                        </h1>

                        {/* Category Filters */}
                        <div className="flex flex-wrap gap-3 mt-4">
                            {categories.map((cat) => (
                                <button
                                    key={cat}
                                    className={`px-4 py-2 rounded-full text-sm font-medium border ${
                                        selectedCategory === cat
                                            ? 'bg-purple-500 text-white border-purple-500'
                                            : 'text-purple-600 border-purple-300 hover:bg-purple-100'
                                    } transition-all`}
                                    onClick={() => {
                                        setSelectedCategory(cat);
                                        setCurrentSlide(0);
                                    }}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Navigation Buttons */}
                    <div className="flex-shrink-0 flex items-center gap-2 *:hover:cursor-pointer">
                        <button
                            onClick={prevSlide}
                            className="flex items-center justify-center w-12 h-12 bg-white border-2 border-purple-200 rounded-full hover:bg-purple-50 transition-all shadow-md"
                        >
                            <ChevronLeft className="w-5 h-5 text-purple-600" />
                        </button>
                        <button
                            onClick={nextSlide}
                            className="flex items-center justify-center w-12 h-12 bg-purple-500 border-2 border-purple-500 rounded-full hover:bg-purple-600 transition-all shadow-md"
                        >
                            <ChevronRight className="w-5 h-5 text-white" />
                        </button>
                    </div>
                </div>

                {/* Carousel */}
                <div className="relative w-full mt-16 lg:mt-24">
                    <div
                        className="flex items-center transition-transform duration-500 ease-in-out"
                        style={{ ...getSliderStyles(), gap: `${dimensions.gapRem}rem` }}
                    >
                        {projects.map((project, index) => (
                            <div
                                key={project.id}
                                className="flex-shrink-0"
                                style={{ width: `${dimensions.cardWidthRem}rem` }}
                            >
                                <div
                                    className={`flex flex-col items-start justify-center gap-4 transition-all duration-500 ${
                                        currentSlide === index ? 'scale-100' : 'scale-75 opacity-60'
                                    }`}
                                >
                                    <div
                                        className={`p-2 border-4 rounded-3xl transition-all duration-300 ${
                                            currentSlide === index ? 'border-purple-400 shadow-2xl shadow-purple-400/50' : 'border-transparent'
                                        }`}
                                    >
                                        <img
                                            src={project.image}
                                            alt={project.title}
                                            className="rounded-2xl w-full h-auto aspect-[4/3] object-cover"
                                        />
                                    </div>
                                    <div
                                        className={`flex-col items-start justify-center gap-1 px-2 transition-opacity duration-300 ${
                                            currentSlide === index ? 'flex opacity-100' : 'hidden opacity-0'
                                        }`}
                                    >
                                        <h4 className="text-xl md:text-2xl font-bold font-lato">{project.title}</h4>
                                        <p className="text-sm sm:text-base text-gray-600">{project.shortDescription}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Portfolio Redirect Button */}
                <div className="mt-10">
                    <button
                        className="rounded-full px-6 py-3 bg-purple-600 bg-gradient-to-tr from-purple-500 to-purple-300 text-white transition-all hover:cursor-pointer hover:scale-105 duration-300"
                        onClick={() => navigate("/portfolio")}
                    >
                        View Full Portfolio
                        <FontAwesomeIcon icon={faAngleRight} className="ml-2" />
                    </button>
                </div>
            </div>

            {/* Call to Action */}
            <div className="flex flex-col items-center justify-center bg-gradient-to-b from-[#101a4b] to-purple-400 w-full py-12 px-4 text-center text-white gap-6">
                <h3 className="text-3xl md:text-4xl font-semibold">
                    Let’s Grow Together
                    <br />
                    Schedule Free Call Today !!
                </h3>
                <button
                    className="rounded-full px-6 py-3 bg-gradient-to-tr from-purple-500 to-purple-300 text-white text-lg hover:cursor-pointer"
                    onClick={() => window.open('https://calendly.com/letsteamb/quick-chat', '_blank')}
                >
                    Book Now
                    <FontAwesomeIcon icon={faLocationArrow} className="ml-2" />
                </button>
            </div>
        </div>
    );
};

export default CaseStudies;
