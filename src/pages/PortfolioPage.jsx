import React, { useState } from "react";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import { Eye, ExternalLink, Calendar, User, Tag, ArrowRight } from "lucide-react";

import {projects} from "../data/projectsData.json"
import {usePopup} from "../context/PopupContext.jsx";
import LogoTestimonial from "@/components/logoTestimonial.jsx";
import seoConfig from "@/seo/seoConfig.js";
import {Helmet} from "react-helmet";
const categories = ["All", "Web", "Video Editing", "Graphic Designing", "Ads"];

const PortfolioPage = () => {
    const [activeCategory, setActiveCategory] = useState("All");

    const {openPopup} = usePopup();

    const seo = seoConfig.portfolio;

    const filteredProjects =
        activeCategory === "All"
            ? projects
            : projects.filter((p) => p.category === activeCategory);

    const openLink = (link) => {
        window.open(link, '_blank', 'noopener,noreferrer');
    };

    return (
        <>
            <Helmet>
                <title>{seo.title}</title>
                <meta name="description" content={seo.description} />
                <meta name="keywords" content={seo.keywords} />
                <link rel="canonical" href={seo.canonical} />
            </Helmet>

            <div className="flex flex-col items-center justify-center font-poppins">
                {/* Hero Section */}
                <div className="w-full bg-gradient-to-b from-[#101a4b] to-purple-400">
                    <div className="px-6 sm:px-10 lg:px-28 py-4">
                        <Header />
                    </div>
                    <div className="flex flex-col lg:flex-row items-center justify-between px-6 sm:px-10 lg:px-28 pb-16 gap-12">
                        {/* Text Content */}
                        <div className="w-full lg:w-1/2 flex flex-col items-start">
                            <h1 className="uppercase font-lato text-sm sm:text-base text-white">Portfolio</h1>
                            <h2 className="text-3xl sm:text-5xl font-semibold font-lato tracking-wide leading-tight text-white mt-3">
                                Transforming Ideas Into Digital Excellence.
                            </h2>
                            <p className="text-white mt-6 text-base sm:text-lg">
                                At Let’s Team B, we believe every project is an opportunity to create impact. From startups to established enterprises, we’ve partnered with businesses across India to craft websites, videos, and designs that deliver measurable growth.
                            </p>
                        </div>
                        {/* Image */}
                        <div className="w-full lg:w-1/2">
                            <img
                                src="/portfolio-img-lets-teamb.webp"
                                alt="Portfolio Showcase"
                                className="w-full max-w-md mx-auto rounded-2xl shadow-2xl"
                            />
                        </div>
                    </div>
                </div>

                {/* Portfolio Section */}
                <div className="w-full bg-[#f9f9fb] px-6 sm:px-10 lg:px-20 py-24">
                    {/* Section Header */}
                    <div className="max-w-7xl mx-auto text-center mb-16">
                        <h2 className="text-4xl sm:text-5xl font-lato font-bold text-[#101a4b]">
                            Our Recent Projects
                        </h2>
                        <p className="text-base sm:text-lg text-gray-600 mt-4 max-w-2xl mx-auto">
                            Each project represents our commitment to excellence, innovation, and delivering measurable results for our clients across various industries.
                        </p>
                    </div>

                    {/* Filter Buttons */}
                    <div className="flex flex-wrap justify-center gap-4 mb-12">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setActiveCategory(category)}
                                className={`px-6 py-3 rounded-full text-sm font-medium border-2 transition-all duration-300 ${
                                    activeCategory === category
                                        ? "bg-purple-500 text-white border-purple-500"
                                        : "border-gray-300 text-gray-700 hover:border-purple-400 hover:text-purple-600 bg-white"
                                }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>

                    {/* Projects Grid */}
                    <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
                        {filteredProjects.map((project, index) => (
                            <div
                                key={project.id}
                                className={`bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group ${
                                    index % 3 === 1 ? 'lg:mt-8' : ''
                                }`}
                            >
                                {/* Project Image */}
                                <div className="relative overflow-hidden">
                                    <img
                                        src={`/${project.image}`}
                                        alt={project.title}
                                        className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        <div className="absolute bottom-4 left-4 right-4 flex gap-2">
                                            <button className="p-2 bg-white/90 rounded-full text-gray-800 hover:bg-white transition-colors hover:cursor-pointer" onClick={() => openLink(project.link)}>
                                                <ExternalLink size={16} />
                                            </button>
                                        </div>
                                    </div>
                                    {/* Status Badge */}
                                    <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-medium ${
                                        project.status === 'Completed'
                                            ? 'bg-green-100 text-green-800'
                                            : 'bg-blue-100 text-blue-800'
                                    }`}>
                                        {project.status}
                                    </div>
                                </div>

                                {/* Project Content */}
                                <div className="p-6">
                                    <div className="flex items-center gap-2 mb-3">
                                        <Tag size={14} className="text-purple-500" />
                                        <span className="text-xs font-medium text-purple-600 bg-purple-50 px-2 py-1 rounded">
                                            {project.category}
                                        </span>
                                    </div>

                                    <h3 className="text-xl font-bold text-[#101a4b] mb-2">
                                        {project.title}
                                    </h3>

                                    <p className="text-gray-600 text-sm mb-4">
                                        {project.description.length > 120
                                            ? `${project.description.substring(0, 120)}...`
                                            : project.description}
                                    </p>

                                    {/* Client & Duration */}
                                    <div className="flex justify-between items-center mb-4 text-xs text-gray-500">
                                        <div className="flex items-center gap-1">
                                            <User size={12} />
                                            <span>{project.client}</span>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <Calendar size={12} />
                                            <span>{project.duration}</span>
                                        </div>
                                    </div>

                                    {/* Technologies */}
                                    <div className="flex flex-wrap gap-1 mb-4">
                                        {project.technologies.slice(0, 3).map((tech, idx) => (
                                            <span
                                                key={idx}
                                                className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                        {project.technologies.length > 3 && (
                                            <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                                                +{project.technologies.length - 3}
                                            </span>
                                        )}
                                    </div>

                                    {/* Results */}
                                    <div className="pt-4 border-t border-gray-100">
                                        <p className="text-xs text-gray-500 mb-2">Key Results:</p>
                                        <p className="text-sm text-gray-700 font-medium">
                                            {project.results}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Logo Section */}
                <div className="w-full bg-white px-6 sm:px-10 lg:px-20 py-16">
                    <div className="max-w-7xl mx-auto text-center">
                        <LogoTestimonial />
                    </div>
                </div>

                {/* Call to Action Section */}
                <div className="w-full bg-white px-6 sm:px-10 lg:px-20 py-24">
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-4xl sm:text-5xl font-lato font-bold text-[#101a4b] mb-6">
                            Ready to Start Your Project?
                        </h2>
                        <p className="text-base sm:text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                            Let's collaborate to bring your vision to life. Our team is ready to deliver exceptional results that drive your business forward.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button className="inline-block px-8 py-3 bg-gradient-to-r from-[#101a4b] to-purple-600 text-white rounded-lg font-medium hover:shadow-lg transition-all duration-300 hover:cursor-pointer" onClick={() => openPopup(null)}>
                                Get Started Today
                            </button>
                            <button className="inline-block px-8 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-medium hover:border-purple-400 hover:text-purple-600 transition-all duration-300 hover:cursor-pointer" onClick={() => window.open("https://drive.google.com/file/d/1CdZH0ACV2eDdKxxNHqRLNP_n3AdBDIdd/view?usp=sharing","_blank","noopener,noreferrer")}>
                                Download Brochure
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </>
    );
};

export default PortfolioPage;