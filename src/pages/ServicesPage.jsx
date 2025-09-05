import React from "react";
import Header from "../components/Header.jsx"; // Added Header import
import Footer from "../components/Footer.jsx"; // Added Footer import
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
    Globe,
    Smartphone,
    Search,
    Play,
    Palette,
    MousePointer
} from "lucide-react";
import {useCalendly} from "@/context/CalendlyContext.jsx";
import {usePopup} from "@/context/PopupContext.jsx";
import {Helmet} from "react-helmet";
import seoConfig from "@/seo/seoConfig.js";

const ServicesPage = () => {
    const seo = seoConfig.services;

    const { openCalendlyPopup } = useCalendly();
    const {openPopup} = usePopup();

    const services = [
        {
            name: 'Web Development',
            description: 'Building Responsive & High-Performance Websites',
            detailedDescription: 'Your website is your digital storefront. We create modern, mobile-friendly, and SEO-optimized websites that not only look stunning but also perform flawlessly. From corporate sites to e-commerce platforms, our web development services ensure your business stands out online.',
            icon: Code,
            color: 'from-blue-500 to-cyan-500',
            features: [
                'Responsive Website Design',
                'E-commerce Solutions',
                'Custom Web Applications',
            ],
        },
        {
            name: 'Google and Meta Ads',
            description: 'Expand Your Reach with Targeted Ad Campaigns',
            detailedDescription: 'We design and manage data-driven ad campaigns on Google and Meta (Facebook & Instagram) to reach the right audience at the right time. With smart targeting, A/B testing, and ROI-focused strategies, we help you generate qualified leads and grow your business faster.',
            icon: BarChart3,
            color: 'from-green-500 to-emerald-500',
            features: [
                'Campaign Strategy & Setup',
                'Smart Audience Targeting',
                'A/B Testing & Optimization',
            ],
        },
        {
            name: 'Video and Reels Editing',
            description: 'Engaging Videos for Social Media & Marketing',
            detailedDescription: 'Video content is the king of digital marketing. Our team creates and edits high-quality videos, reels, and promotional content designed to capture attention and boost engagement. From corporate explainers to Instagram reels, we bring your brand\'s story to life.',
            icon: Video,
            color: 'from-red-500 to-pink-500',
            features: [
                'Social Media Videos & Reels',
                'Corporate Explainer Videos',
                'Brand Storytelling Content',
            ],
        },
        {
            name: 'Graphic Designing',
            description: 'Creative Visuals That Strengthen Your Brand',
            detailedDescription: 'Strong branding starts with powerful visuals. We design logos, social media graphics, brochures, posters, and ad creatives that reflect your brand\'s identity and connect with your audience. Our designs are modern, professional, and tailored to your business goals.',
            icon: PenTool,
            color: 'from-purple-500 to-violet-500',
            features: [
                'Logo & Brand Identity Design',
                'Social Media Graphics & Creatives',
                'Print Materials & Brochures',
            ],
        },
        {
            name: 'SEO Optimization',
            description: 'Boost Your Visibility & Organic Growth',
            detailedDescription: 'Be discovered by the right people at the right time. Our SEO services improve your website\'s ranking on Google with keyword optimization, content strategy, technical fixes, and backlink building. More visibility means more traffic, more leads, and more sales.',
            icon: TrendingUp,
            color: 'from-orange-500 to-yellow-500',
            features: [
                'Keyword Research & Optimization',
                'On-Page SEO Implementation',
                'Technical SEO Audits',
            ],
        }
    ];

    const clientSuccessStories = [
        {
            client: "Anant Industries",
            industry: "Manufacturing & E-commerce",
            challenge: "Their outdated B2B portal was complex and difficult to manage, hindering sales. They needed a modern e-commerce solution that their team could actually use.",
            solution: "We built a high-performance, user-friendly e-commerce website with a custom CMS, simplifying order management for both their team and their B2B clients.",
            results: [
                "40% increase in online sales within 3 months",
                "50% reduction in administrative time",
                "Improved client retention rate by 25%"
            ],
            icon: Code,
            color: "text-blue-500",
        },
        {
            client: "Salveza Pharmaceuticals Pvt Ltd",
            industry: "Healthcare & Pharma",
            challenge: "As an emerging company, they needed a brand identity that conveyed trust, professionalism, and scientific expertise to stand out in a competitive market.",
            solution: "Our team designed a clean, memorable logo and a complete brand identity kit that established their position as a credible and modern pharmaceutical company.",
            results: [
                "Established a strong, professional brand image",
                "Achieved brand recognition in industry events",
                "Received positive feedback from partners and stakeholders"
            ],
            icon: Palette,
            color: "text-green-500",
        },
        {
            client: "Holistic Jeevandhara Foundation",
            industry: "Non-Profit Organization",
            challenge: "Lacked a cohesive digital presence to attract donors and volunteers, which hindered their ability to scale their social impact and reach.",
            solution: "We developed an inspiring website with a clear donation path and created compelling social media graphics to communicate their mission effectively.",
            results: [
                "200% increase in online donations",
                "150% growth in new volunteer sign-ups",
                "Expanded their reach to a wider supporter base"
            ],
            icon: Users,
            color: "text-purple-500",
        },
        {
            client: "Shri Kuber Jewellers",
            industry: "Luxury Retail & Jewellery",
            challenge: "Their prestigious offline brand needed an equally elegant online storefront to showcase collections to a wider, digital-savvy audience.",
            solution: "We created a visually stunning and secure website featuring high-resolution product galleries, an intuitive UI, and a design that reflects their brand's luxury.",
            results: [
                "120% increase in online appointment bookings",
                "Successfully launched their first digital collection",
                "Elevated brand perception among younger customers"
            ],
            icon: Trophy,
            color: "text-red-500",
        }
    ];

    const stats = [
        { number: "50+", label: "Projects Completed", icon: Trophy },
        { number: "98%", label: "Client Satisfaction", icon: Users },
        { number: "5x", label: "Average ROI Increase", icon: TrendingUp },
        { number: "24/7", label: "Support Available", icon: Smartphone }
    ];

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
                        <div className="w-full lg:w-1/2 flex flex-col items-start">
                            <h1 className="text-3xl sm:text-5xl font-semibold font-lato tracking-wide leading-tight text-white">
                                Our Services – Complete Digital Solutions for Your Business
                            </h1>
                            <p className="text-white mt-6 text-base sm:text-lg">
                                At Let's Team B, we offer a wide range of digital marketing and design services to help businesses build a strong online presence and achieve measurable growth. Whether you need a website, SEO, ads, graphics, or videos, our team delivers creative and results-driven solutions tailored to your goals.
                            </p>
                            <button
                                className="mt-8 inline-flex items-center gap-2 px-8 py-3 bg-white text-[#101a4b] rounded-lg font-medium hover:shadow-lg hover:cursor-pointer transition-all duration-300"
                                onClick={openCalendlyPopup}
                            >
                                Get Free Consultation
                                <ArrowRight size={18} />
                            </button>
                        </div>
                        <div className="w-full lg:w-1/2">
                            <img
                                src="/services-img-lets-teamb.webp"
                                alt="Digital Services"
                                className="w-full max-w-md mx-auto rounded-2xl shadow-2xl"
                            />
                        </div>
                    </div>
                </div>

                {/* Stats Section */}
                <div className="w-full bg-white px-6 sm:px-10 lg:px-20 py-16">
                    <div className="max-w-7xl mx-auto">
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                            {stats.map((stat, index) => {
                                const Icon = stat.icon;
                                return (
                                    <div key={index} className="text-center">
                                        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full mb-4">
                                            <Icon className="text-white" size={24} />
                                        </div>
                                        <h3 className="text-2xl sm:text-3xl font-bold text-[#101a4b] mb-1">{stat.number}</h3>
                                        <p className="text-gray-600 text-sm">{stat.label}</p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Services Section */}
                <div className="w-full bg-[#f9f9fb] px-6 sm:px-10 lg:px-20 py-24">
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center mb-16">
                            <h2 className="text-4xl sm:text-5xl font-lato font-bold text-[#101a4b]">
                                Our Expert Services
                            </h2>
                            <p className="text-base sm:text-lg text-gray-600 mt-4 max-w-2xl mx-auto">
                                Comprehensive digital solutions tailored to your business needs. From concept to execution, we've got you covered.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {services.map((service, index) => (
                                <div
                                    key={index}
                                    className="bg-white rounded-2xl shadow-lg p-8 flex flex-col group border border-transparent hover:border-purple-300 hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
                                >
                                    <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${service.color} rounded-xl mb-6`}>
                                        {React.createElement(service.icon, { className: "text-white", size: 28 })}
                                    </div>
                                    <h3 className="text-2xl font-bold text-[#101a4b] mb-4">
                                        {service.name}
                                    </h3>
                                    <p className="text-gray-600 mb-6">
                                        {service.description}
                                    </p>

                                    <div className="space-y-3 mb-8 flex-grow">
                                        {service.features.slice(0, 3).map((feature, idx) => (
                                            <div key={idx} className="flex items-center gap-3">
                                                <Check className="text-green-500 flex-shrink-0" size={18} />
                                                <span className="text-gray-700 text-sm">{feature}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <button
                                        className="mt-auto font-semibold text-purple-600 inline-flex items-center gap-2 group-hover:gap-3 hover:cursor-pointer transition-all duration-300"
                                        onClick={() => openPopup(service.name)}
                                    >
                                        Learn More
                                        <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Success Stories Section */}
                <div className="w-full bg-white px-6 sm:px-10 lg:px-20 py-24">
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center mb-16">
                            <h2 className="text-4xl sm:text-5xl font-lato font-bold text-[#101a4b]">
                                How We've Helped Businesses Grow
                            </h2>
                            <p className="text-base sm:text-lg text-gray-600 mt-4 max-w-2xl mx-auto">
                                Real results from real businesses. See how our comprehensive digital solutions have transformed companies across various industries.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            {clientSuccessStories.map((story, index) => {
                                const Icon = story.icon;
                                return (
                                    <div key={index} className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 border border-gray-100 hover:shadow-lg transition-all duration-300">
                                        <div className="flex items-start justify-between mb-6">
                                            <div>
                                                <h3 className="text-xl font-bold text-[#101a4b] mb-1">{story.client}</h3>
                                                <p className="text-purple-600 text-sm font-medium">{story.industry}</p>
                                            </div>
                                            <Icon className={`${story.color}`} size={32} />
                                        </div>

                                        <div className="space-y-4">
                                            <div>
                                                <h4 className="font-semibold text-gray-800 mb-2">Challenge:</h4>
                                                <p className="text-gray-600 text-sm">{story.challenge}</p>
                                            </div>

                                            <div>
                                                <h4 className="font-semibold text-gray-800 mb-2">Solution:</h4>
                                                <p className="text-gray-600 text-sm">{story.solution}</p>
                                            </div>

                                            <div>
                                                <h4 className="font-semibold text-gray-800 mb-3">Results:</h4>
                                                <div className="space-y-2">
                                                    {story.results.map((result, idx) => (
                                                        <div key={idx} className="flex items-center gap-2">
                                                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                                            <span className="text-gray-700 text-sm font-medium">{result}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Process Section */}
                <div className="w-full bg-[#f9f9fb] px-6 sm:px-10 lg:px-20 py-24">
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center mb-16">
                            <h2 className="text-4xl sm:text-5xl font-lato font-bold text-[#101a4b]">
                                Our Proven Process
                            </h2>
                            <p className="text-base sm:text-lg text-gray-600 mt-4 max-w-2xl mx-auto">
                                A systematic approach that ensures successful project delivery and exceeds your expectations.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {[
                                { step: "01", title: "Discovery", description: "Understanding your business goals and requirements", icon: Search },
                                { step: "02", title: "Strategy", description: "Creating a customized plan for your success", icon: Target },
                                { step: "03", title: "Execution", description: "Bringing your vision to life with expert craftsmanship", icon: Zap },
                                { step: "04", title: "Launch", description: "Deploying and optimizing for maximum impact", icon: Play }
                            ].map((item, index) => {
                                const Icon = item.icon;
                                return (
                                    <div key={index} className="text-center">
                                        <div className="relative mb-6">
                                            <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-full shadow-lg border-4 border-purple-100">
                                                <Icon className="text-purple-500" size={28} />
                                            </div>
                                            <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                                                {item.step}
                                            </div>
                                        </div>
                                        <h3 className="text-xl font-bold text-[#101a4b] mb-3">{item.title}</h3>
                                        <p className="text-gray-600">{item.description}</p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* CTA Section */}
                <div className="w-full px-6 sm:px-10 lg:px-20 py-24">
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-4xl sm:text-5xl font-lato font-bold text-[#101a4b] mb-6">
                            Ready to Transform Your Business?
                        </h2>
                        <p className="text-base sm:text-lg text-[#101a4b]/90 mb-8 max-w-2xl mx-auto">
                            Join hundreds of satisfied clients who have achieved remarkable growth with our digital solutions. Let's discuss your project today.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button
                                className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-[#101a4b] to-purple-600 text-white rounded-lg font-medium hover:shadow-lg transition-all duration-300 hover:cursor-pointer"
                                onClick={() => openPopup(null)}
                            >
                                <MousePointer size={18} />
                                Start Your Project
                            </button>
                            <button
                                className="inline-flex items-center gap-2 px-8 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-medium hover:border-purple-400 hover:text-purple-600 transition-all duration-300 hover:cursor-pointer"
                                onClick={openCalendlyPopup}
                            >
                                <Users size={18} />
                                Schedule Consultation
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </>
    );
};

export default ServicesPage;