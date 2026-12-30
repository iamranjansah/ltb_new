
import React, { useState } from "react";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import { usePopup } from "../context/PopupContext.jsx";
import {
    Award,
    Star,
    Zap,
    Code,
    Video,
    Target,
    Search,
    Palette,
    User,
    Check,
    X,
    ChevronDown,
    ArrowRight,
    Sparkles,
} from "lucide-react";
import { useCalendly } from "@/context/CalendlyContext.jsx";
import { Helmet } from "react-helmet";
import seoConfig from "../seo/seoConfig.js";

// ================= BUNDLE PACKAGES =================

const bundlePackages = [
    {
        name: "Starter Bundle",
        price: 14299,
        originalPrice: Math.round(14299 * 1.25),
        icon: <Award className="w-8 h-8 text-blue-500" />,
        badge: "Best for Small Business",
        description:
            "Perfect package for small businesses starting their digital journey.",
        features: [
            "Basic Website (5 pages)",
            "4 Video Reels/Month - Professional editing",
            "Lead Generation Setup - 1 Campaign",
            "Basic SEO Setup - On-page optimization",
            "10 Social Media Posters/Month",
            "Google My Business Setup",
            "Monthly Performance Report",
            "Email & Phone Support",
        ],
        notIncluded: [
            "E-commerce functionality",
            "Advanced video editing",
            "Multiple ad campaigns",
        ],
    },
    {
        name: "Professional Bundle",
        price: 22549,
        originalPrice: Math.round(22549 * 1.25),
        icon: <Star className="w-8 h-8 text-yellow-500" />,
        badge: "Most Popular Choice",
        description: "Complete digital solution for growing businesses.",
        popular: true,
        features: [
            "Professional Website (10 pages) or E-commerce",
            "8 Video Reels/Month - Advanced editing & graphics",
            "Lead Generation - 3 Active campaigns",
            "Complete SEO Package - On-page + Technical",
            "20 Creative Posters & Banners/Month",
            "Google Ads Management (budget excluded)",
            "Content Marketing - 4 blog posts/month",
            "Social Media Management (3 platforms)",
            "Priority Email & Phone Support",
            "Free Domain & SSL Certificate",
        ],
        notIncluded: [
            "Mobile app development",
            "Dedicated account manager",
        ],
    },
    {
        name: "Enterprise Bundle",
        price: 43999,
        originalPrice: Math.round(43999 * 1.25),
        icon: <Zap className="w-8 h-8 text-purple-500" />,
        badge: "Complete Solution",
        description:
            "Full-scale digital transformation for established businesses.",
        features: [
            "Custom Website + Mobile App (Basic)",
            "20 Premium Video Reels/Month - Cinematic quality",
            "Advanced Lead Generation - Multi-channel",
            "Premium SEO + Content Strategy",
            "30 Custom Designs/Month - All formats",
            "Google & Meta Ads Management (budget excluded)",
            "Real-time Analytics Dashboard",
            "Dedicated Account Manager",
            "24/7 Priority Support",
            "Monthly Strategy Consultation",
            "Free hosting & maintenance",
        ],
        notIncluded: [],
    },
];

// ================= INDIVIDUAL SERVICES =================

const individualServices = [
    {
        name: "Website Development [One Time]",
        icon: <Code className="w-6 h-6" />,
        plans: [
            {
                name: "Silver Package",
                price: 9999,
                features: [
                    "5 pages static website",
                    "Responsive Design",
                    "Basic SEO",
                    "FREE SSL",
                    "1 Year FREE hosting & domain",
                    "Delivery in 1 week",
                ],
            },
            {
                name: "Gold Package",
                price: 13999,
                features: [
                    "10 pages static website",
                    "Professional Design",
                    "Advanced SEO",
                    "Analytics Integration",
                    "1 Year FREE hosting & domain",
                    "Delivery in 10 Days",
                ],
            },
            {
                name: "Platinum Package",
                price: 17999,
                features: [
                    "E-commerce website",
                    "Payment Gateway",
                    "Advanced SEO",
                    "3 Business Emails",
                    "1 Year FREE hosting & domain",
                    "Delivery in 15 Days",
                ],
            },
        ],
    },
    {
        name: "Video Editing & Reels",
        icon: <Video className="w-6 h-6" />,
        plans: [
            {
                name: "Silver",
                price: 1999,
                features: [
                    "4 Reels/Month",
                    "Basic Editing",
                    "Music & Effects",
                    "HD Export",
                ],
            },
            {
                name: "Gold",
                price: 2999,
                features: [
                    "8 Reels/Month",
                    "Advanced Editing",
                    "Custom Graphics",
                    "4K Export",
                ],
            },
            {
                name: "Platinum",
                price: 5999,
                features: [
                    "15 Reels/Month",
                    "Cinematic Quality",
                    "Motion Graphics",
                    "Priority Support",
                ],
            },
        ],
    },
    {
        name: "UGC Video Creation",
        icon: <User className="w-6 h-6" />,
        plans: [
            {
                name: "AI UGC Video",
                price: 2000,
                features: [
                    "AI-generated UGC-style video",
                    "AI Avatar & Voiceover",
                    "Product/Service Promotion",
                    "Professional Video Editing",
                    "Social Media Ready Format",
                    "Price per video",
                ],
            },
            {
                name: "Male Creator UGC",
                price: 3000,
                features: [
                    "Real Male UGC Creator",
                    "Product/Service Demonstration",
                    "Natural Presentation",
                    "Professional Video Editing",
                    "Social Media Ready Format",
                    "Price per video",
                ],
            },
            {
                name: "Female Creator UGC",
                price: 5000,
                features: [
                    "Real Female UGC Creator",
                    "Product/Service Demonstration",
                    "Natural Presentation",
                    "Professional Video Editing",
                    "Social Media Ready Format",
                    "Price per video",
                ],
            },
        ],
    },
    {
        name: "Lead Generation & Ads",
        icon: <Target className="w-6 h-6" />,
        plans: [
            {
                name: "Silver",
                price: 2999,
                features: [
                    "1 Campaign (Meta Ads)",
                    "Basic Targeting",
                    "Weekly Reports",
                    "Ad Spend: + ₹5k included",
                ],
            },
            {
                name: "Gold",
                price: 5999,
                features: [
                    "3 Campaigns (Google + Meta)",
                    "Advanced Targeting",
                    "Weekly Reports",
                    "Ad Spend: + ₹15k included",
                ],
            },
            {
                name: "Platinum",
                price: 9999,
                features: [
                    "5+ Campaigns (Multi-platform)",
                    "AI Optimization",
                    "Daily Reports",
                    "Ad Spend: + ₹35k included",
                ],
            },
        ],
    },
    {
        name: "SEO & Content Marketing",
        icon: <Search className="w-6 h-6" />,
        plans: [
            {
                name: "Silver",
                price: 2999,
                features: [
                    "On-page SEO",
                    "Keyword Research",
                    "Meta Optimization",
                    "Monthly Report",
                ],
            },
            {
                name: "Gold",
                price: 5999,
                features: [
                    "Technical SEO",
                    "Content Strategy",
                    "4 Blog Posts",
                    "Link Building",
                ],
            },
            {
                name: "Platinum",
                price: 9999,
                features: [
                    "Complete SEO Audit",
                    "Content Calendar",
                    "8 Articles",
                    "Local SEO",
                ],
            },
        ],
    },
    {
        name: "Design Services",
        icon: <Palette className="w-6 h-6" />,
        plans: [
            {
                name: "Silver",
                price: 1999,
                features: [
                    "8 Social Posts",
                    "Basic Templates",
                    "Brand Colors",
                    "2-3 Day Delivery",
                ],
            },
            {
                name: "Gold",
                price: 3999,
                features: [
                    "15 Custom Designs",
                    "Multiple Formats",
                    "Print Ready",
                    "24 Hour Delivery",
                ],
            },
            {
                name: "Platinum",
                price: 7999,
                features: [
                    "25 Premium Designs",
                    "Motion Graphics",
                    "Complete Branding Kit",
                    "Same Day Delivery",
                ],
            },
        ],
    },
];

// ================= ADD-ON SERVICES =================

const addOnServices = [
    {
        name: "Website Maintenance",
        price: 1999,
        description: "Monthly updates, security, backups",
    },
    {
        name: "Content Writing",
        price: 2999,
        description: "8 SEO-friendly articles/blogs",
    },
    {
        name: "Social Media Management",
        price: 4999,
        description: "Daily posting & engagement",
    },
    {
        name: "Email Marketing",
        price: 2499,
        description: "4 campaigns/month, automation",
    },
    {
        name: "Advanced Analytics",
        price: 1499,
        description: "Custom dashboards & reports",
    },
    {
        name: "Brand Identity Package",
        price: 8999,
        description: "Logo, guidelines, complete kit",
        oneTime: true,
    },
];

// ================= FAQ DATA =================

const faqData = [
    {
        q: "Can I customize a bundle package?",
        a: "Absolutely! We understand that every business is unique. We can tailor any bundle to fit your specific needs. Contact us for a custom quote, and we'll create a package that's perfect for you.",
    },
    {
        q: "What is the payment process?",
        a: "We accept all major credit cards, bank transfers, and UPI. For monthly plans, we use a recurring billing system. For one-time projects like website development, we typically require a 50% upfront payment and 50% upon project completion.",
    },
    {
        q: "Is there a long-term contract for monthly services?",
        a: "Our monthly bundles and services operate on a month-to-month basis, offering you complete flexibility. You can upgrade, downgrade, or cancel your plan at any time. For yearly plans, you commit to a 12-month term at a discounted rate.",
    },
    {
        q: "What if I'm not satisfied with the service?",
        a: "We strive for 100% client satisfaction. All our bundle packages come with a 15-day satisfaction guarantee. If you're not happy with the initial results, we'll work with you to make it right or offer a refund.",
    },
];

// ================= PRICING PAGE =================

const PricingPage = () => {
    const [isYearly, setIsYearly] = useState(false);
    const [activeService, setActiveService] = useState(
        individualServices[0].name
    );
    const [openFaq, setOpenFaq] = useState(0);

    const { openPopup } = usePopup();
    const { openCalendlyPopup } = useCalendly();

    const seo = seoConfig.pricing;

    const YEARLY_DISCOUNT_PERCENT = 20;

    return (
        <>
            <Helmet>
                <title>{seo.title}</title>
                <meta name="description" content={seo.description} />
                <meta name="keywords" content={seo.keywords} />
                <link rel="canonical" href={seo.canonical} />
            </Helmet>

            <div className="flex flex-col items-center justify-center font-poppins bg-white">

                {/* HERO SECTION */}

                <div className="w-full bg-gradient-to-b from-[#101a4b] to-purple-400">
                    <div className="px-6 sm:px-10 lg:px-28 py-4">
                        <Header />
                    </div>

                    <div className="flex flex-col items-center justify-center text-center px-6 sm:px-10 lg:px-28 pb-16">
                        <h1 className="uppercase font-lato text-sm sm:text-base text-white tracking-widest">
                            OUR PRICING
                        </h1>

                        <h2 className="text-4xl sm:text-6xl font-semibold font-lato tracking-wide leading-tight text-white mt-4 max-w-4xl">
                            Transparent Pricing for Every Goal
                        </h2>

                        <p className="text-white/90 mt-6 text-base sm:text-lg max-w-2xl">
                            Choose the perfect plan to grow your business.
                            Simple, transparent, and designed for results.
                            All bundles include a satisfaction guarantee.
                        </p>
                    </div>
                </div>

                {/* BUNDLE PACKAGES */}

                <div className="w-full bg-[#f9f9fb] px-6 sm:px-10 lg:px-20 pb-20">
                    <div className="flex flex-col items-center justify-center max-w-7xl mx-auto text-center mb-16">

                        <div className="mt-10 flex items-center justify-center gap-2 bg-purple-500/10 mb-10 p-1.5 rounded-full text-purple-700 font-medium">
                            <button
                                onClick={() => setIsYearly(false)}
                                className={`px-6 py-2 rounded-full text-base transition-colors duration-300 ${
                                    !isYearly
                                        ? "bg-purple-500 text-white shadow-md"
                                        : "hover:bg-purple-500/10"
                                }`}
                            >
                                Monthly
                            </button>

                            <button
                                onClick={() => setIsYearly(true)}
                                className={`px-6 py-2 rounded-full text-base transition-colors duration-300 relative ${
                                    isYearly
                                        ? "bg-purple-500 text-white shadow-md"
                                        : "hover:bg-purple-500/10"
                                }`}
                            >
                                Yearly

                                <span className="absolute -top-2.5 -right-3 bg-emerald-400 text-black text-[10px] font-bold px-2 py-0.5 rounded-full shadow-lg animate-pulse">
                                    SAVE 35%
                                </span>
                            </button>
                        </div>

                        <h2 className="text-4xl sm:text-5xl font-lato font-bold text-[#101a4b]">
                            All-In-One Bundles
                        </h2>

                        <p className="text-base sm:text-lg text-gray-600 mt-4 max-w-2xl mx-auto">
                            Get the best value with our curated packages
                            designed for businesses at every stage of growth.
                        </p>
                    </div>

                    <div className="grid gap-8 grid-cols-1 lg:grid-cols-3 max-w-7xl mx-auto items-start">
                        {bundlePackages.map((pkg) => {
                            const monthlySalePrice = pkg.price;
                            const monthlyMRP = pkg.originalPrice;

                            const yearlyMonthlyEquivalent =
                                monthlyMRP * (1 - 0.35);

                            const totalYearlyBill = Math.round(
                                yearlyMonthlyEquivalent * 12
                            );

                            const displayPrice = isYearly
                                ? yearlyMonthlyEquivalent
                                : monthlySalePrice;

                            const originalDisplayPrice = monthlyMRP;

                            const displaySavingsPercent = isYearly ? 35 : 20;

                            return (
                                <div
                                    key={pkg.name}
                                    className={`bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border-2 relative overflow-hidden ${
                                        pkg.popular
                                            ? "border-purple-500 transform lg:scale-105"
                                            : "border-transparent"
                                    }`}
                                >
                                    {pkg.popular && (
                                        <div className="absolute top-0 right-0 bg-purple-500 text-white text-xs font-bold px-8 py-1 transform translate-x-1/4 rotate-45 translate-y-1/2">
                                            POPULAR
                                        </div>
                                    )}

                                    <div className="p-8">
                                        <div className="flex items-center gap-4 mb-4">
                                            {pkg.icon}

                                            <h3 className="text-2xl font-bold text-[#101a4b]">
                                                {pkg.name}
                                            </h3>
                                        </div>

                                        <p className="text-gray-600 text-sm min-h-[40px]">
                                            {pkg.description}
                                        </p>

                                        <div className="my-6 text-left">
                                            <span className="text-gray-400 line-through">
                                                ₹
                                                {originalDisplayPrice.toLocaleString(
                                                    "en-IN"
                                                )}
                                            </span>

                                            <div className="flex items-baseline gap-2">
                                                <span className="text-5xl font-bold text-[#101a4b]">
                                                    ₹
                                                    {Math.round(
                                                        displayPrice
                                                    ).toLocaleString("en-IN")}
                                                </span>

                                                <span className="text-gray-500">
                                                    /month
                                                </span>
                                            </div>

                                            {isYearly && (
                                                <p className="text-sm font-semibold text-gray-600 mt-1">
                                                    Billed as ₹
                                                    {totalYearlyBill.toLocaleString(
                                                        "en-IN"
                                                    )}{" "}
                                                    per year
                                                </p>
                                            )}

                                            <div className="inline-flex items-center gap-1.5 bg-emerald-100 text-emerald-800 font-bold text-sm px-3 py-1.5 rounded-full mt-2 shadow-sm">
                                                <Sparkles className="w-4 h-4 text-emerald-600" />
                                                <span>
                                                    You Save{" "}
                                                    {displaySavingsPercent}%
                                                </span>
                                            </div>
                                        </div>

                                        <button
                                            onClick={() => openPopup(pkg.name)}
                                            className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 hover:cursor-pointer ${
                                                pkg.popular
                                                    ? "bg-purple-500 text-white hover:bg-purple-600"
                                                    : "bg-purple-100 text-purple-700 hover:bg-purple-200"
                                            }`}
                                        >
                                            Choose Plan
                                        </button>

                                        <div className="mt-8 text-left">
                                            <p className="font-bold text-gray-700 mb-4">
                                                What's included:
                                            </p>

                                            <ul className="space-y-3">
                                                {pkg.features.map(
                                                    (feature, index) => (
                                                        <li
                                                            key={index}
                                                            className="flex items-start gap-3 text-sm text-gray-800"
                                                        >
                                                            <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                                                            <span>
                                                                {feature}
                                                            </span>
                                                        </li>
                                                    )
                                                )}
                                            </ul>

                                            {pkg.notIncluded.length > 0 && (
                                                <ul className="space-y-3 mt-4">
                                                    {pkg.notIncluded.map(
                                                        (feature, index) => (
                                                            <li
                                                                key={index}
                                                                className="flex items-start gap-3 text-sm text-gray-500"
                                                            >
                                                                <X className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                                                                <span>
                                                                    {feature}
                                                                </span>
                                                            </li>
                                                        )
                                                    )}
                                                </ul>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* INDIVIDUAL SERVICES */}

                <div className="w-full bg-white px-6 sm:px-10 lg:px-20 py-20">
                    <div className="max-w-7xl mx-auto text-center mb-16">
                        <h2 className="text-4xl sm:text-5xl font-lato font-bold text-[#101a4b]">
                            Individual Services
                        </h2>

                        <p className="text-base sm:text-lg text-gray-600 mt-4 max-w-2xl mx-auto">
                            Need something specific? Pick and choose from our
                            specialized services to meet your exact needs.
                        </p>
                    </div>

                    {/* SERVICE TABS */}

                    <div className="flex flex-wrap justify-center gap-x-4 gap-y-3 mb-12">
                        {individualServices.map((service) => (
                            <button
                                key={service.name}
                                onClick={() =>
                                    setActiveService(service.name)
                                }
                                className={`flex items-center gap-3 px-5 py-3 rounded-full text-sm font-medium border-2 transition-all duration-300 hover:cursor-pointer ${
                                    activeService === service.name
                                        ? "bg-purple-500 text-white border-purple-500"
                                        : "border-gray-300 text-gray-700 hover:border-purple-400 hover:text-purple-600 bg-white"
                                }`}
                            >
                                {service.icon}

                                <span>
                                    {service.name.replace(" [One Time]", "")}
                                </span>
                            </button>
                        ))}
                    </div>

                    {/* SERVICE PRICING CARDS */}

                    {individualServices
                        .filter((service) => service.name === activeService)
                        .map((service) => {
                            const isOneTime =
                                service.name.includes("[One Time]") ||
                                service.name === "UGC Video Creation";

                            return (
                                <div
                                    key={service.name}
                                    className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto"
                                >
                                    {service.plans.map((plan) => {
                                        const monthlyPrice = plan.price;

                                        const discountedMonthlyEquivalent =
                                            monthlyPrice *
                                            (1 -
                                                YEARLY_DISCOUNT_PERCENT / 100);

                                        const totalYearlyPrice = Math.round(
                                            discountedMonthlyEquivalent * 12
                                        );

                                        const displayPrice =
                                            isYearly && !isOneTime
                                                ? discountedMonthlyEquivalent
                                                : monthlyPrice;

                                        return (
                                            <div
                                                key={plan.name}
                                                className="bg-gray-50 rounded-xl p-8 border hover:shadow-xl hover:border-purple-300 transition-all duration-300 flex flex-col"
                                            >
                                                <h3 className="text-xl font-bold text-purple-700">
                                                    {plan.name}
                                                </h3>

                                                <div className="my-4">
                                                    <p className="text-4xl font-bold text-[#101a4b]">
                                                        ₹
                                                        {Math.round(
                                                            displayPrice
                                                        ).toLocaleString(
                                                            "en-IN"
                                                        )}

                                                        {!isOneTime && (
                                                            <span className="text-lg font-medium text-gray-500">
                                                                /mo
                                                            </span>
                                                        )}
                                                    </p>

                                                    <p className="text-sm text-gray-500 mt-1 h-5">
                                                        {service.name ===
                                                        "UGC Video Creation"
                                                            ? "Price per video"
                                                            : isOneTime
                                                            ? "One-Time Payment"
                                                            : isYearly
                                                            ? `Billed as ₹${totalYearlyPrice.toLocaleString(
                                                                  "en-IN"
                                                              )} annually`
                                                            : "Billed monthly"}
                                                    </p>
                                                </div>

                                                <ul className="space-y-3 text-sm text-gray-700 flex-grow">
                                                    {plan.features.map(
                                                        (feature, i) => (
                                                            <li
                                                                key={i}
                                                                className="flex items-start gap-3"
                                                            >
                                                                <Check className="w-4 h-4 text-green-500 flex-shrink-0 mt-1" />

                                                                <span>
                                                                    {feature}
                                                                </span>
                                                            </li>
                                                        )
                                                    )}
                                                </ul>

                                                <button
                                                    onClick={() =>
                                                        openPopup(
                                                            `${service.name} - ${plan.name}`
                                                        )
                                                    }
                                                    className="mt-8 w-full py-3 rounded-lg font-semibold bg-white border-2 border-purple-500 text-purple-600 hover:bg-purple-500 hover:text-white transition-colors hover:cursor-pointer"
                                                >
                                                    Select Plan
                                                </button>
                                            </div>
                                        );
                                    })}
                                </div>
                            );
                        })}
                </div>

                {/* ADD-ON SERVICES */}

                <div className="w-full bg-[#f9f9fb] px-6 sm:px-10 lg:px-20 py-20">
                    <div className="max-w-5xl mx-auto text-center mb-16">
                        <h2 className="text-4xl sm:text-5xl font-lato font-bold text-[#101a4b]">
                            Enhance Your Package
                        </h2>

                        <p className="text-base sm:text-lg text-gray-600 mt-4 max-w-2xl mx-auto">
                            Add these powerful services to any bundle or
                            individual plan for even greater impact.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
                        {addOnServices.map((addOn) => (
                            <div
                                key={addOn.name}
                                className="bg-white p-6 rounded-lg shadow-md border flex flex-col text-center items-center"
                            >
                                <h4 className="font-bold text-lg text-[#101a4b]">
                                    {addOn.name}
                                </h4>

                                <p className="text-sm text-gray-500 mt-1 mb-4">
                                    {addOn.description}
                                </p>

                                <div className="mt-auto">
                                    <p className="text-2xl font-bold text-purple-600">
                                        + ₹
                                        {addOn.price.toLocaleString("en-IN")}
                                    </p>

                                    <p className="text-xs text-gray-500">
                                        {addOn.oneTime
                                            ? "one-time"
                                            : "/month"}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* FAQ SECTION */}

                <div className="w-full bg-white px-6 sm:px-10 lg:px-20 py-20">
                    <div className="max-w-4xl mx-auto">
                        <h2 className="text-4xl font-lato font-bold text-center text-[#101a4b] mb-12">
                            Frequently Asked Questions
                        </h2>

                        <div className="space-y-4">
                            {faqData.map((faq, index) => (
                                <div
                                    key={index}
                                    className="border-b border-gray-200 pb-4"
                                >
                                    <button
                                        onClick={() =>
                                            setOpenFaq(
                                                openFaq === index
                                                    ? null
                                                    : index
                                            )
                                        }
                                        className="w-full flex justify-between items-center text-left py-2"
                                    >
                                        <h3 className="font-semibold text-lg text-gray-800">
                                            {faq.q}
                                        </h3>

                                        <ChevronDown
                                            className={`w-6 h-6 text-purple-500 transition-transform duration-300 ${
                                                openFaq === index
                                                    ? "rotate-180"
                                                    : ""
                                            }`}
                                        />
                                    </button>

                                    <div
                                        className={`grid transition-all duration-500 ease-in-out ${
                                            openFaq === index
                                                ? "grid-rows-[1fr] opacity-100"
                                                : "grid-rows-[0fr] opacity-0"
                                        }`}
                                    >
                                        <div className="overflow-hidden">
                                            <p className="pt-2 text-gray-600">
                                                {faq.a}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* CALL TO ACTION */}

                <div className="w-full bg-[#f9f9fb] px-6 sm:px-10 lg:px-20 py-20">
                    <div className="max-w-6xl mx-auto bg-gradient-to-r from-[#101a4b] to-purple-600 rounded-2xl shadow-2xl p-10 sm:p-16 transform hover:scale-[1.02] transition-transform duration-500">
                        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">

                            <div className="text-center lg:text-left lg:max-w-2xl">
                                <h2 className="text-3xl sm:text-4xl font-lato font-bold text-white mb-3">
                                    Have a Custom Project in Mind?
                                </h2>

                                <p className="text-base sm:text-lg text-white/80">
                                    Our team is here to help you choose the
                                    right plan or build a custom solution from
                                    scratch. Let's talk about your goals.
                                </p>
                            </div>

                            <div className="flex-shrink-0 flex flex-col gap-4 w-full sm:w-auto">
                                <button
                                    onClick={() => openCalendlyPopup()}
                                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 bg-white text-purple-600 rounded-lg font-bold hover:bg-gray-100 shadow-lg transition-all duration-300 hover:cursor-pointer"
                                >
                                    Get a Free Consultation
                                    <ArrowRight className="w-5 h-5" />
                                </button>
                            </div>

                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </>
    );
};

export default PricingPage;
