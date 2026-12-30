import React, { useState } from "react";
import {
    CheckCircle,
    X,
    ArrowRight,
    Sparkles,
    Target,
    Rocket,
    Play,
    ChevronDown,
    MapPin,
    Star,
    Code,
    Megaphone,
    Video,
    Palette,
    Search,
} from "lucide-react";

import { Button } from "@/components/ui/button.jsx";
import { Card, CardContent } from "@/components/ui/card.jsx";
import { logos } from "../data/logoTestimonial.json";
import { useCalendly } from "@/context/CalendlyContext.jsx";

export default function LandingPage() {
    const { openCalendlyPopup } = useCalendly();
    const [openFaq, setOpenFaq] = useState(null);

    const reviews = [
        {
            id: 1,
            headline: "Growing Visibility Through Targeted Meta Ads",
            problem:
                "The foundation wanted to attract more participants for its wellness programs but needed stronger digital visibility.",
            solution:
                "We worked on targeted Facebook and Instagram advertising campaigns, supported by engaging creatives and audience-focused campaign strategies.",
            outcome:
                "The client reported improved campaign response and increased registrations compared with its earlier efforts.",
            customerReview:
                "The creativity and attention to detail were outstanding. The response exceeded all expectations!",
            author: "Holistic Jeevandhara Foundation",
            imageSrc: "/holistic-jeevan-dhara-foundation-ad-result.webp",
            rating: 5,
        },
        {
            id: 2,
            headline: "Taking an Industrial Business Online",
            problem:
                "Anant Industries wanted to expand beyond its traditional offline business model and create an online platform for its products.",
            solution:
                "We developed an eCommerce platform with a product catalogue, an easy-to-manage admin panel and online payment integration.",
            outcome:
                "The platform gave the business a digital storefront to showcase products and receive enquiries and orders.",
            customerReview:
                "They built a professional eCommerce site that our team can actually manage. The difference is night and day.",
            author: "Anant Industries",
            imageSrc:
                "https://i.postimg.cc/yYDJrDSn/Screenshot-2025-08-19-125906.webp",
            rating: 5,
        },
        {
            id: 3,
            headline: "A Logo That Reflects the Brand's Vision",
            problem:
                "Salveza Pharmaceuticals wanted a modern and professional brand identity that could communicate trust and credibility.",
            solution:
                "We designed a clean visual identity with a professional colour palette and branding elements suited to the business.",
            outcome:
                "The final design provided the brand with a consistent visual identity for its business communication.",
            customerReview:
                "They delivered a clean, professional logo that perfectly communicates the trust and expertise our brand stands for.",
            author: "Salveza Pharmaceuticals Pvt Ltd",
            imageSrc: "/salveza-logo-work.webp",
            rating: 5,
        },
    ];

    const services = [
        {
            icon: Code,
            title: "Website Development",
            description:
                "Modern, responsive websites designed to build trust and support your business goals.",
        },
        {
            icon: Megaphone,
            title: "Google & Meta Ads",
            description:
                "Campaign planning, audience targeting and ad optimisation for meaningful results.",
        },
        {
            icon: Video,
            title: "Video & Reels Editing",
            description:
                "Engaging short-form and long-form videos that communicate your brand message.",
        },
        {
            icon: Palette,
            title: "Graphic Designing",
            description:
                "Creative visual assets that help your brand build a consistent identity.",
        },
        {
            icon: Search,
            title: "SEO Optimization",
            description:
                "Search-friendly website improvements to strengthen your organic visibility.",
        },
        {
            icon: Play,
            title: "UGC & Video Ads",
            description:
                "Creator-style product videos, demonstrations and promotional ad creatives.",
        },
    ];

    const processSteps = [
        {
            step: "01",
            title: "Book Free Consultation",
            description:
                "Tell us about your business, your challenges and what you want to achieve.",
            icon: Target,
        },
        {
            step: "02",
            title: "Plan & Strategize",
            description:
                "We understand your requirements and create a practical digital growth plan.",
            icon: Sparkles,
        },
        {
            step: "03",
            title: "We Execute & Manage",
            description:
                "We work on your project, monitor progress and make improvements along the way.",
            icon: Rocket,
        },
    ];

    const beforeItems = [
        "Outdated websites that don't reflect your brand",
        "Limited visibility on search engines",
        "Inconsistent branding and visual communication",
        "Advertising campaigns without a clear strategy",
        "Social media content that struggles to engage",
    ];

    const afterItems = [
        "Modern websites designed around your business goals",
        "A structured approach to improving online visibility",
        "Consistent and professional brand communication",
        "Better planned and monitored advertising campaigns",
        "Engaging content for your digital platforms",
    ];

    const faqs = [
        {
            q: "How much does a website cost?",
            a: "Pricing depends on the type of website, its features and complexity. We discuss your requirements first and provide a quotation before starting.",
        },
        {
            q: "How long does it take to build a website?",
            a: "A standard business website may take around 2–4 weeks, depending on its size, features, content availability and revision requirements.",
        },
        {
            q: "Do you provide domain and hosting services?",
            a: "Yes. We can help you choose a suitable domain, set up hosting and configure the essential requirements for your website.",
        },
        {
            q: "Will my website work on mobile devices?",
            a: "Yes. We focus on responsive development so your website works across mobile phones, tablets and desktop screens.",
        },
        {
            q: "Can you help generate leads through advertising?",
            a: "Yes. We provide Google Ads and Meta Ads services, including campaign planning, audience targeting, creative development and optimisation.",
        },
        {
            q: "Do you provide SEO services?",
            a: "Yes. We offer SEO services that include keyword research, on-page optimisation, technical improvements and content recommendations.",
        },
        {
            q: "I already have a website. Can you redesign it?",
            a: "Absolutely. We can review your existing website and help improve its design, user experience, responsiveness and overall performance.",
        },
        {
            q: "Do you provide support after project completion?",
            a: "Yes. Support and maintenance options can be discussed according to your project requirements.",
        },
        {
            q: "Can I manage my website content myself?",
            a: "Yes. Depending on the project, we can provide an admin panel or CMS that allows you to update website content without writing code.",
        },
        {
            q: "Do you work with businesses outside Pune?",
            a: "Yes. We are growing in Pune, Maharashtra and work remotely with startups, small businesses and organisations across India.",
        },
    ];

    const scrollToSection = (id) => {
        document.getElementById(id)?.scrollIntoView({
            behavior: "smooth",
        });
    };

    const handleConsultation = () => {
        openCalendlyPopup();
    };

    return (
        <div className="min-h-screen overflow-x-hidden bg-[#f8f7ff] font-poppins text-[#172044]">

            {/* OFFER STRIP */}
            <div className="relative z-20 bg-gradient-to-r from-[#101a4b] via-[#60409b] to-[#8054b8] px-4 py-3 text-center text-sm font-medium text-white">
                <p className="flex flex-wrap items-center justify-center gap-2">
                    <Sparkles className="h-4 w-4 text-[#e0ccff]" />
                    Looking to grow your business digitally?
                    <button
                        onClick={handleConsultation}
                        className="font-bold underline decoration-white/70 underline-offset-4 hover:text-[#e0ccff]"
                    >
                        Let's talk about your project.
                    </button>
                </p>
            </div>

            {/* HERO */}
            <section className="relative overflow-hidden bg-gradient-to-br from-[#101a4b] via-[#29205f] to-[#8054b8] px-4 pb-20 pt-16 text-white sm:px-8 sm:pt-24 lg:pb-28">
                <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-[#8054b8]/40 blur-[100px]" />
                <div className="pointer-events-none absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-[#c4a5ff]/20 blur-[110px]" />

                <div className="relative z-10 mx-auto max-w-7xl">
                    <div className="mx-auto max-w-5xl text-center">
                        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm font-medium text-purple-100 shadow-lg backdrop-blur-md">
                            <Sparkles className="h-4 w-4 text-[#c4a5ff]" />
                            Your Digital Growth Partner
                        </div>

                        <h1 className="mb-7 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-7xl">
                            Build Your Digital Presence.
                            <span className="mt-2 block bg-gradient-to-r from-[#c4a5ff] via-white to-[#d9c7ff] bg-clip-text text-transparent">
                                Grow Your Business.
                            </span>
                        </h1>

                        <p className="mx-auto mb-9 max-w-3xl text-base leading-8 text-purple-100 sm:text-lg lg:text-xl">
                            From website development and SEO to paid advertising,
                            creative design and video content — get the digital
                            solutions your business needs, all in one place.
                        </p>

                        <div className="mb-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                            <Button
                                size="lg"
                                onClick={handleConsultation}
                                className="group rounded-full bg-white px-8 py-6 text-base font-bold text-[#29205f] shadow-xl transition-all hover:-translate-y-1 hover:bg-[#e9ddff]"
                            >
                                Book Free Consultation
                                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                            </Button>

                            <button
                                onClick={() => scrollToSection("landing-services")}
                                className="flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-8 py-4 font-semibold text-white backdrop-blur-md transition hover:bg-white/20"
                            >
                                Explore Our Services
                                <ChevronDown className="h-5 w-5" />
                            </button>
                        </div>

                        <div className="mx-auto flex max-w-2xl flex-wrap items-center justify-center gap-3 text-sm text-purple-100">
                            <span className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2">
                                <MapPin className="h-4 w-4 text-[#c4a5ff]" />
                                Growing in Pune
                            </span>
                            <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2">
                                Serving Businesses Across India
                            </span>
                        </div>
                    </div>

                    {/* YOUTUBE VIDEO */}
                    <div className="mx-auto mt-16 max-w-5xl">
                        <div className="rounded-3xl border border-white/20 bg-white/10 p-2 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-3">
                            <div className="rounded-t-2xl bg-gradient-to-r from-[#29205f] to-[#8054b8] px-5 py-4 text-center font-semibold text-white sm:text-lg">
                                <Play className="mr-2 inline h-5 w-5" />
                                Get to Know How We Work
                            </div>

                            <div className="aspect-video overflow-hidden rounded-b-2xl bg-[#101a4b]">
                                <iframe
                                    src="https://www.youtube.com/embed/vB2LCDN4Hag?autoplay=0&controls=1&modestbranding=1&rel=0"
                                    title="Let'sTeamB - Digital Growth and Services"
                                    className="h-full w-full"
                                    loading="lazy"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                    referrerPolicy="strict-origin-when-cross-origin"
                                    allowFullScreen
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* SERVICES */}
            <section id="landing-services" className="relative px-4 py-20 sm:px-8 lg:py-24">
                <div className="pointer-events-none absolute right-0 top-20 h-72 w-72 rounded-full bg-purple-200/40 blur-[100px]" />

                <div className="relative mx-auto max-w-7xl">
                    <div className="mx-auto mb-14 max-w-3xl text-center">
                        <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-purple-100 px-4 py-2 text-sm font-bold text-[#60409b]">
                            <Sparkles className="h-4 w-4" />
                            WHAT WE DO
                        </span>

                        <h2 className="text-3xl font-extrabold leading-tight text-[#101a4b] sm:text-5xl">
                            Everything Your Business Needs
                            <span className="block bg-gradient-to-r from-[#60409b] to-[#8054b8] bg-clip-text text-transparent">
                                To Grow Digitally
                            </span>
                        </h2>

                        <p className="mt-5 text-base leading-8 text-gray-600 sm:text-lg">
                            A combination of technology, creativity and digital
                            marketing to help your brand build a stronger online presence.
                        </p>
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {services.map((service, index) => {
                            const Icon = service.icon;

                            return (
                                <div
                                    key={service.title}
                                    className="group rounded-3xl border border-purple-100 bg-white p-7 shadow-lg shadow-purple-900/5 transition-all duration-300 hover:-translate-y-2 hover:border-purple-300 hover:shadow-2xl"
                                >
                                    <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#29205f] to-[#8054b8] text-white shadow-lg transition-transform duration-300 group-hover:scale-110">
                                        <Icon className="h-7 w-7" />
                                    </div>

                                    <span className="text-sm font-bold tracking-widest text-purple-400">
                                        0{index + 1}
                                    </span>

                                    <h3 className="mt-2 text-xl font-bold text-[#101a4b]">
                                        {service.title}
                                    </h3>

                                    <p className="mt-3 leading-7 text-gray-600">
                                        {service.description}
                                    </p>

                                    <button
                                        onClick={handleConsultation}
                                        className="mt-6 inline-flex items-center gap-2 font-bold text-[#60409b] transition hover:gap-3"
                                    >
                                        Discuss Your Project
                                        <ArrowRight className="h-4 w-4" />
                                    </button>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* BEFORE VS AFTER */}
            <section className="relative overflow-hidden bg-white px-4 py-20 sm:px-8 lg:py-24">
                <div className="mx-auto max-w-7xl">
                    <div className="mx-auto mb-14 max-w-3xl text-center">
                        <span className="mb-4 inline-flex rounded-full bg-purple-100 px-4 py-2 text-sm font-bold text-[#60409b]">
                            WHY LET'STEAM B?
                        </span>

                        <h2 className="text-3xl font-extrabold text-[#101a4b] sm:text-5xl">
                            Your Business Deserves
                            <span className="block text-[#8054b8]">
                                More Than Just Marketing
                            </span>
                        </h2>

                        <p className="mt-5 text-gray-600 sm:text-lg">
                            We combine strategy, technology and creativity to
                            help businesses approach digital growth with clarity.
                        </p>
                    </div>

                    <div className="grid gap-7 lg:grid-cols-2">
                        <div className="rounded-3xl border border-red-100 bg-gradient-to-br from-red-50 to-white p-6 shadow-lg sm:p-9">
                            <div className="mb-7 flex items-center gap-3">
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-100 text-red-600">
                                    <X className="h-6 w-6" />
                                </div>
                                <div>
                                    <span className="text-sm font-bold uppercase tracking-wider text-red-500">
                                        The Challenges
                                    </span>
                                    <h3 className="text-2xl font-extrabold text-gray-900">
                                        Before
                                    </h3>
                                </div>
                            </div>

                            <div className="space-y-4">
                                {beforeItems.map((item, index) => (
                                    <div
                                        key={index}
                                        className="flex items-start gap-3 rounded-xl border border-red-50 bg-white p-4 shadow-sm"
                                    >
                                        <X className="mt-0.5 h-5 w-5 shrink-0 text-red-500" />
                                        <span className="text-gray-700">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="rounded-3xl border border-purple-100 bg-gradient-to-br from-purple-50 to-white p-6 shadow-lg sm:p-9">
                            <div className="mb-7 flex items-center gap-3">
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 text-[#60409b]">
                                    <CheckCircle className="h-6 w-6" />
                                </div>
                                <div>
                                    <span className="text-sm font-bold uppercase tracking-wider text-[#8054b8]">
                                        A Better Approach
                                    </span>
                                    <h3 className="text-2xl font-extrabold text-gray-900">
                                        After
                                    </h3>
                                </div>
                            </div>

                            <div className="space-y-4">
                                {afterItems.map((item, index) => (
                                    <div
                                        key={index}
                                        className="flex items-start gap-3 rounded-xl border border-purple-50 bg-white p-4 shadow-sm"
                                    >
                                        <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#8054b8]" />
                                        <span className="text-gray-700">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CLIENT LOGOS */}
            <section className="relative overflow-hidden bg-gradient-to-br from-[#101a4b] via-[#29205f] to-[#8054b8] px-4 py-20 text-white sm:px-8">
                <div className="pointer-events-none absolute -left-20 top-0 h-72 w-72 rounded-full bg-[#c4a5ff]/20 blur-[100px]" />

                <div className="relative mx-auto max-w-7xl text-center">
                    <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-purple-100">
                        OUR COLLABORATIONS
                    </span>

                    <h2 className="mt-5 text-3xl font-extrabold sm:text-5xl">
                        Good Businesses.
                        <span className="block text-[#c4a5ff]">
                            Great Collaborations.
                        </span>
                    </h2>

                    <p className="mx-auto mt-5 max-w-2xl leading-8 text-purple-100 sm:text-lg">
                        We are grateful to work with businesses and organisations
                        that trust us with their digital projects.
                    </p>

                    <div className="mt-14 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
                        {logos.map((client) => (
                            <div
                                key={client.name}
                                className="flex h-28 items-center justify-center rounded-2xl border border-white/60 bg-white p-5 shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
                            >
                                <img
                                    src={client.url}
                                    alt={`${client.name} logo`}
                                    loading="lazy"
                                    className="max-h-16 max-w-full object-contain"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 3-STEP PROCESS */}
            <section className="relative px-4 py-20 sm:px-8 lg:py-24">
                <div className="mx-auto max-w-7xl">
                    <div className="mx-auto max-w-3xl text-center">
                        <span className="inline-flex rounded-full bg-purple-100 px-4 py-2 text-sm font-bold text-[#60409b]">
                            HOW WE WORK
                        </span>

                        <h2 className="mt-5 text-3xl font-extrabold text-[#101a4b] sm:text-5xl">
                            Our Simple 3-Step System
                        </h2>

                        <p className="mt-5 text-gray-600 sm:text-lg">
                            A straightforward process that keeps your project
                            organised, focused and moving forward.
                        </p>
                    </div>

                    <div className="mt-14 grid gap-7 md:grid-cols-3">
                        {processSteps.map((item) => {
                            const Icon = item.icon;

                            return (
                                <Card
                                    key={item.step}
                                    className="group relative overflow-hidden rounded-3xl border border-purple-100 bg-white shadow-xl shadow-purple-900/5 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
                                >
                                    <CardContent className="p-8 text-center">
                                        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#29205f] to-[#8054b8] text-white shadow-lg transition-transform group-hover:scale-110">
                                            <Icon className="h-8 w-8" />
                                        </div>

                                        <span className="text-sm font-extrabold tracking-[0.2em] text-[#8054b8]">
                                            STEP {item.step}
                                        </span>

                                        <h3 className="mt-3 text-xl font-extrabold text-[#101a4b]">
                                            {item.title}
                                        </h3>

                                        <p className="mt-4 leading-7 text-gray-600">
                                            {item.description}
                                        </p>
                                    </CardContent>
                                </Card>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* CLIENT REVIEWS */}
            <section className="bg-gradient-to-b from-white to-[#f1ebff] px-4 py-20 sm:px-8 lg:py-24">
                <div className="mx-auto max-w-7xl">
                    <div className="mx-auto mb-14 max-w-3xl text-center">
                        <span className="inline-flex rounded-full bg-purple-100 px-4 py-2 text-sm font-bold text-[#60409b]">
                            OUR WORK
                        </span>

                        <h2 className="mt-5 text-3xl font-extrabold text-[#101a4b] sm:text-5xl">
                            Real Projects.
                            <span className="block text-[#8054b8]">
                                Meaningful Experiences.
                            </span>
                        </h2>

                        <p className="mt-5 text-gray-600 sm:text-lg">
                            Explore how we approach different business challenges
                            through technology, design and digital marketing.
                        </p>
                    </div>

                    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {reviews.map((review) => (
                            <article
                                key={review.id}
                                className="group flex flex-col overflow-hidden rounded-3xl border border-purple-100 bg-white shadow-lg shadow-purple-900/5 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
                            >
                                <div className="relative h-56 overflow-hidden bg-purple-50">
                                    <img
                                        src={review.imageSrc}
                                        alt={`Project showcase for ${review.author}`}
                                        loading="lazy"
                                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#101a4b]/50 to-transparent" />
                                </div>

                                <div className="flex flex-1 flex-col p-6">
                                    <div className="mb-4 flex items-center gap-1">
                                        {[...Array(review.rating)].map((_, index) => (
                                            <Star
                                                key={index}
                                                className="h-4 w-4 fill-yellow-400 text-yellow-400"
                                            />
                                        ))}
                                    </div>

                                    <h3 className="text-xl font-extrabold leading-snug text-[#101a4b]">
                                        {review.headline}
                                    </h3>

                                    <div className="my-5 h-1 w-16 rounded-full bg-gradient-to-r from-[#60409b] to-[#c4a5ff]" />

                                    <div className="space-y-4 text-sm leading-7 text-gray-600">
                                        <p>
                                            <strong className="text-[#101a4b]">Challenge:</strong>{" "}
                                            {review.problem}
                                        </p>
                                        <p>
                                            <strong className="text-[#101a4b]">Solution:</strong>{" "}
                                            {review.solution}
                                        </p>
                                        <p>
                                            <strong className="text-[#101a4b]">Outcome:</strong>{" "}
                                            {review.outcome}
                                        </p>
                                    </div>

                                    <blockquote className="mt-6 rounded-xl border-l-4 border-[#8054b8] bg-purple-50 p-4 text-sm italic leading-7 text-gray-700">
                                        "{review.customerReview}"
                                    </blockquote>

                                    <div className="mt-auto border-t border-purple-100 pt-5">
                                        <p className="font-bold text-[#101a4b]">
                                            {review.author}
                                        </p>
                                        <p className="mt-1 text-xs font-medium text-[#8054b8]">
                                            Client Feedback
                                        </p>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>

                    <div className="mt-14 text-center">
                        <p className="mb-7 text-gray-600">
                            Have a project in mind? Let's discuss what we can build together.
                        </p>

                        <Button
                            size="lg"
                            onClick={handleConsultation}
                            className="rounded-full bg-gradient-to-r from-[#29205f] to-[#8054b8] px-8 py-6 font-bold text-white shadow-lg hover:opacity-90"
                        >
                            Discuss Your Project
                            <ArrowRight className="ml-2 h-5 w-5" />
                        </Button>
                    </div>
                </div>
            </section>

            {/* FOUNDER - ONLY RANJAN */}
            <section className="relative overflow-hidden bg-white px-4 py-20 sm:px-8 lg:py-24">
                <div className="pointer-events-none absolute -right-20 top-20 h-72 w-72 rounded-full bg-purple-200/50 blur-[100px]" />

                <div className="relative mx-auto max-w-7xl">
                    <div className="mx-auto mb-14 max-w-3xl text-center">
                        <span className="inline-flex rounded-full bg-purple-100 px-4 py-2 text-sm font-bold text-[#60409b]">
                            THE PERSON BEHIND THE BRAND
                        </span>

                        <h2 className="mt-5 text-3xl font-extrabold text-[#101a4b] sm:text-5xl">
                            Meet the Founder
                        </h2>

                        <p className="mt-5 text-gray-600 sm:text-lg">
                            Building meaningful digital experiences through
                            creativity, technology and a growth-focused mindset.
                        </p>
                    </div>

                    <div className="mx-auto grid max-w-5xl overflow-hidden rounded-3xl border border-purple-100 bg-gradient-to-br from-white to-purple-50 shadow-2xl md:grid-cols-2">
                        <div className="relative flex min-h-[350px] items-center justify-center overflow-hidden bg-gradient-to-br from-[#101a4b] via-[#29205f] to-[#8054b8] p-10">
                            <div className="absolute h-72 w-72 rounded-full border border-white/20" />
                            <div className="absolute h-56 w-56 rounded-full border border-white/20" />

                            <img
                                src="/ranjan-photo.webp"
                                alt="Ranjan Kumar - Founder of Let'sTeamB"
                                loading="lazy"
                                className="relative z-10 h-64 w-64 rounded-full border-4 border-white/70 object-cover shadow-2xl"
                            />
                        </div>

                        <div className="flex flex-col justify-center p-8 sm:p-12">
                            <span className="text-sm font-bold uppercase tracking-widest text-[#8054b8]">
                                Founder
                            </span>

                            <h3 className="mt-3 text-3xl font-extrabold text-[#101a4b] sm:text-4xl">
                                Ranjan Kumar
                            </h3>

                            <div className="my-5 h-1 w-16 rounded-full bg-gradient-to-r from-[#60409b] to-[#c4a5ff]" />

                            <p className="leading-8 text-gray-600">
                                Ranjan is passionate about digital marketing,
                                technology and building practical digital solutions
                                for businesses. His focus is on combining creative
                                ideas with technology to help brands establish
                                their online presence and connect with their audience.
                            </p>

                            <div className="mt-7 flex flex-wrap gap-3">
                                {["Digital Marketing", "Technology", "Brand Growth"].map(
                                    (item) => (
                                        <span
                                            key={item}
                                            className="rounded-full border border-purple-200 bg-white px-4 py-2 text-sm font-semibold text-[#60409b]"
                                        >
                                            {item}
                                        </span>
                                    )
                                )}
                            </div>

                            <button
                                onClick={handleConsultation}
                                className="mt-9 inline-flex items-center gap-2 font-bold text-[#60409b] transition hover:gap-4"
                            >
                                Connect With Us
                                <ArrowRight className="h-5 w-5" />
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="relative bg-gradient-to-br from-[#f8f7ff] via-white to-[#f1ebff] px-4 py-20 sm:px-8 lg:py-24">
                <div className="mx-auto max-w-4xl">
                    <div className="mx-auto mb-14 max-w-3xl text-center">
                        <span className="inline-flex rounded-full bg-purple-100 px-4 py-2 text-sm font-bold text-[#60409b]">
                            FAQS
                        </span>

                        <h2 className="mt-5 text-3xl font-extrabold text-[#101a4b] sm:text-5xl">
                            Frequently Asked Questions
                        </h2>

                        <p className="mt-5 text-gray-600 sm:text-lg">
                            Here are answers to some common questions about
                            our services and how we work.
                        </p>
                    </div>

                    <div className="space-y-4">
                        {faqs.map((faq, index) => {
                            const isOpen = openFaq === index;

                            return (
                                <div
                                    key={index}
                                    className={`overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${
                                        isOpen
                                            ? "border-purple-300 shadow-lg shadow-purple-900/5"
                                            : "border-purple-100 shadow-sm hover:border-purple-200"
                                    }`}
                                >
                                    <button
                                        type="button"
                                        onClick={() => setOpenFaq(isOpen ? null : index)}
                                        aria-expanded={isOpen}
                                        className="flex w-full items-center justify-between gap-5 p-5 text-left sm:p-6"
                                    >
                                        <span className="font-bold text-[#101a4b] sm:text-lg">
                                            {faq.q}
                                        </span>

                                        <ChevronDown
                                            className={`h-5 w-5 shrink-0 text-[#8054b8] transition-transform duration-300 ${
                                                isOpen ? "rotate-180" : ""
                                            }`}
                                        />
                                    </button>

                                    {isOpen && (
                                        <div className="border-t border-purple-100 px-5 pb-6 pt-4 text-sm leading-8 text-gray-600 sm:px-6 sm:text-base">
                                            {faq.a}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* FINAL CTA */}
            <section className="relative overflow-hidden bg-gradient-to-br from-[#101a4b] via-[#29205f] to-[#8054b8] px-4 py-20 text-center text-white sm:px-8 lg:py-24">
                <div className="pointer-events-none absolute -left-20 top-0 h-72 w-72 rounded-full bg-[#c4a5ff]/20 blur-[100px]" />
                <div className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-purple-300/20 blur-[100px]" />

                <div className="relative mx-auto max-w-4xl">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-purple-100">
                        <Rocket className="h-4 w-4" />
                        LET'S BUILD SOMETHING GREAT
                    </span>

                    <h2 className="mt-7 text-3xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
                        Ready to Take Your Business
                        <span className="block text-[#c4a5ff]">
                            To the Next Level?
                        </span>
                    </h2>

                    <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-purple-100 sm:text-lg">
                        Let's discuss your goals and find the right digital
                        solutions to move your business forward.
                    </p>

                    <div className="mt-9">
                        <Button
                            size="lg"
                            onClick={handleConsultation}
                            className="rounded-full bg-white px-9 py-6 font-bold text-[#29205f] shadow-xl hover:bg-[#e9ddff]"
                        >
                            Book Free Consultation
                            <ArrowRight className="ml-2 h-5 w-5" />
                        </Button>
                    </div>

                    <p className="mt-7 flex flex-wrap items-center justify-center gap-2 text-sm text-purple-100">
                        <MapPin className="h-4 w-4" />
                        Pune, Maharashtra · Working Across India
                    </p>
                </div>
            </section>

            {/* FOOTER */}
            <footer className="bg-[#101a4b] px-4 pb-24 pt-14 text-white sm:px-8 sm:pb-12">
                <div className="mx-auto max-w-7xl">
                    <div className="grid gap-12 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-4">

                        {/* BRAND */}
                        <div>
                            <div className="inline-flex rounded-xl bg-white p-3">
                                <img
                                    src="/logo-lets-teamb.webp"
                                    alt="Let'sTeamB"
                                    className="h-12 w-auto object-contain"
                                />
                            </div>

                            <p className="mt-6 max-w-sm text-sm leading-7 text-purple-100">
                                Your digital growth partner for website
                                development, digital marketing, creative
                                content and technology solutions.
                            </p>

                            <div className="mt-6 flex flex-wrap gap-3">
                                <a
                                    href="https://www.facebook.com/letsteamb"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="rounded-full border border-white/20 bg-white/10 px-3 py-2 text-xs font-semibold transition hover:bg-white/20"
                                >
                                    Facebook
                                </a>

                                <a
                                    href="https://www.x.com/letsteamb"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="rounded-full border border-white/20 bg-white/10 px-3 py-2 text-xs font-semibold transition hover:bg-white/20"
                                >
                                    X
                                </a>

                                <a
                                    href="https://www.linkedin.com/company/letsteamb"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="rounded-full border border-white/20 bg-white/10 px-3 py-2 text-xs font-semibold transition hover:bg-white/20"
                                >
                                    LinkedIn
                                </a>

                                <a
                                    href="https://www.instagram.com/letsteamb"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="rounded-full border border-white/20 bg-white/10 px-3 py-2 text-xs font-semibold transition hover:bg-white/20"
                                >
                                    Instagram
                                </a>
                            </div>
                        </div>

                        {/* SERVICES */}
                        <div>
                            <h3 className="mb-6 text-lg font-bold">
                                Our Services
                            </h3>

                            <ul className="space-y-4 text-sm text-purple-100">
                                {services.map((service) => (
                                    <li key={service.title}>
                                        <button
                                            onClick={() => scrollToSection("landing-services")}
                                            className="transition hover:text-[#c4a5ff]"
                                        >
                                            {service.title}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* QUICK LINKS */}
                        <div>
                            <h3 className="mb-6 text-lg font-bold">
                                Quick Links
                            </h3>

                            <ul className="space-y-4 text-sm text-purple-100">
                                <li>
                                    <a href="/" className="hover:text-[#c4a5ff]">
                                        Home
                                    </a>
                                </li>
                                <li>
                                    <a href="/about" className="hover:text-[#c4a5ff]">
                                        About Us
                                    </a>
                                </li>
                                <li>
                                    <a href="/services" className="hover:text-[#c4a5ff]">
                                        Services
                                    </a>
                                </li>
                                <li>
                                    <a href="/portfolio" className="hover:text-[#c4a5ff]">
                                        Portfolio
                                    </a>
                                </li>
                                <li>
                                    <a href="/contact" className="hover:text-[#c4a5ff]">
                                        Contact Us
                                    </a>
                                </li>
                            </ul>
                        </div>

                        {/* CONTACT */}
                        <div>
                            <h3 className="mb-6 text-lg font-bold">
                                Get in Touch
                            </h3>

                            <div className="space-y-5 text-sm text-purple-100">
                                <a
                                    href="mailto:hello@letsteamb.com"
                                    className="block break-all transition hover:text-[#c4a5ff]"
                                >
                                    hello@letsteamb.com
                                </a>

                                <a
                                    href="tel:+918084887770"
                                    className="block transition hover:text-[#c4a5ff]"
                                >
                                    +91 80848 87770
                                </a>

                                <p className="flex items-start gap-2 leading-7">
                                    <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#c4a5ff]" />
                                    Pune, Maharashtra, India. Serving businesses across India.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col items-center justify-between gap-5 pt-8 text-center text-xs text-purple-200 sm:flex-row sm:text-left">
                        <p>
                            © {new Date().getFullYear()} Let'sTeamB. All rights reserved.
                        </p>

                        <div className="flex flex-wrap justify-center gap-5">
                            <a href="/privacy-policy" className="transition hover:text-white">
                                Privacy Policy
                            </a>
                            <a href="/terms-and-conditions" className="transition hover:text-white">
                                Terms & Conditions
                            </a>
                            <a href="/sitemap.xml" className="transition hover:text-white">
                                Sitemap
                            </a>
                        </div>
                    </div>
                </div>
            </footer>

            {/* STICKY MOBILE CTA */}
            <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-purple-200/50 bg-white/95 px-3 py-3 shadow-[0_-8px_30px_rgba(41,32,95,0.12)] backdrop-blur-xl sm:hidden">
                <div className="mx-auto flex max-w-lg items-center gap-3">
                    <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-extrabold text-[#101a4b]">
                            Ready to grow your business?
                        </p>
                        <p className="text-xs text-gray-500">
                            Let's discuss your project.
                        </p>
                    </div>

                    <Button
                        onClick={handleConsultation}
                        className="shrink-0 rounded-full bg-gradient-to-r from-[#29205f] to-[#8054b8] px-5 font-bold text-white hover:opacity-90"
                    >
                        Let's Talk
                        <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                </div>
            </div>
        </div>
    );
}