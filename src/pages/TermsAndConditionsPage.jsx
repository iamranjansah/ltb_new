import React from "react";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";

const TermsAndConditionsPage = () => {
    return (
        <>
            <div className="flex flex-col items-center justify-center font-poppins">
                {/* Hero Section */}
                <div className="w-full bg-gradient-to-b from-[#101a4b] to-purple-400">
                    <div className="px-6 sm:px-10 lg:px-28 py-4">
                        <Header />
                    </div>
                    <div className="flex flex-col items-center justify-center text-center px-6 sm:px-10 lg:px-28 pb-16">
                        <h1 className="uppercase font-lato text-sm sm:text-base text-white">Legal Framework</h1>
                        <h2 className="text-3xl sm:text-5xl font-semibold font-lato tracking-wide leading-tight text-white mt-3">
                            Terms and Conditions
                        </h2>
                        <p className="text-white mt-4 text-base sm:text-lg">
                            Last Updated: August 26, 2025
                        </p>
                    </div>
                </div>

                {/* Policy Content Section */}
                <div className="w-full bg-white px-6 sm:px-10 lg:px-28 py-24">
                    <div className="max-w-4xl mx-auto text-gray-700">
                        <p className="text-lg mb-8">
                            Please read these Terms and Conditions ("Terms", "Terms and Conditions") carefully before using our website (the "Service") operated by [Your Company Name] ("us", "we", or "our"). Your access to and use of the Service is conditioned upon your acceptance of and compliance with these Terms.
                        </p>

                        <div className="space-y-8">
                            {/* Section 1: Agreement to Terms */}
                            <div>
                                <h3 className="text-2xl font-bold text-[#101a4b] mb-4">1. Agreement to Terms</h3>
                                <p>
                                    By accessing or using our website, you agree to be bound by these Terms. If you disagree with any part of the terms, then you may not access the Service. These terms apply to all visitors, users, and others who wish to access or use the Service.
                                </p>
                            </div>

                            {/* Section 2: Intellectual Property */}
                            <div>
                                <h3 className="text-2xl font-bold text-[#101a4b] mb-4">2. Intellectual Property</h3>
                                <p>
                                    The Service and its original content, including but not limited to text, graphics, logos, images, as well as the compilation thereof, and any software used on the site, is the property of [Your Company Name] or its suppliers and protected by copyright and other intellectual property laws. Our case studies and portfolio items are showcased for informational purposes and are the intellectual property of our respective clients, used with their permission. You agree not to reproduce, duplicate, copy, sell, resell or exploit any portion of the Service without express written permission from us.
                                </p>
                            </div>

                            {/* Section 3: Use License */}
                            <div>
                                <h3 className="text-2xl font-bold text-[#101a4b] mb-4">3. Use of Our Website</h3>
                                <p className="mb-4">You are granted a limited license to access and use the website for personal, non-commercial use. You must not:</p>
                                <ul className="list-disc list-inside space-y-2">
                                    <li>Use the website for any illegal purpose or in violation of any local, state, national, or international law.</li>
                                    <li>Attempt to gain unauthorized access to the website's computer systems or engage in any activity that disrupts, diminishes the quality of, interferes with the performance of, or impairs the functionality of the website.</li>
                                    <li>Use any data mining, robots, or similar data gathering or extraction methods.</li>
                                </ul>
                            </div>

                            {/* Section 4: Third-Party Links */}
                            <div>
                                <h3 className="text-2xl font-bold text-[#101a4b] mb-4">4. Links to Other Websites</h3>
                                <p>
                                    Our Service may contain links to third-party web sites or services that are not owned or controlled by us, such as links to our clients' live projects. We have no control over, and assume no responsibility for the content, privacy policies, or practices of any third-party websites. You acknowledge and agree that we shall not be responsible or liable, directly or indirectly, for any damage or loss caused by or in connection with the use of any such content or services available on or through any such websites.
                                </p>
                            </div>

                            {/* Section 5: Disclaimer of Warranties */}
                            <div>
                                <h3 className="text-2xl font-bold text-[#101a4b] mb-4">5. Disclaimer of Warranties</h3>
                                <p>
                                    The website is provided on an "AS IS" and "AS AVAILABLE" basis. We make no warranties, expressed or implied, regarding the operation of the website or the information, content, or materials included. Past results and portfolio items are not a guarantee of future performance or similar outcomes for your project.
                                </p>
                            </div>

                            {/* Section 6: Limitation of Liability */}
                            <div>
                                <h3 className="text-2xl font-bold text-[#101a4b] mb-4">6. Limitation of Liability</h3>
                                <p>
                                    In no event shall [Your Company Name], nor its directors, employees, partners, or agents, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the Service.
                                </p>
                            </div>

                            {/* Section 7: Governing Law */}
                            <div>
                                <h3 className="text-2xl font-bold text-[#101a4b] mb-4">7. Governing Law</h3>
                                <p>
                                    These Terms shall be governed and construed in accordance with the laws of India, without regard to its conflict of law provisions. Any disputes relating to these terms and conditions will be subject to the exclusive jurisdiction of the courts of [Your City, e.g., New Delhi], India.
                                </p>
                            </div>

                            {/* Section 8: Contact Us */}
                            <div>
                                <h3 className="text-2xl font-bold text-[#101a4b] mb-4">8. Contact Us</h3>
                                <p>
                                    If you have any questions about these Terms, please contact us at:
                                </p>
                                <p className="mt-2 font-semibold text-purple-600">
                                    <a href="mailto:letsteamb@gmail.com" className="hover:underline">
                                        letsteamb@gmail.com
                                    </a>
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