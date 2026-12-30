
import React, { useState } from "react";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import {
    Eye,
    ExternalLink,
    Calendar,
    User,
    Tag,
    ArrowRight,
    Sparkles,
    FolderOpen,
} from "lucide-react";

import { projects } from "../data/projectsData.json";
import { usePopup } from "../context/PopupContext.jsx";
import LogoTestimonial from "@/components/logoTestimonial.jsx";
import seoConfig from "@/seo/seoConfig.js";
import { Helmet } from "react-helmet";

const categories = ["All", "Web", "Video Editing", "Graphic Designing", "Ads"];

const PortfolioPage = () => {
    const [activeCategory, setActiveCategory] = useState("All");

    const { openPopup } = usePopup();
    const seo = seoConfig.portfolio;

    const filteredProjects =
        activeCategory === "All"
            ? projects
            : projects.filter(
                  (project) => project.category === activeCategory
              );

    const openLink = (link) => {
        if (!link) return;
        window.open(link, "_blank", "noopener,noreferrer");
    };

    return (
        <>
            <Helmet>
                <title>{seo.title}</title>
                <meta name="description" content={seo.description} />
                <meta name="keywords" content={seo.keywords} />
                <link rel="canonical" href={seo.canonical} />
            </Helmet>

            <main className="w-full overflow-hidden font-poppins">

                {/* ================= HERO SECTION ================= */}
                <section className="relative w-full overflow-hidden bg-gradient-to-br from-[#101a4b] via-[#29205f] to-[#8054b8]">

                    {/* Background Effects */}
                    <div className="absolute -top-32 -right-20 w-96 h-96 bg-[#c4a5ff]/20 rounded-full blur-3xl pointer-events-none" />
                    <div className="absolute bottom-0 -left-20 w-80 h-80 bg-blue-400/20 rounded-full blur-3xl pointer-events-none" />

                    <div className="relative z-10 px-5 sm:px-10 lg:px-28 pt-5">
                        <Header />
                    </div>

                    <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-10 lg:px-12 py-16 lg:py-24">

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

                            {/* Hero Content */}
                            <div className="text-white">

                                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-md mb-7">
                                    <Sparkles size={16} className="text-[#c4a5ff]" />
                                    <span className="text-sm font-medium tracking-wide">
                                        Our Creative Work
                                    </span>
                                </div>

                                <p className="text-[#c4a5ff] text-sm sm:text-base uppercase tracking-[0.25em] font-semibold mb-4">
                                    Portfolio
                                </p>

                                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.12] tracking-tight">
                                    Ideas Into
                                    <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#c4a5ff] via-white to-[#c4a5ff]">
                                        Digital Impact.
                                    </span>
                                </h1>

                                <p className="text-white/80 text-base sm:text-lg leading-relaxed mt-7 max-w-xl">
                                    Every project tells a story. Explore how
                                    we combine creativity, technology and
                                    digital marketing to help brands build
                                    meaningful online experiences.
                                </p>

                                <div className="flex flex-wrap gap-3 mt-8">
                                    {["Web Development", "Creative Design", "Digital Marketing"].map(
                                        (item) => (
                                            <span
                                                key={item}
                                                className="px-4 py-2 rounded-full text-xs sm:text-sm border border-white/20 bg-white/10 text-white/90 backdrop-blur-md"
                                            >
                                                {item}
                                            </span>
                                        )
                                    )}
                                </div>

                                <div className="flex flex-col sm:flex-row gap-4 mt-10">
                                    <button
                                        onClick={() => openPopup(null)}
                                        className="inline-flex items-center justify-center gap-3 px-7 py-4 rounded-xl bg-white text-[#29205f] font-semibold hover:bg-[#c4a5ff] hover:text-[#101a4b] transition-all duration-300 shadow-xl hover:-translate-y-1"
                                    >
                                        Start Your Project
                                        <ArrowRight size={18} />
                                    </button>

                                    <a
                                        href="#projects"
                                        className="inline-flex items-center justify-center gap-3 px-7 py-4 rounded-xl border border-white/30 bg-white/10 text-white font-semibold hover:bg-white/20 transition-all duration-300"
                                    >
                                        Explore Projects
                                        <Eye size={18} />
                                    </a>
                                </div>

                                <p className="text-white/60 text-sm mt-8">
                                    Growing in Pune. Building for businesses
                                    across India.
                                </p>
                            </div>

                            {/* Hero Image */}
                            <div className="relative">

                                <div className="absolute inset-0 bg-[#c4a5ff]/20 blur-3xl rounded-full scale-90" />

                                <div className="relative rounded-3xl border border-white/20 bg-white/10 backdrop-blur-xl p-3 shadow-2xl rotate-1 hover:rotate-0 transition-transform duration-500">
                                    <img
                                        src="/portfolio-img-lets-teamb.webp"
                                        alt="Let'sTeamB creative portfolio showcase"
                                        className="w-full h-[300px] sm:h-[420px] object-cover rounded-2xl"
                                    />

                                    <div className="absolute -bottom-5 -left-3 sm:-left-8 bg-white rounded-2xl shadow-xl p-4 sm:p-5 max-w-[220px]">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#29205f] to-[#8054b8] flex items-center justify-center text-white">
                                                <Sparkles size={20} />
                                            </div>
                                            <div>
                                                <p className="text-[#101a4b] font-bold text-sm">
                                                    Creative Thinking
                                                </p>
                                                <p className="text-gray-500 text-xs">
                                                    Ideas made real
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="absolute -top-5 -right-3 sm:-right-6 bg-white rounded-xl shadow-xl px-4 py-3">
                                        <p className="text-xs text-gray-500">
                                            Our focus
                                        </p>
                                        <p className="text-sm font-bold text-[#29205f]">
                                            Create. Build. Grow.
                                        </p>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </section>

                {/* ================= PROJECTS SECTION ================= */}
                <section
                    id="projects"
                    className="relative w-full bg-gradient-to-b from-[#f8f7ff] via-white to-[#f1ebff] px-5 sm:px-10 lg:px-20 py-20 lg:py-28"
                >
                    <div className="absolute top-20 right-0 w-72 h-72 bg-[#c4a5ff]/10 blur-3xl rounded-full pointer-events-none" />

                    <div className="relative z-10 max-w-7xl mx-auto">

                        {/* Section Heading */}
                        <div className="max-w-3xl mx-auto text-center mb-14">

                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#8054b8]/10 text-[#8054b8] text-sm font-semibold mb-5">
                                <FolderOpen size={16} />
                                Selected Work
                            </div>

                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#101a4b] leading-tight">
                                Work That Speaks
                                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#29205f] to-[#8054b8]">
                                    For Itself.
                                </span>
                            </h2>

                            <p className="text-gray-600 text-base sm:text-lg leading-relaxed mt-5">
                                Explore our projects across web development,
                                creative design, video production and digital
                                advertising.
                            </p>
                        </div>

                        {/* Category Filters */}
                        <div className="flex flex-wrap justify-center gap-3 mb-12">
                            {categories.map((category) => (
                                <button
                                    key={category}
                                    onClick={() => setActiveCategory(category)}
                                    className={`px-5 sm:px-6 py-3 rounded-full text-sm font-semibold border transition-all duration-300 ${
                                        activeCategory === category
                                            ? "bg-gradient-to-r from-[#29205f] to-[#8054b8] text-white border-transparent shadow-lg shadow-purple-900/20"
                                            : "bg-white text-gray-600 border-gray-200 hover:border-[#8054b8] hover:text-[#8054b8]"
                                    }`}
                                >
                                    {category}
                                </button>
                            ))}
                        </div>

                        {/* Projects Grid */}
                        {filteredProjects.length > 0 ? (
                            <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">

                                {filteredProjects.map((project, index) => (
                                    <article
                                        key={project.id}
                                        className={`group relative bg-white rounded-2xl overflow-hidden border border-[#e9e3f5] shadow-md hover:shadow-2xl hover:shadow-[#29205f]/10 transition-all duration-500 hover:-translate-y-2 ${
                                            index % 3 === 1 ? "lg:mt-8" : ""
                                        }`}
                                    >

                                        {/* Project Image */}
                                        <div className="relative overflow-hidden h-56 bg-gradient-to-br from-[#29205f] to-[#8054b8]">

                                            <img
                                                src={`/${project.image}`}
                                                alt={project.title}
                                                loading="lazy"
                                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                            />

                                            <div className="absolute inset-0 bg-gradient-to-t from-[#101a4b]/80 via-transparent to-transparent opacity-70" />

                                            {/* Category */}
                                            <div className="absolute top-4 left-4">
                                                <span className="px-3 py-2 rounded-full text-xs font-semibold bg-white/95 text-[#29205f] shadow-lg">
                                                    {project.category}
                                                </span>
                                            </div>

                                            {/* Status */}
                                            <div
                                                className={`absolute top-4 right-4 px-3 py-2 rounded-full text-xs font-semibold ${
                                                    project.status === "Completed"
                                                        ? "bg-green-100 text-green-800"
                                                        : "bg-blue-100 text-blue-800"
                                                }`}
                                            >
                                                {project.status}
                                            </div>

                                            {/* External Link */}
                                            {project.link && (
                                                <button
                                                    onClick={() => openLink(project.link)}
                                                    aria-label={`View ${project.title}`}
                                                    className="absolute bottom-4 right-4 w-11 h-11 rounded-full bg-white text-[#29205f] flex items-center justify-center shadow-xl hover:bg-[#c4a5ff] transition-all duration-300 hover:scale-110"
                                                >
                                                    <ExternalLink size={19} />
                                                </button>
                                            )}
                                        </div>

                                        {/* Project Details */}
                                        <div className="p-6">

                                            <div className="flex items-center gap-2 text-[#8054b8] text-xs font-semibold uppercase tracking-wider mb-3">
                                                <Tag size={14} />
                                                {project.category}
                                            </div>

                                            <h3 className="text-xl font-bold text-[#101a4b] mb-3 group-hover:text-[#8054b8] transition-colors">
                                                {project.title}
                                            </h3>

                                            <p className="text-gray-600 text-sm leading-relaxed mb-5">
                                                {project.description?.length > 120
                                                    ? `${project.description.substring(0, 120)}...`
                                                    : project.description}
                                            </p>

                                            {/* Client and Duration */}
                                            <div className="flex flex-wrap justify-between gap-3 text-xs text-gray-500 border-t border-gray-100 pt-4 mb-5">

                                                <div className="flex items-center gap-2">
                                                    <User size={14} className="text-[#8054b8]" />
                                                    <span>{project.client}</span>
                                                </div>

                                                <div className="flex items-center gap-2">
                                                    <Calendar size={14} className="text-[#8054b8]" />
                                                    <span>{project.duration}</span>
                                                </div>
                                            </div>

                                            {/* Technologies */}
                                            {project.technologies?.length > 0 && (
                                                <div className="flex flex-wrap gap-2 mb-5">
                                                    {project.technologies
                                                        .slice(0, 3)
                                                        .map((tech, idx) => (
                                                            <span
                                                                key={`${tech}-${idx}`}
                                                                className="px-3 py-1.5 rounded-lg bg-[#f4f0fb] text-[#514078] text-xs font-medium"
                                                            >
                                                                {tech}
                                                            </span>
                                                        ))}

                                                    {project.technologies.length > 3 && (
                                                        <span className="px-3 py-1.5 rounded-lg bg-[#f4f0fb] text-[#514078] text-xs font-medium">
                                                            +{project.technologies.length - 3}
                                                        </span>
                                                    )}
                                                </div>
                                            )}

                                            {/* Results */}
                                            {project.results && (
                                                <div className="rounded-xl bg-gradient-to-r from-[#f8f7ff] to-[#f1ebff] p-4">
                                                    <p className="text-xs text-[#8054b8] font-bold uppercase tracking-wider mb-2">
                                                        Key Results
                                                    </p>
                                                    <p className="text-sm text-[#29205f] font-semibold leading-relaxed">
                                                        {project.results}
                                                    </p>
                                                </div>
                                            )}
                                        </div>
                                    </article>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-16 px-5 rounded-2xl bg-white border border-[#e9e3f5]">
                                <FolderOpen
                                    size={40}
                                    className="mx-auto text-[#8054b8] mb-4"
                                />
                                <h3 className="text-xl font-bold text-[#101a4b]">
                                    No projects found
                                </h3>
                                <p className="text-gray-500 mt-2">
                                    Try selecting another category.
                                </p>
                                <button
                                    onClick={() => setActiveCategory("All")}
                                    className="mt-5 text-[#8054b8] font-semibold hover:underline"
                                >
                                    View all projects
                                </button>
                            </div>
                        )}

                    </div>
                </section>

                {/* ================= CLIENT LOGOS ================= */}
                <section className="w-full bg-gradient-to-br from-[#101a4b] via-[#29205f] to-[#8054b8] px-5 sm:px-10 lg:px-20 py-16 lg:py-20">
                    <div className="max-w-7xl mx-auto">
                        <LogoTestimonial />
                    </div>
                </section>

                {/* ================= CTA SECTION ================= */}
                <section className="relative w-full overflow-hidden bg-gradient-to-br from-[#f8f7ff] via-white to-[#eee7ff] px-5 sm:px-10 lg:px-20 py-20 lg:py-28">

                    <div className="absolute -top-20 -right-20 w-80 h-80 bg-[#c4a5ff]/20 blur-3xl rounded-full pointer-events-none" />
                    <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-[#8054b8]/10 blur-3xl rounded-full pointer-events-none" />

                    <div className="relative max-w-4xl mx-auto text-center">

                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#8054b8]/10 text-[#8054b8] text-sm font-semibold mb-6">
                            <Sparkles size={16} />
                            Have an idea in mind?
                        </div>

                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#101a4b] leading-tight">
                            Your Next Big Idea
                            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#29205f] to-[#8054b8]">
                                Starts Here.
                            </span>
                        </h2>

                        <p className="text-gray-600 text-base sm:text-lg leading-relaxed mt-6 mb-9 max-w-2xl mx-auto">
                            Let's collaborate to turn your vision into
                            something meaningful. Tell us about your project
                            and let's explore what's possible.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center">

                            <button
                                onClick={() => openPopup(null)}
                                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-[#29205f] to-[#8054b8] text-white font-semibold shadow-lg shadow-purple-900/20 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                            >
                                Start a Conversation
                                <ArrowRight size={18} />
                            </button>

                            <button
                                onClick={() =>
                                    openLink(
                                        "https://drive.google.com/file/d/1CdZH0ACV2eDdKxxNHqRLNP_n3AdBDIdd/view?usp=sharing"
                                    )
                                }
                                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl border-2 border-[#29205f]/20 text-[#29205f] font-semibold hover:bg-[#29205f] hover:text-white transition-all duration-300"
                            >
                                Download Brochure
                                <ExternalLink size={17} />
                            </button>

                        </div>

                        <p className="text-sm text-gray-500 mt-7">
                            Based in Pune, Maharashtra · Working across India
                        </p>
                    </div>
                </section>

            </main>

            <Footer />
        </>
    );
};

export default PortfolioPage;
