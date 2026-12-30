
import React from "react";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";

import {
    Code,
    BarChart3,
    Video,
    PenTool,
    TrendingUp,
    ArrowRight,
    Check,
    Users,
    Trophy,
    Target,
    Zap,
    Smartphone,
    Search,
    Play,
    Palette,
    MousePointer,
    Sparkles,
    Globe,
    Lightbulb,
    Rocket,
} from "lucide-react";

import { useCalendly } from "@/context/CalendlyContext.jsx";
import { usePopup } from "@/context/PopupContext.jsx";
import { Helmet } from "react-helmet";
import seoConfig from "@/seo/seoConfig.js";

const ServicesPage = () => {
    const seo = seoConfig.services;

    const { openCalendlyPopup } = useCalendly();
    const { openPopup } = usePopup();

    // SERVICES
    const services = [
        {
            name: "Web Development",
            description:
                "Building responsive, modern and high-performance websites for your business.",
            detailedDescription:
                "Your website is your digital storefront. We create modern, mobile-friendly, and SEO-optimized websites that look professional and perform smoothly. From business websites to e-commerce platforms, we build digital experiences around your business requirements.",
            icon: Code,
            features: [
                "Responsive Website Design",
                "E-commerce Solutions",
                "Custom Web Applications",
            ],
        },
        {
            name: "Google and Meta Ads",
            description:
                "Reach the right audience with strategically planned advertising campaigns.",
            detailedDescription:
                "We plan and manage advertising campaigns across Google, Facebook and Instagram. Our approach focuses on audience targeting, campaign testing and ongoing optimization to help your business reach potential customers.",
            icon: BarChart3,
            features: [
                "Campaign Strategy & Setup",
                "Audience Targeting",
                "A/B Testing & Optimization",
            ],
        },
        {
            name: "Video and Reels Editing",
            description:
                "Engaging video content designed for social media and digital marketing.",
            detailedDescription:
                "We edit videos, reels and promotional content that communicate your brand message clearly. From social media videos to corporate explainers, we help turn your raw footage and ideas into polished content.",
            icon: Video,
            features: [
                "Social Media Videos & Reels",
                "Corporate Explainer Videos",
                "Brand Storytelling Content",
            ],
        },
        {
            name: "UGC Video Creation & Video Ads",
            description:
                "Authentic creator-style videos and promotional creatives for your brand.",
            detailedDescription:
                "Bring your brand closer to your audience with UGC-style videos and video advertisements. We create product demonstrations, unboxing videos, testimonials and promotional creatives designed for social media platforms and advertising campaigns.",
            icon: Play,
            features: [
                "UGC-Style Product Videos",
                "Promotional & Performance Video Ads",
                "Product Reviews & Testimonials",
                "Instagram & Facebook Ad Creatives",
                "Brand Storytelling & Product Demos",
            ],
        },
        {
            name: "Graphic Designing",
            description:
                "Creative visual communication that gives your brand a consistent identity.",
            detailedDescription:
                "We design logos, social media graphics, brochures, posters and advertising creatives that communicate your brand identity. Every design is developed around your audience, brand personality and communication goals.",
            icon: PenTool,
            features: [
                "Logo & Brand Identity Design",
                "Social Media Graphics",
                "Print Materials & Brochures",
            ],
        },
        {
            name: "SEO Optimization",
            description:
                "Improve your website's search visibility and build a stronger organic presence.",
            detailedDescription:
                "Our SEO approach covers keyword research, on-page optimization, technical improvements and content planning. We help make your website easier for search engines and potential customers to discover.",
            icon: TrendingUp,
            features: [
                "Keyword Research & Optimization",
                "On-Page SEO Implementation",
                "Technical SEO Audits",
            ],
        },
    ];

    // CLIENT SUCCESS STORIES
    const clientSuccessStories = [
        {
            client: "Anant Industries",
            industry: "Manufacturing & E-commerce",
            challenge:
                "Their outdated B2B portal was complex and difficult to manage. They needed a modern e-commerce solution that their team could use more easily.",
            solution:
                "We built a user-friendly e-commerce website with a custom CMS to simplify order management for their team and B2B clients.",
            results: [
                "40% increase in online sales within 3 months",
                "50% reduction in administrative time",
                "Improved client retention rate by 25%",
            ],
            icon: Code,
        },
        {
            client: "Salveza Pharmaceuticals Pvt Ltd",
            industry: "Healthcare & Pharma",
            challenge:
                "As an emerging company, they needed a brand identity that conveyed trust, professionalism and scientific expertise.",
            solution:
                "We designed a clean logo and a complete brand identity kit to help establish a consistent and professional visual presence.",
            results: [
                "Established a professional brand image",
                "Created a consistent brand identity",
                "Received positive feedback from partners and stakeholders",
            ],
            icon: Palette,
        },
        {
            client: "Holistic Jeevandhara Foundation",
            industry: "Non-Profit Organization",
            challenge:
                "The organization needed a stronger digital presence to communicate its mission and connect with potential donors and volunteers.",
            solution:
                "We developed an informative website with a clear donation journey and created social media graphics to communicate the foundation's mission.",
            results: [
                "200% increase in online donations",
                "150% growth in new volunteer sign-ups",
                "Expanded reach to a wider supporter base",
            ],
            icon: Users,
        },
        {
            client: "Shri Kuber Jewellers",
            industry: "Luxury Retail & Jewellery",
            challenge:
                "Their offline brand needed an equally elegant online presence to showcase collections to a wider digital audience.",
            solution:
                "We created a website featuring product galleries, intuitive navigation and a visual design aligned with the brand's luxury positioning.",
            results: [
                "120% increase in online appointment bookings",
                "Launched their first digital collection",
                "Improved online brand presentation",
            ],
            icon: Trophy,
        },
    ];

    // SERVICE APPROACH
    const approach = [
        {
            title: "Strategy First",
            description:
                "We understand your business, audience and goals before recommending a solution.",
            icon: Target,
        },
        {
            title: "Creative Thinking",
            description:
                "We combine design, content and technology to create meaningful digital experiences.",
            icon: Lightbulb,
        },
        {
            title: "Execution Focus",
            description:
                "We turn the agreed strategy into practical work with a clear execution plan.",
            icon: Zap,
        },
        {
            title: "Continuous Improvement",
            description:
                "We review the work and identify opportunities to improve your digital presence.",
            icon: TrendingUp,
        },
    ];

    // PROCESS
    const process = [
        {
            step: "01",
            title: "Discovery",
            description:
                "Understanding your business goals, audience and requirements.",
            icon: Search,
        },
        {
            step: "02",
            title: "Strategy",
            description:
                "Creating a practical plan based on your business objectives.",
            icon: Target,
        },
        {
            step: "03",
            title: "Execution",
            description:
                "Bringing your ideas to life through creative and technical work.",
            icon: Zap,
        },
        {
            step: "04",
            title: "Launch & Review",
            description:
                "Launching the work and reviewing opportunities for improvement.",
            icon: Rocket,
        },
    ];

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
                                    <span className="text-sm font-medium">
                                        What We Do
                                    </span>
                                </div>

                                <p className="text-[#c4a5ff] uppercase tracking-[0.25em] text-sm font-semibold mb-4">
                                    Our Services
                                </p>

                                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.12] tracking-tight">
                                    Everything Your
                                    <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#c4a5ff] via-white to-[#c4a5ff]">
                                        Brand Needs.
                                    </span>
                                </h1>

                                <p className="text-white/80 text-base sm:text-lg leading-relaxed mt-7 max-w-xl">
                                    From websites and SEO to digital advertising,
                                    video production and creative design, we bring
                                    the essential pieces of your digital growth
                                    together under one roof.
                                </p>

                                <div className="flex flex-wrap gap-3 mt-8">
                                    {[
                                        "Technology",
                                        "Digital Marketing",
                                        "Creative Solutions",
                                    ].map((item) => (
                                        <span
                                            key={item}
                                            className="px-4 py-2 rounded-full text-xs sm:text-sm border border-white/20 bg-white/10 text-white/90"
                                        >
                                            {item}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex flex-col sm:flex-row gap-4 mt-10">

                                    <button
                                        onClick={openCalendlyPopup}
                                        className="inline-flex items-center justify-center gap-3 px-7 py-4 rounded-xl bg-white text-[#29205f] font-semibold hover:bg-[#c4a5ff] transition-all duration-300 shadow-xl hover:-translate-y-1"
                                    >
                                        Get Free Consultation
                                        <ArrowRight size={18} />
                                    </button>

                                    <a
                                        href="#all-services"
                                        className="inline-flex items-center justify-center gap-3 px-7 py-4 rounded-xl border border-white/30 bg-white/10 text-white font-semibold hover:bg-white/20 transition-all duration-300"
                                    >
                                        Explore Services
                                        <ArrowRight size={18} />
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
                                        src="/services-img-lets-teamb.webp"
                                        alt="Let'sTeamB digital marketing and creative services"
                                        className="w-full h-[300px] sm:h-[420px] object-cover rounded-2xl"
                                    />

                                    <div className="absolute -bottom-5 -left-3 sm:-left-8 bg-white rounded-2xl shadow-xl p-4 sm:p-5">
                                        <div className="flex items-center gap-3">
                                            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#29205f] to-[#8054b8] flex items-center justify-center text-white">
                                                <Sparkles size={21} />
                                            </div>
                                            <div>
                                                <p className="text-[#101a4b] font-bold text-sm">
                                                    Ideas to Execution
                                                </p>
                                                <p className="text-gray-500 text-xs">
                                                    One creative partner
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="absolute -top-5 -right-3 sm:-right-6 bg-white rounded-xl shadow-xl px-4 py-3">
                                        <p className="text-xs text-gray-500">
                                            Our approach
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

                {/* ================= INTRO / SERVICE APPROACH ================= */}
                <section className="w-full bg-white px-5 sm:px-10 lg:px-20 py-16 lg:py-20">

                    <div className="max-w-7xl mx-auto">

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                            <div>
                                <span className="text-[#8054b8] uppercase tracking-[0.2em] font-bold text-sm">
                                    More Than Services
                                </span>

                                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#101a4b] mt-4 leading-tight">
                                    Digital Solutions
                                    <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#29205f] to-[#8054b8]">
                                        With a Purpose.
                                    </span>
                                </h2>

                                <p className="text-gray-600 leading-relaxed mt-6">
                                    Every business has different goals. That's
                                    why we focus on understanding your needs
                                    before suggesting the right combination of
                                    technology, marketing and creative services.
                                </p>

                                <p className="text-gray-600 leading-relaxed mt-4">
                                    Whether you are building a new brand,
                                    improving your website or planning your
                                    next marketing campaign, we work to turn
                                    your ideas into practical digital solutions.
                                </p>

                                <button
                                    onClick={() => openPopup(null)}
                                    className="inline-flex items-center gap-3 mt-8 px-6 py-3 rounded-xl bg-gradient-to-r from-[#29205f] to-[#8054b8] text-white font-semibold hover:shadow-lg transition-all"
                                >
                                    Discuss Your Requirements
                                    <ArrowRight size={18} />
                                </button>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                                {approach.map((item, index) => {
                                    const Icon = item.icon;

                                    return (
                                        <div
                                            key={item.title}
                                            className="p-6 rounded-2xl bg-gradient-to-br from-[#f8f7ff] to-[#f1ebff] border border-[#e9e3f5] hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                                        >
                                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#29205f] to-[#8054b8] flex items-center justify-center text-white mb-5">
                                                <Icon size={23} />
                                            </div>

                                            <h3 className="text-lg font-bold text-[#101a4b] mb-2">
                                                {item.title}
                                            </h3>

                                            <p className="text-gray-600 text-sm leading-relaxed">
                                                {item.description}
                                            </p>
                                        </div>
                                    );
                                })}

                            </div>

                        </div>
                    </div>
                </section>

                {/* ================= SERVICES SECTION ================= */}
                <section
                    id="all-services"
                    className="relative w-full bg-gradient-to-b from-[#f8f7ff] via-white to-[#f1ebff] px-5 sm:px-10 lg:px-20 py-20 lg:py-28"
                >

                    <div className="absolute top-20 right-0 w-72 h-72 bg-[#c4a5ff]/10 blur-3xl rounded-full pointer-events-none" />

                    <div className="relative max-w-7xl mx-auto">

                        <div className="text-center max-w-3xl mx-auto mb-16">

                            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#8054b8]/10 text-[#8054b8] text-sm font-semibold">
                                <Sparkles size={16} />
                                Our Expertise
                            </span>

                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#101a4b] mt-5 leading-tight">
                                Services That Help
                                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#29205f] to-[#8054b8]">
                                    Your Business Move Forward.
                                </span>
                            </h2>

                            <p className="text-gray-600 text-base sm:text-lg mt-5 leading-relaxed">
                                Explore our digital, creative and technology
                                services, designed to work individually or
                                together around your business needs.
                            </p>

                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">

                            {services.map((service, index) => {
                                const Icon = service.icon;

                                return (
                                    <article
                                        key={service.name}
                                        className="relative group bg-white rounded-2xl border border-[#e9e3f5] p-7 sm:p-8 flex flex-col shadow-md hover:shadow-2xl hover:shadow-[#29205f]/10 hover:-translate-y-2 transition-all duration-500 overflow-hidden"
                                    >

                                        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#c4a5ff]/20 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity" />

                                        <div className="relative flex items-start justify-between mb-7">

                                            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#29205f] to-[#8054b8] flex items-center justify-center text-white shadow-lg shadow-purple-900/20 group-hover:scale-110 transition-transform duration-300">
                                                <Icon size={29} />
                                            </div>

                                            <span className="text-4xl font-bold text-[#8054b8]/15">
                                                0{index + 1}
                                            </span>

                                        </div>

                                        <h3 className="text-xl sm:text-2xl font-bold text-[#101a4b] mb-3 group-hover:text-[#8054b8] transition-colors">
                                            {service.name}
                                        </h3>

                                        <p className="text-gray-600 text-sm leading-relaxed mb-6">
                                            {service.description}
                                        </p>

                                        <div className="space-y-3 mb-8 flex-grow">

                                            {service.features.slice(0, 4).map((feature) => (
                                                <div
                                                    key={feature}
                                                    className="flex items-start gap-3"
                                                >
                                                    <div className="w-5 h-5 rounded-full bg-[#8054b8]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                                                        <Check
                                                            className="text-[#8054b8]"
                                                            size={13}
                                                        />
                                                    </div>

                                                    <span className="text-gray-700 text-sm">
                                                        {feature}
                                                    </span>
                                                </div>
                                            ))}

                                        </div>

                                        <button
                                            onClick={() => openPopup(service.name)}
                                            className="mt-auto w-full flex items-center justify-between border-t border-gray-100 pt-5 text-[#8054b8] font-semibold text-sm group/button"
                                        >
                                            <span>Explore This Service</span>

                                            <span className="w-9 h-9 rounded-full bg-[#8054b8]/10 flex items-center justify-center group-hover/button:bg-[#8054b8] group-hover/button:text-white transition-all">
                                                <ArrowRight size={17} />
                                            </span>
                                        </button>

                                    </article>
                                );
                            })}

                        </div>
                    </div>
                </section>

                {/* ================= SUCCESS STORIES ================= */}
                <section className="w-full bg-white px-5 sm:px-10 lg:px-20 py-20 lg:py-28">

                    <div className="max-w-7xl mx-auto">

                        <div className="max-w-3xl mx-auto text-center mb-16">

                            <span className="text-[#8054b8] uppercase tracking-[0.2em] font-bold text-sm">
                                Selected Client Work
                            </span>

                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#101a4b] mt-4 leading-tight">
                                Understanding Challenges.
                                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#29205f] to-[#8054b8]">
                                    Creating Solutions.
                                </span>
                            </h2>

                            <p className="text-gray-600 text-base sm:text-lg mt-5">
                                Take a look at selected projects and the
                                challenges, solutions and outcomes shared
                                for these client engagements.
                            </p>

                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">

                            {clientSuccessStories.map((story) => {
                                const Icon = story.icon;

                                return (
                                    <article
                                        key={story.client}
                                        className="bg-gradient-to-br from-[#f8f7ff] to-white rounded-2xl p-7 sm:p-8 border border-[#e9e3f5] hover:shadow-xl hover:shadow-[#29205f]/10 transition-all duration-300"
                                    >

                                        <div className="flex items-start justify-between gap-4 mb-7">

                                            <div>
                                                <h3 className="text-xl font-bold text-[#101a4b]">
                                                    {story.client}
                                                </h3>

                                                <p className="text-[#8054b8] text-sm font-semibold mt-2">
                                                    {story.industry}
                                                </p>
                                            </div>

                                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#29205f] to-[#8054b8] flex items-center justify-center text-white flex-shrink-0">
                                                <Icon size={23} />
                                            </div>

                                        </div>

                                        <div className="space-y-5">

                                            <div>
                                                <h4 className="text-sm font-bold text-[#101a4b] mb-2">
                                                    The Challenge
                                                </h4>

                                                <p className="text-gray-600 text-sm leading-relaxed">
                                                    {story.challenge}
                                                </p>
                                            </div>

                                            <div>
                                                <h4 className="text-sm font-bold text-[#101a4b] mb-2">
                                                    Our Solution
                                                </h4>

                                                <p className="text-gray-600 text-sm leading-relaxed">
                                                    {story.solution}
                                                </p>
                                            </div>

                                            <div className="pt-5 border-t border-[#e9e3f5]">

                                                <h4 className="text-sm font-bold text-[#101a4b] mb-3">
                                                    Project Outcomes
                                                </h4>

                                                <div className="space-y-3">
                                                    {story.results.map((result) => (
                                                        <div
                                                            key={result}
                                                            className="flex items-start gap-3"
                                                        >
                                                            <Check
                                                                size={17}
                                                                className="text-[#8054b8] flex-shrink-0 mt-0.5"
                                                            />

                                                            <span className="text-gray-700 text-sm leading-relaxed">
                                                                {result}
                                                            </span>
                                                        </div>
                                                    ))}
                                                </div>

                                            </div>

                                        </div>
                                    </article>
                                );
                            })}

                        </div>

                    </div>
                </section>

                {/* ================= PROCESS SECTION ================= */}
                <section className="w-full bg-gradient-to-br from-[#101a4b] via-[#29205f] to-[#8054b8] px-5 sm:px-10 lg:px-20 py-20 lg:py-28 relative overflow-hidden">

                    <div className="absolute -top-20 -right-20 w-80 h-80 bg-[#c4a5ff]/20 rounded-full blur-3xl pointer-events-none" />
                    <div className="absolute bottom-0 -left-20 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl pointer-events-none" />

                    <div className="relative max-w-7xl mx-auto">

                        <div className="max-w-3xl mx-auto text-center mb-16">

                            <span className="text-[#c4a5ff] uppercase tracking-[0.2em] font-bold text-sm">
                                How We Work
                            </span>

                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-4">
                                From First Conversation
                                <span className="block text-[#c4a5ff]">
                                    To Final Delivery.
                                </span>
                            </h2>

                            <p className="text-white/70 text-base sm:text-lg mt-5">
                                A clear and collaborative process to take
                                your project from an initial idea to execution.
                            </p>

                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">

                            {process.map((item, index) => {
                                const Icon = item.icon;

                                return (
                                    <div
                                        key={item.step}
                                        className="relative rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md p-7 text-center hover:bg-white/15 hover:-translate-y-2 transition-all duration-300"
                                    >

                                        <div className="absolute top-5 right-5 text-white/20 font-bold text-2xl">
                                            {item.step}
                                        </div>

                                        <div className="w-16 h-16 mx-auto rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center text-[#c4a5ff] mb-6">
                                            <Icon size={28} />
                                        </div>

                                        <h3 className="text-xl font-bold text-white mb-3">
                                            {item.title}
                                        </h3>

                                        <p className="text-white/70 text-sm leading-relaxed">
                                            {item.description}
                                        </p>

                                    </div>
                                );
                            })}

                        </div>
                    </div>
                </section>

                {/* ================= FINAL CTA ================= */}
                <section className="relative w-full overflow-hidden bg-gradient-to-br from-[#f8f7ff] via-white to-[#eee7ff] px-5 sm:px-10 lg:px-20 py-20 lg:py-28">

                    <div className="absolute -top-20 -right-20 w-80 h-80 bg-[#c4a5ff]/20 blur-3xl rounded-full pointer-events-none" />
                    <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-[#8054b8]/10 blur-3xl rounded-full pointer-events-none" />

                    <div className="relative max-w-4xl mx-auto text-center">

                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#8054b8]/10 text-[#8054b8] text-sm font-semibold mb-6">
                            <Sparkles size={16} />
                            Let's Build Something Meaningful
                        </div>

                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#101a4b] leading-tight">
                            Have a Project
                            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#29205f] to-[#8054b8]">
                                in Mind?
                            </span>
                        </h2>

                        <p className="text-gray-600 text-base sm:text-lg leading-relaxed mt-6 mb-9 max-w-2xl mx-auto">
                            Tell us what you are planning. Whether it's a
                            website, marketing campaign, creative project
                            or video advertisement, let's discuss how we
                            can bring your idea to life.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center">

                            <button
                                onClick={() => openPopup(null)}
                                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-[#29205f] to-[#8054b8] text-white font-semibold shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                            >
                                <MousePointer size={18} />
                                Start Your Project
                                <ArrowRight size={18} />
                            </button>

                            <button
                                onClick={openCalendlyPopup}
                                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl border-2 border-[#29205f]/20 text-[#29205f] font-semibold hover:bg-[#29205f] hover:text-white transition-all duration-300"
                            >
                                <Users size={18} />
                                Schedule Consultation
                            </button>

                        </div>

                        <p className="text-sm text-gray-500 mt-7">
                            Based in Pune, Maharashtra · Serving businesses
                            across India
                        </p>

                    </div>
                </section>

            </main>

            <Footer />
        </>
    );
};

export default ServicesPage;
