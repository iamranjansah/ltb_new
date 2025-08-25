import {CheckCircle, X} from "lucide-react";
import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button.jsx";
import { Card, CardContent } from "@/components/ui/card.jsx";
import { logos } from "../data/logoTestimonial.json";

export default function LandingPage() {
    const [timeLeft, setTimeLeft] = useState(300); // 1 hour in seconds

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) return 300; // reset to 1 hour when time hits 0
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    // Convert seconds -> hh:mm:ss
    const formatTime = (seconds) => {
        const h = String(Math.floor(seconds / 3600)).padStart(2, "0");
        const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
        const s = String(seconds % 60).padStart(2, "0");
        return `${h}:${m}:${s}`;
    };

    const handleClick = () => {
        window.open("https://calendly.com/letsteamb/quick-chat", "_blank")
    }

    const reviews = [
        {
            id: 1,
            headline: "Boosted Registrations by 2x with Meta Ads!",
            problem: "The foundation was struggling to attract participants for their wellness programs. Organic reach on social media was too low, and their website wasn’t bringing enough traffic.",
            solution: "We created highly targeted Meta Ads campaigns on Facebook & Instagram, with engaging ad creatives and optimized audience segmentation to reach people genuinely interested in wellness programs.",
            outcome: "Within the first 2 months, registrations doubled compared to before, with significantly lower cost per registration. The campaigns also boosted brand awareness in their region.",
            customerReview: "The creativity and attention to detail were outstanding. The response exceeded all expectations!",
            author: "Holistic Jeevandhara Foundation",
            imageSrc: "holistic-jeevan-dhara-foundation-ad-result.jpg",
            rating: 5,
        },
        {
            id: 2,
            headline: "Taking our industrial business online was a game-changer.",
            problem: "Anant Industries had no online presence and relied only on offline distributors, missing out on direct B2B and B2C sales.",
            solution: "We built a scalable eCommerce platform with an easy-to-use admin panel, product catalog, and secure payment gateway.",
            outcome: "Now they receive direct orders from across the country, improving revenue and brand visibility significantly.",
            customerReview: "They built a professional eCommerce site that our team can actually manage. The difference is night and day.",
            author: "Anant Industries",
            imageSrc: "https://i.postimg.cc/yYDJrDSn/Screenshot-2025-08-19-125906.png",
            rating: 5,
        },
        {
            id: 3,
            headline: "A Logo That Perfectly Captures Our Vision.",
            problem: "Salveza Pharmaceuticals needed a modern brand identity to build trust and credibility in a competitive pharma market.",
            solution: "We designed a minimal yet powerful logo with pharma-specific branding elements and a professional color palette.",
            outcome: "The logo has become a strong symbol for their business and is appreciated by partners and customers alike.",
            customerReview: "They delivered a clean, professional logo that perfectly communicates the trust and expertise our brand stands for.",
            author: "Salveza Pharmaceuticals Pvt Ltd",
            imageSrc: "./salveza-logo-work.png",
            rating: 5,
        }
    ];

    return (
        <div className="relative min-h-screen font-poppins" style={{ backgroundColor: "#F9F9F9" }}>

            {/* Offer Timing */}
            <div className="bg-gradient-to-r from-[#101a4b] to-purple-400 text-white py-4 text-center rounded-b-lg mx-4 shadow-lg flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6">
                <span className="font-semibold text-sm sm:text-base">
                    🎉 Limited Time Offer – Boost Your Business Today!
                </span>
                <div className="bg-white text-[#101a4b] font-bold px-3 py-1 rounded-lg shadow-md text-sm sm:text-base">
                    ⏳ {formatTime(timeLeft)}
                </div>
            </div>

            {/* Title */}
            <section className="bg-white pt-16 mx-4 my-4 rounded-2xl">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="font-bold text-3xl sm:text-5xl lg:text-6xl mb-6 leading-snug" style={{ color: "#333333" }}>
                        Grow Your Sales <span className="text-purple-500">10X Faster</span> with{" "}
                        <span className="text-purple-500 underline">High-Converting Websites, SEO & Ads</span> — All in One Place
                    </h1>

                    <p className="text-base sm:text-lg mb-8 max-w-3xl mx-auto text-gray-600">
                        Everything your business needs to grow online — from websites to SEO, ads & designs in one place.
                    </p>

                    {/* Video Section */}
                    <div className="max-w-4xl mx-auto mb-8 w-full">
                        <div className="bg-gradient-to-r from-[#101a4b] to-purple-400 text-white py-4 px-6 rounded-t-2xl font-semibold text-lg shadow-lg text-center">
                            Watch This Video For A Breakdown
                        </div>
                        <div className="aspect-video w-full border-4 border-purple-500 rounded-b-2xl flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 shadow-xl p-3">
                            <iframe
                                src="https://www.youtube.com/embed/vB2LCDN4Hag?autoplay=0&mute=0&loop=0&playlist=vB2LCDN4Hag&controls=0&modestbranding=1&showinfo=0"
                                title="YouTube video"
                                allow="autoplay; encrypted-media"
                                allowFullScreen
                                className="w-full h-full rounded-2xl"
                            />
                        </div>
                    </div>

                    <Button
                        size="lg"
                        className="relative w-full sm:w-auto
                         bg-gradient-to-r from-[#101a4b] to-purple-400
                         hover:from-purple-500 hover:to-purple-600
                         text-white
                         px-6 sm:px-12 py-4 sm:py-10
                         text-lg sm:text-3xl font-bold
                         rounded-full shadow-xl hover:shadow-2xl
                         transform hover:scale-105 transition-all duration-300
                         mb-10 sm:mb-16 hover:cursor-pointer overflow-hidden"

                        onClick={handleClick}
                    >
                        {/* Shiny effect */}
                        <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/70 to-transparent translate-x-[-100%] animate-shine"></span>

                        {/* Text stays above shine */}
                        <span className="relative z-10">
                            Book Free Consultation Now
                        </span>
                    </Button>
                </div>
            </section>

            {/* Why Us */}
            <section className="py-16 bg-white mx-4 rounded-2xl">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 text-gray-800">
                        Why Businesses Love Working with Us!
                    </h2>

                    <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
                        {/* Before Section */}
                        <div className="bg-red-50 p-8 rounded-2xl shadow-md">
                            <h3 className="text-2xl font-bold mb-6 text-gray-800">Before Working With Us:</h3>
                            <div className="space-y-4">
                                {[
                                    "Outdated websites that fail to impress visitors",
                                    "Struggling to get visibility on Google",
                                    "Inconsistent branding and low-quality graphics",
                                    "Poor-performing ads that waste money",
                                    "Missing out on leads from social media & reels",
                                ].map((item, index) => (
                                    <div key={index} className="flex items-start gap-3 bg-white p-3 rounded-xl shadow-sm">
                                        <X className="h-5 w-5 text-red-500 mt-0.5 flex-shrink-0" />
                                        <span className="text-gray-600">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* After Section */}
                        <div className="bg-green-50 p-8 rounded-2xl shadow-md">
                            <h3 className="text-2xl font-bold mb-6 text-gray-800">After Partnering With Us:</h3>
                            <div className="space-y-4">
                                {[
                                    "Modern, high-converting websites built to impress",
                                    "Top Google rankings with SEO that drives traffic",
                                    "Professional branding & graphics that stand out",
                                    "Meta & Google ads that deliver real ROI",
                                    "Engaging videos & reels that attract new clients daily",
                                ].map((item, index) => (
                                    <div key={index} className="flex items-start gap-3 bg-white p-3 rounded-xl shadow-sm">
                                        <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                                        <span className="text-gray-600">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Clients */}
            <section className="py-16 lg:py-20 bg-gray-100">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-gray-800">
                        Trusted by Industry Leaders
                    </h2>
                    <p className="text-lg text-gray-600">
                        We're honoured to be the chosen partner for these amazing companies.
                    </p>

                    <div className="mt-16 mb-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-8">
                        {logos.map((client) => (
                            <div
                                key={client.name}
                                // The card container for each logo
                                className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 ease-in-out flex items-center justify-center"
                            >
                                <img
                                    src={client.url}
                                    alt={`${client.name} Logo`}
                                    className="max-h-16 object-contain"
                                />
                            </div>
                        ))}
                    </div>

                    <p className="text-xl font-semibold underline text-[#101a4b]">
                        and many more.
                    </p>
                </div>
            </section>

            {/* Steps */}
            <section className="py-16 bg-white mx-4 rounded-2xl mb-8">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4 text-gray-800">
                        Our <span className="text-purple-500 underline">3-Step System</span> to Grow Your{" "}
                        <span className="text-purple-500 underline">Digital Presence</span>
                    </h2>

                    <div className="grid md:grid-cols-3 gap-8 mt-12">
                        {[
                            {
                                step: "1",
                                title: "Book Free Consultation",
                                description:
                                    "Kickstart your journey with a quick call to explore how we can grow your business.",
                            },
                            {
                                step: "2",
                                title: "Plan & Strategize",
                                description:
                                    "We understand your goals and create a complete digital roadmap — covering websites, SEO, ads, graphics, and video content.",
                            },
                            {
                                step: "3",
                                title: "We Execute & Manage",
                                description:
                                    "Our team handles everything — from development to marketing — while you focus on running your business.",
                            },
                        ].map((item, index) => (
                            <Card
                                key={index}
                                className="border-0 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 rounded-2xl bg-gradient-to-br from-white to-purple-50"
                            >
                                <CardContent className="p-8 text-center">
                                    <div className="w-16 h-16 bg-gradient-to-r from-[#101a4b] to-purple-400 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-6 shadow-lg">
                                        {item.step}
                                    </div>
                                    <h3 className="text-xl font-bold mb-4 text-gray-800">{item.title}</h3>
                                    <p className="text-gray-600">{item.description}</p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Reviews */}
            <section className="py-16 lg:py-20 bg-gray-50">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl sm:text-4xl font-bold text-gray-800">
                            Hear From Our <span className="text-purple-600">Happy Clients</span>
                        </h2>
                        <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
                            We're proud to have partnered with amazing organizations to achieve great results.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {reviews.map((review) => (
                            // The card JSX is now directly inside the .map() loop
                            <div
                                key={review.id}
                                className="flex flex-col bg-white border border-gray-100 shadow-xl rounded-3xl overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
                            >
                                {/* Image Section */}
                                <div className="w-full h-52">
                                    <img src={review.imageSrc} alt={`Review for ${review.author}`} className="w-full h-full object-cover" />
                                </div>

                                {/* Content Section */}
                                <div className="flex flex-col flex-grow p-6">
                                    <h3 className="text-xl font-bold text-gray-800 leading-snug">
                                        {review.headline}
                                    </h3>

                                    {/* Divider */}
                                    <div className="w-16 h-1 bg-gradient-to-r from-purple-500 to-pink-500 my-4 rounded-full"></div>

                                    {/* Problem → Solution → Outcome */}
                                    <div className="space-y-3 text-gray-600">
                                        <p><strong className="text-gray-900">Problem:</strong> {review.problem}</p>
                                        <p><strong className="text-gray-900">Solution:</strong> {review.solution}</p>
                                        <p><strong className="text-gray-900">Outcome:</strong> {review.outcome}</p>
                                    </div>

                                    {/* Customer Review */}
                                    <blockquote className="mt-4 italic text-gray-700 border-l-4 border-purple-400 pl-4">
                                        {review.customerReview}
                                    </blockquote>

                                    {/* Stars + Author */}
                                    <div className="flex flex-col items-center justify-between mt-4">
                                        <div className="flex">
                                            {[...Array(review.rating)].map((_, i) => (
                                                <span key={i}>⭐</span>
                                            ))}
                                        </div>
                                        <figcaption className="font-semibold text-gray-900">
                                            — {review.author}
                                        </figcaption>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <p className="text-xl font-semibold underline text-[#101a4b] text-center mt-10">
                        and many more happy clients...
                    </p>

                    <Button
                        size="lg"
                        className="relative w-full sm:w-auto
                         bg-gradient-to-r from-[#101a4b] to-purple-400
                         hover:from-purple-500 hover:to-purple-600
                         text-white mt-16
                         px-6 sm:px-12 py-4 sm:py-10
                         text-lg sm:text-3xl font-bold
                         rounded-full shadow-xl hover:shadow-2xl
                         transform hover:scale-105 transition-all duration-300
                         mb-10 sm:mb-16 hover:cursor-pointer overflow-hidden"

                        onClick={handleClick}
                    >
                        {/* Shiny effect */}
                        <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/70 to-transparent translate-x-[-100%] animate-shine"></span>

                        {/* Text stays above shine */}
                        <span className="relative z-10">
                            Book Free Consultation Now
                        </span>
                    </Button>
                </div>
            </section>

            {/* Founders Section */}
            <section className="pb-16 bg-gray-50 mx-4 rounded-2xl mb-8">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Heading */}
                    <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 text-gray-800">
                        Meet the <span className="text-purple-500 underline">Founders</span>
                    </h2>

                    {/* Founders Grid */}
                    <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
                        {/* Founder 1 */}
                        <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-2xl transition duration-300">
                            <img
                                src="ranjan-photo.png" // replace with your image
                                alt="Ranjan Kumar"
                                className="w-44 h-44 object-cover rounded-full mx-auto mb-6 shadow-md"
                            />
                            <h3 className="text-2xl font-bold text-gray-800">Ranjan Kumar</h3>
                            <p className="text-purple-500 font-medium mb-3">Co-Founder & Marketing Head</p>
                            <p className="text-gray-600">
                                I specializes in engineered growth strategies, high-performance
                                ad campaigns, and brand positioning. He ensures every client
                                campaign is built to scale and delivers maximum ROI.
                            </p>
                        </div>

                        {/* Founder 2 */}
                        <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-2xl transition duration-300">
                            <img
                                src="nikhil-photo.jpg" // replace with your image
                                alt="Nikhil Raj Barnwal"
                                className="w-44 h-44 object-cover rounded-full mx-auto mb-6 shadow-md"
                            />
                            <h3 className="text-2xl font-bold text-gray-800">Nikhil Raj Barnwal</h3>
                            <p className="text-purple-500 font-medium mb-3">Co-Founder & Tech Lead</p>
                            <p className="text-gray-600">
                                Sees technology as more than code — it’s a way to solve problems that matter. With a
                                focus on scalability and simplicity, he crafts solutions that empower people, help
                                businesses grow, and make digital experiences feel human.
                            </p>
                        </div>
                    </div>

                    {/* Company Achievements */}
                    <div className="mt-16 text-center max-w-3xl mx-auto">
                        <h3 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">
                            Engineered Growth. Designed Impact.
                        </h3>
                        <p className="text-gray-600 mb-6 text-lg">
                            Together, we’ve partnered with <span className="font-semibold text-purple-600">startups</span>,
                            <span className="font-semibold text-purple-600"> small businesses</span>, and
                            <span className="font-semibold text-purple-600"> enterprises</span> —
                            delivering data-driven marketing and world-class design.
                            Every project we touch is not just executed, but <span className="italic font-medium">engineered for scale</span>.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-8">
                            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition">
                                <h4 className="text-3xl font-bold text-purple-600">20+</h4>
                                <p className="text-gray-700 font-medium">Businesses Helped</p>
                            </div>
                            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition">
                                <h4 className="text-3xl font-bold text-purple-600">50+</h4>
                                <p className="text-gray-700 font-medium">Campaigns Engineered</p>
                            </div>
                            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition">
                                <h4 className="text-3xl font-bold text-purple-600">4+ Years</h4>
                                <p className="text-gray-700 font-medium">Proven Expertise</p>
                            </div>
                        </div>

                        {/* One-liner tagline */}
                        <p className="mt-8 text-lg font-semibold text-gray-800 italic">
                            We don’t just create designs or run ads — <span className="text-purple-600">we engineer growth stories.</span>
                        </p>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="pt-16 bg-white mx-4 rounded-2xl mb-8">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl sm:text-4xl font-bold text-center mb-10 text-gray-800">
                        Frequently Asked <span className="text-purple-500 underline">Questions</span>
                    </h2>

                    <div className="max-w-3xl mx-auto space-y-4">
                        {[
                            {
                                q: "How much does a website cost?",
                                a: "Pricing depends on the features and complexity you need. Simple landing pages are more affordable, while full business websites with custom design, SEO, and integrations cost more. We’ll give you a clear quote before starting.",
                            },
                            {
                                q: "How long will it take to build my website?",
                                a: "Most websites are completed in 2–4 weeks, depending on the size and revisions. If you need something urgent, we can also do express projects.",
                            },
                            {
                                q: "Do you also provide hosting and domain?",
                                a: "Yes — we help you purchase a domain and set up reliable hosting so your website runs smoothly from day one.",
                            },
                            {
                                q: "Will my website be mobile-friendly?",
                                a: "Absolutely! Every site we build is fully responsive and looks great on phones, tablets, and desktops.",
                            },
                            {
                                q: "Can you help me get leads/sales after my website is live?",
                                a: "Yes — we run Meta (Facebook/Instagram) Ads and Google Ads campaigns to drive targeted traffic and generate real leads for your business.",
                            },
                            {
                                q: "Do you handle SEO (Google ranking)?",
                                a: "Every site is built with basic SEO best practices (speed, keywords, mobile optimization). We also offer advanced SEO services if you want higher rankings.",
                            },
                            {
                                q: "What if I already have a website?",
                                a: "No problem! We can redesign or revamp your current website into a modern, high-converting version.",
                            },
                            {
                                q: "Do you offer ongoing support after launch?",
                                a: "Yes — we provide maintenance and support packages so your website stays updated, secure, and optimized.",
                            },
                            {
                                q: "Can I update my website myself?",
                                a: "Definitely. We build websites on easy-to-manage platforms (like WordPress or custom CMS), so you can update text, images, and content without coding.",
                            },
                            {
                                q: "Why should I choose you over a freelancer or big agency?",
                                a: "We combine the personal attention of a small team with the professional results of an agency — meaning you get quality work, faster timelines, and real support without the high agency pricing.",
                            },
                        ].map((item, index) => (
                            <details
                                key={index}
                                className="group bg-gray-50 p-6 rounded-xl shadow-sm hover:shadow-md transition-all duration-300"
                            >
                                <summary className="flex justify-between items-center cursor-pointer text-lg font-semibold text-gray-800">
                                    {item.q}
                                    <span className="ml-2 text-purple-500 group-open:rotate-45 transition-transform">+</span>
                                </summary>
                                <p className="mt-3 text-gray-600">{item.a}</p>
                            </details>
                        ))}
                    </div>

                    <div className="flex justify-center">
                        <Button
                            size="lg"
                            className="relative w-full sm:w-auto
                             bg-gradient-to-r from-[#101a4b] to-purple-400
                             hover:from-purple-500 hover:to-purple-600
                             text-white mt-16
                             px-6 sm:px-12 py-4 sm:py-10
                             text-lg sm:text-3xl font-bold
                             rounded-full shadow-xl hover:shadow-2xl
                             transform hover:scale-105 transition-all duration-300
                             mb-10 sm:mb-16 hover:cursor-pointer overflow-hidden"

                            onClick={handleClick}
                        >
                            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/70 to-transparent translate-x-[-100%] animate-shine"></span>
                            <span className="relative z-10">Book Free Consultation Now</span>
                        </Button>
                    </div>

                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gradient-to-r from-[#101a4b] to-purple-400 mx-4 rounded-t-2xl mb-16">
                <div className="text-center text-white py-10">
                    <div className="text-center">&copy; Let'sTeamB. Copyright 2025 All Rights Reserved</div>
                </div>
            </footer>

            {/* Sticky Bottom Bar */}
            <div className="fixed bottom-0 left-0 w-full flex items-center justify-center py-4 bg-white shadow-lg z-50 border-t">
                <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 px-4 text-center w-full sm:w-auto">
                    <div className="text-base sm:text-lg font-semibold">
                        🎉 Limited Time Offer – Boost Your Business Today!
                    </div>
                    <Button
                        className="relative w-full sm:w-auto
                         bg-gradient-to-r from-[#101a4b] to-purple-400
                         hover:from-purple-500 hover:to-purple-600
                         text-white
                         px-6 sm:px-8 py-4 sm:py-5
                         text-base sm:text-lg font-bold
                         rounded-2xl shadow-xl hover:shadow-2xl
                         transform hover:scale-105 transition-all duration-300
                         hover:cursor-pointer overflow-hidden"
                    >
                        <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/70 to-transparent translate-x-[-100%] animate-shine"></span>
                        Book Now
                    </Button>
                </div>
            </div>
        </div>
    );
}
