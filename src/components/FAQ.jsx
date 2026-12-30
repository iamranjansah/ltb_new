
import React, { useState } from 'react';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faAngleRight,
    faMinus,
    faPlus
} from "@fortawesome/free-solid-svg-icons";

const faqs = [
    {
        question: "How long does it take to see results from digital marketing campaigns?",
        answer:
            "The timeline depends on your chosen services and business goals. SEO generally takes 3–6 months or longer to show noticeable improvements. Google and Meta Ads can start generating traffic and leads within days of launching, while social media marketing and content strategies usually require consistent effort over several weeks or months."
    },
    {
        question: "Why should I choose Let'sTeamB as my digital marketing agency?",
        answer:
            "Let'sTeamB combines creativity, technology, and marketing strategies to help businesses strengthen their digital presence. From website development and SEO to paid advertising, graphic design, video editing, and UGC video creation, we provide multiple digital solutions under one roof. We are growing from Pune and work with businesses across India."
    },
    {
        question: "Do you offer website design and development services?",
        answer:
            "Yes! We design and develop responsive, user-friendly, and performance-focused websites. Our services include business websites, landing pages, eCommerce websites, custom web applications, website redesign, and ongoing website improvements. We focus on creating websites that represent your brand and support your business objectives."
    },
    {
        question: "How does SEO help my business grow online?",
        answer:
            "Search Engine Optimization (SEO) helps improve your website's visibility in search engine results. Our SEO approach can include keyword research, on-page SEO, technical SEO, content optimization, website performance improvements, and local SEO. The objective is to attract relevant organic traffic and improve your opportunities to generate leads."
    },
    {
        question: "Can you help my business rank in local search results in Pune?",
        answer:
            "Yes. We offer local SEO strategies to help businesses improve their visibility in location-based searches. This may include Google Business Profile optimization, local keyword targeting, business information consistency, location-specific website content, and local search optimization. We can also help businesses target relevant locations across India."
    },
    {
        question: "What services are included in Google and Meta Ads management?",
        answer:
            "Our advertising services can include campaign planning, audience research, keyword targeting, ad copywriting, creative coordination, campaign setup, conversion tracking, performance monitoring, and optimization. We work with Google Ads and Meta Ads platforms, including Facebook and Instagram advertising, based on your business objectives."
    },
    {
        question: "Do you offer social media marketing and management?",
        answer:
            "Yes. We help businesses build their social media presence through content planning, creative posts, reels, captions, profile optimization, and social media advertising. Depending on your requirements, we can create strategies for Instagram, Facebook, LinkedIn, and YouTube."
    },
    {
        question: "What is UGC video creation, and how can it help my brand?",
        answer:
            "UGC stands for User-Generated Content. UGC-style videos use an authentic, creator-led presentation to showcase products and services. We help create product demonstrations, unboxing videos, testimonials, promotional videos, and creator-style ad creatives that brands can use for social media marketing and advertising campaigns."
    },
    {
        question: "What is the difference between video editing and UGC video creation?",
        answer:
            "Video editing focuses on transforming existing footage into polished videos using cuts, transitions, subtitles, effects, and other enhancements. UGC video creation focuses on producing creator-style content such as product demonstrations, reviews, unboxing videos, and promotional presentations. Both services can support your social media and advertising strategy."
    },
    {
        question: "Can small businesses and startups afford your services?",
        answer:
            "Yes. We work with startups, small businesses, entrepreneurs, and growing brands. Our services and project scope can be discussed according to your requirements, business objectives, and available budget. Contact us to discuss a suitable solution for your business."
    },
    {
        question: "How do you track marketing performance and campaign results?",
        answer:
            "We use relevant performance metrics depending on the service. These may include website traffic, leads, conversions, click-through rate (CTR), cost per lead, advertising performance, engagement, and keyword rankings. Tracking and reporting requirements are discussed according to the project and campaign scope."
    },
    {
        question: "Do you provide support and maintenance after project delivery?",
        answer:
            "Yes. Depending on the project and agreed scope, we can provide ongoing website maintenance, technical updates, performance improvements, SEO support, advertising optimization, and other digital assistance to help your business maintain its online presence."
    },
    {
        question: "Where is Let'sTeamB located, and do you work with clients outside Pune?",
        answer:
            "Let'sTeamB is growing its business presence in Pune, Maharashtra, and serves businesses across India. We can collaborate remotely with clients from different cities and regions, making it easier to work together regardless of location."
    }
];

const Faq = () => {
    const [activeFAQ, setActiveFAQ] = useState(0);

    const toggleFAQ = (index) => {
        setActiveFAQ((current) => current === index ? null : index);
    };

    return (
        <section
            className="flex items-center justify-center bg-white py-16 lg:py-24 px-4 sm:px-6 lg:px-8 font-poppins"
            aria-labelledby="faq-heading"
        >
            <div className="flex flex-col items-center justify-center w-full max-w-4xl mx-auto">

                {/* Section Heading */}
                <div className="flex flex-col items-center justify-center gap-4 w-full text-center">

                    <div className="px-6 py-1.5 bg-purple-200 text-purple-800 rounded-full font-lato text-sm">
                        FAQs
                    </div>

                    <h2
                        id="faq-heading"
                        className="font-lato text-3xl sm:text-4xl lg:text-5xl leading-tight font-semibold text-[#101a4b]"
                    >
                        <FontAwesomeIcon
                            icon={faAngleRight}
                            className="text-[#B589D6] mr-1"
                        />
                        Frequently Asked Questions
                    </h2>

                    <p className="text-gray-600 text-sm sm:text-base max-w-2xl leading-relaxed">
                        Have questions about our digital marketing and
                        technology services? Find answers to some of the
                        most common questions about working with Let'sTeamB.
                    </p>
                </div>

                {/* FAQ Accordion */}
                <div className="w-full mt-12 lg:mt-16">
                    <div className="p-1 bg-gradient-to-b from-[#101a4b] to-transparent rounded-3xl">
                        <div className="bg-white rounded-[22px] p-5 sm:p-7 md:p-10">

                            {faqs.map((faq, index) => {
                                const isOpen = activeFAQ === index;
                                const answerId = `faq-answer-${index}`;

                                return (
                                    <div key={index} className="w-full">

                                        {/* Question */}
                                        <button
                                            type="button"
                                            onClick={() => toggleFAQ(index)}
                                            aria-expanded={isOpen}
                                            aria-controls={answerId}
                                            className="flex items-center justify-between w-full text-left gap-4 py-5 group"
                                        >
                                            <h3 className="font-semibold text-base sm:text-lg md:text-xl text-[#101a4b] group-hover:text-purple-700 transition-colors">
                                                {faq.question}
                                            </h3>

                                            <span className="flex-shrink-0 w-9 h-9 rounded-full bg-purple-100 flex items-center justify-center">
                                                <FontAwesomeIcon
                                                    icon={isOpen ? faMinus : faPlus}
                                                    className="text-base text-purple-600"
                                                />
                                            </span>
                                        </button>

                                        {/* Answer */}
                                        <div
                                            id={answerId}
                                            aria-hidden={!isOpen}
                                            className={`grid transition-all duration-500 ease-in-out ${
                                                isOpen
                                                    ? 'grid-rows-[1fr] opacity-100'
                                                    : 'grid-rows-[0fr] opacity-0'
                                            }`}
                                        >
                                            <div className="overflow-hidden">
                                                <p className="text-gray-600 text-sm sm:text-base leading-relaxed pb-5 pr-2">
                                                    {faq.answer}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Divider */}
                                        {index < faqs.length - 1 && (
                                            <div className="w-full h-px bg-gray-200"></div>
                                        )}

                                    </div>
                                );
                            })}

                        </div>
                    </div>
                </div>

                {/* Bottom CTA */}
                <div className="text-center mt-10">
                    <p className="text-gray-600 text-sm sm:text-base">
                        Still have questions? Let's discuss your business goals.
                    </p>
                </div>

            </div>
        </section>
    );
};

export default Faq;
