import React, { useState } from 'react';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleRight, faMinus, faPlus } from "@fortawesome/free-solid-svg-icons";

const Faq = () => {
    // Setting the first FAQ as open by default. Use null for all to be closed initially.
    const [activeFAQ, setActiveFAQ] = useState(0);

    const faqs = [
        {
            question: "How long does it take to see results from digital marketing campaigns?",
            answer:
                "The timeline depends on the service. SEO typically takes 3–6 months for noticeable ranking improvements. Paid ads like Google or Meta Ads can start delivering leads in just a few days. Social media and content marketing usually show engagement growth within 1–3 months.",
        },
        {
            question: "Why should I choose Let's Team B as my digital marketing agency?",
            answer:
                "Let’s Team B is more than just an agency — we’re your growth partner. We blend creativity with data-driven strategies, focus on ROI, and offer complete transparency through performance reports. Plus, our services are tailored to startups, local businesses, and growing brands.",
        },
        {
            question: "Do you offer website design and development services?",
            answer:
                "Yes! We build fast, responsive, and SEO-friendly websites that are optimized for user experience and conversions. Our service includes CMS integration (like WordPress or headless CMS), eCommerce setup, page speed optimization, and training for your team.",
        },
        {
            question: "How does SEO help my business grow online?",
            answer:
                "SEO improves your visibility on Google, bringing in more organic traffic and qualified leads. We focus on keyword targeting, technical SEO, backlink building, and local SEO to help you outrank competitors and dominate your niche.",
        },
        {
            question:
                "Can you help me rank in local search results (like 'Digital Marketing Agency in Pune')?",
            answer:
                "Yes. We specialize in local SEO. We optimize your Google My Business profile, build local citations, create location-specific landing pages, and help you appear in the Google Map Pack for city-based searches like 'SEO agency in Pune' or 'digital marketing in Delhi'.",
        },
        {
            question: "What services are included in your ad campaign management?",
            answer:
                "We manage complete ad funnels — from strategy and creatives to execution and reporting. Our services include Google Ads (Search, Display, YouTube), Meta Ads (Facebook & Instagram), retargeting, lead generation forms, A/B testing, and analytics setup.",
        },
        {
            question: "Do you also handle social media marketing and management?",
            answer:
                "Absolutely. We offer end-to-end social media solutions — from creative content and reels to community engagement and paid ads. We work across Facebook, Instagram, LinkedIn, and YouTube, and track performance to optimize engagement and reach.",
        },
        {
            question: "Can small businesses afford your services?",
            answer:
                "Yes. We work with startups, local businesses, and solo entrepreneurs. Our packages are flexible, starting at just ₹15,000/month. We tailor each strategy to match your budget and growth goals.",
        },
        {
            question: "How do you track marketing performance and ROI?",
            answer:
                "We track metrics like leads generated, ROI, CTR, conversions, CPA, website traffic, and keyword rankings. You receive monthly reports with insights, performance reviews, and strategy recommendations.",
        },
        {
            question: "Do you offer support and maintenance after project delivery?",
            answer:
                "Yes. We offer ongoing maintenance packages covering website updates, ad account health checks, analytics tracking, SEO audits, and more — ensuring your business stays optimized and secure.",
        },
    ];

    // Toggle function now closes an open FAQ if it's clicked again
    const toggleFAQ = (index) => {
        setActiveFAQ(activeFAQ === index ? null : index);
    };

    return (
        // Responsive padding for the main container
        <div className="flex items-center justify-center bg-white py-16 lg:py-24 px-4 sm:px-6 lg:px-8 font-poppins">
            <div className="flex flex-col items-center justify-center w-full max-w-4xl mx-auto">
                <div className="flex flex-col items-center justify-center gap-4 w-full text-center">
                    <div className="px-6 py-1.5 bg-purple-200 text-purple-800 rounded-full font-lato text-sm">FAQs</div>
                    <div className="flex flex-col items-center gap-5 relative">
                        {/* Responsive heading */}
                        <h1 className="font-lato text-3xl sm:text-4xl lg:text-5xl leading-tight font-semibold text-[#101a4b]">
                            <FontAwesomeIcon icon={faAngleRight} className="text-[#B589D6] mr-1" />
                            Frequently Asked Questions
                        </h1>
                    </div>
                </div>

                {/* FAQs Section */}
                <div className="w-full mt-12 lg:mt-16">
                    {/* Simplified gradient border effect */}
                    <div className="p-1 bg-gradient-to-b from-[#101a4b] to-transparent rounded-3xl">
                        <div className="bg-white rounded-[22px] p-6 md:p-10">
                            {faqs.map((faq, index) => (
                                <div key={index} className="w-full">
                                    <div
                                        className="flex items-center justify-between w-full hover:cursor-pointer py-4"
                                        onClick={() => toggleFAQ(index)}
                                    >
                                        <h3 className="capitalize font-semibold text-lg md:text-xl text-[#101a4b] pr-4">{faq.question}</h3>
                                        {activeFAQ === index ?
                                            <FontAwesomeIcon icon={faMinus} className="text-xl text-purple-600 flex-shrink-0" /> :
                                            <FontAwesomeIcon icon={faPlus} className="text-xl text-gray-500 flex-shrink-0" />}
                                    </div>
                                    {/* The answer panel with smooth transition */}
                                    <div className={`grid transition-all duration-500 ease-in-out ${activeFAQ === index ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                                        <div className="overflow-hidden">
                                            <p className="text-gray-600 text-base pb-4">{faq.answer}</p>
                                        </div>
                                    </div>

                                    {/* Horizontal divider, not shown for the last item */}
                                    {index < faqs.length - 1 && <div className="w-full h-[1px] bg-gray-200"></div>}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Faq;