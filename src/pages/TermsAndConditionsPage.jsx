import React from "react";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import { CheckCircle2, ArrowRight } from "lucide-react";

const TermsAndConditionsPage = () => {
    const lastUpdatedDate = "August 26, 2025";

    return (
        <>
            <div className="font-poppins bg-white">
                {/* Hero Section */}
                <div className="w-full bg-gradient-to-b from-[#101a4b] to-purple-400 text-white">
                    <div className="px-6 sm:px-10 lg:px-28 py-4">
                        <Header />
                    </div>
                    <div className="flex flex-col items-center justify-center text-center px-6 sm:px-10 lg:px-28 pb-16 pt-8">
                        <h1 className="uppercase font-lato text-sm sm:text-base text-purple-200">
                            Legal Framework
                        </h1>
                        <h2 className="text-3xl sm:text-5xl font-semibold font-lato tracking-wide leading-tight text-white mt-3">
                            Terms and Conditions
                        </h2>
                        <p className="text-white mt-4 text-base sm:text-lg">
                            Last Updated: {lastUpdatedDate}
                        </p>
                    </div>
                </div>

                {/* Policy Content Section */}
                <div className="w-full bg-white px-6 sm:px-10 lg:px-28 py-24">
                    <div className="max-w-4xl mx-auto text-gray-700">
                        <p className="text-lg mb-8">
                            Please read these Terms and Conditions ("Terms", "Terms and Conditions") carefully before using our website (the "Service") operated by Let's Team B ("us", "we", or "our"). Your access to and use of the Service is conditioned upon your acceptance of and compliance with these Terms.
                        </p>

                        <div className="space-y-10">

                            {/* 1. Agreement to Terms */}
                            <div>
                                <h3 className="text-2xl font-bold text-[#101a4b] mb-4">1. Agreement to Terms</h3>
                                <p>
                                    By accessing or using our website, you agree to be bound by these Terms. If you disagree with any part of the terms, then you may not access the Service. These terms apply to all visitors, users, and others who wish to access or use the Service.
                                </p>
                            </div>

                            {/* 2. Intellectual Property */}
                            <div>
                                <h3 className="text-2xl font-bold text-[#101a4b] mb-4">2. Intellectual Property</h3>
                                <p>
                                    The Service and its original content, including but not limited to text, graphics, logos, images, and any software used on the site, is the property of Let's Team B or its suppliers and protected by copyright and other intellectual property laws. Our case studies and portfolio items are showcased for informational purposes and are the intellectual property of our respective clients, used with their permission. You agree not to reproduce, duplicate, copy, sell, resell or exploit any portion of the Service without express written permission from us.
                                </p>
                            </div>

                            {/* 3. Use of Our Website */}
                            <div>
                                <h3 className="text-2xl font-bold text-[#101a4b] mb-4">3. Use of Our Website</h3>
                                <p className="mb-4">You are granted a limited license to access and use the website for personal, non-commercial use. You must not:</p>
                                <ul className="space-y-2">
                                    {[
                                        "Use the website for any illegal purpose or in violation of any local, state, national, or international law.",
                                        "Attempt to gain unauthorized access to the website's computer systems or engage in any activity that disrupts or impairs the functionality of the website.",
                                        "Use any data mining, robots, or similar data gathering or extraction methods."
                                    ].map(item => (
                                        <li key={item} className="flex items-start">
                                            <CheckCircle2 className="h-5 w-5 text-purple-500 mr-3 mt-1 flex-shrink-0" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* 4. Third-Party Links */}
                            <div>
                                <h3 className="text-2xl font-bold text-[#101a4b] mb-4">4. Links to Other Websites</h3>
                                <p>
                                    Our Service may contain links to third-party websites or services that are not owned or controlled by us. We are not responsible for the content, privacy policies, or practices of third-party websites. You acknowledge that we shall not be liable for any damage or loss caused by or in connection with the use of any such third-party content or services.
                                </p>
                            </div>

                            {/* 5. Disclaimer of Warranties */}
                            <div>
                                <h3 className="text-2xl font-bold text-[#101a4b] mb-4">5. Disclaimer of Warranties</h3>
                                <p>
                                    The website is provided on an "AS IS" and "AS AVAILABLE" basis. We make no warranties, expressed or implied, regarding the operation of the website or the information, content, or materials included.
                                </p>
                            </div>

                            {/* 6. Limitation of Liability */}
                            <div>
                                <h3 className="text-2xl font-bold text-[#101a4b] mb-4">6. Limitation of Liability</h3>
                                <p>
                                    In no event shall Let's Team B, nor its directors, employees, partners, or agents, be liable for any indirect, incidental, special, consequential or punitive damages, including loss of profits or data, resulting from your access to or use of the Service.
                                </p>
                            </div>

                            {/* 7. Governing Law */}
                            <div>
                                <h3 className="text-2xl font-bold text-[#101a4b] mb-4">7. Governing Law</h3>
                                <p>
                                    These Terms shall be governed and construed in accordance with the laws of India, without regard to its conflict of law provisions. Any disputes will be subject to the exclusive jurisdiction of the courts of Kolkata, India.
                                </p>
                            </div>

                            {/* 8. Contact Us */}
                            <div>
                                <h3 className="text-2xl font-bold text-[#101a4b] mb-4">8. Contact Us</h3>
                                <p>
                                    If you have any questions about these Terms, please contact us at:
                                </p>
                                <p className="mt-2 font-semibold text-purple-600">
                                    <a href="mailto:letsteamb@gmail.com" className="hover:underline">letsteamb@gmail.com</a>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </>
    );
};

export default TermsAndConditionsPage;
