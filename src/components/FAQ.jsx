import React, { useState } from 'react';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleRight, faMinus, faPlus } from "@fortawesome/free-solid-svg-icons";

const Faq = () => {
    // Setting the first FAQ as open by default. Use null for all to be closed initially.
    const [activeFAQ, setActiveFAQ] = useState(0);

    const faqs = [
        {
            question: "What is a digital agency?",
            answer:
                "A digital agency is a company that provides a comprehensive range of online marketing services to help businesses grow their presence and achieve their goals on the internet. Think of them as a strategic partner focused on all things digital, from your website and social media to your ranking on Google.",
        },
        {
            question: "What services does a digital agency typically offer?",
            answer:
                "A full-service digital agency usually offers a suite of services, including: Search Engine Optimization (SEO), Pay-Per-Click (PPC) Advertising, Social Media Marketing (SMM), Content Marketing, Web Design and Development, and Email Marketing.",
        },
        {
            question: "What are the benefits of hiring an agency over an in-house team?",
            answer:
                "Key benefits include access to a full team of experts for less than the cost of one new hire, savings on expensive marketing software subscriptions, scalability to grow your marketing efforts as needed, and gaining a fresh, outside perspective on your business strategy.",
        },
        {
            question: "How much does it cost to work with a digital agency?",
            answer:
                "Costs vary based on the services needed. Common pricing models include monthly retainers for ongoing work (often starting around ₹25,000 in India), fixed project-based fees for tasks like a website build, or hourly rates for consultation. Always ask for a detailed proposal first.",
        },
        {
            question: "What should I look for when choosing the right digital agency?",
            answer:
                "Look for an agency with proven results (ask for case studies), transparency in their process and pricing, clear communication, and a data-driven approach that focuses on measuring your return on investment (ROI). A good cultural fit is also essential.",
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