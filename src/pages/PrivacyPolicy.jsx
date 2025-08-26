import React from "react";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";

const PrivacyPolicyPage = () => {
    return (
        <>
            <div className="flex flex-col items-center justify-center font-poppins">
                {/* Hero Section */}
                <div className="w-full bg-gradient-to-b from-[#101a4b] to-purple-400">
                    <div className="px-6 sm:px-10 lg:px-28 py-4">
                        <Header />
                    </div>
                    <div className="flex flex-col items-center justify-center text-center px-6 sm:px-10 lg:px-28 pb-16">
                        <h1 className="uppercase font-lato text-sm sm:text-base text-white">Legal Information</h1>
                        <h2 className="text-3xl sm:text-5xl font-semibold font-lato tracking-wide leading-tight text-white mt-3">
                            Privacy Policy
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
                            Welcome to our website. Your privacy is critically important to us. This Privacy Policy document outlines the types of personal information that is received and collected by us and how it is used.
                        </p>

                        <div className="space-y-8">
                            {/* Section 1: Information We Collect */}
                            <div>
                                <h3 className="text-2xl font-bold text-[#101a4b] mb-4">1. Information We Collect</h3>
                                <p className="mb-4">We collect information in the following ways:</p>
                                <ul className="list-disc list-inside space-y-2">
                                    <li>
                                        <strong>Information you provide to us directly:</strong> This includes personal information you provide when you fill out our "Get Started" contact form, request a brochure, or otherwise communicate with us. This information may include your name, email address, phone number, company name, and any details you provide about your project.
                                    </li>
                                    <li>
                                        <strong>Information we collect automatically:</strong> When you visit our website, we may collect certain information automatically from your device. This may include your IP address, browser type, operating system, referring URLs, and information about your usage of our site. This data is collected using cookies and similar tracking technologies.
                                    </li>
                                </ul>
                            </div>

                            {/* Section 2: How We Use Your Information */}
                            <div>
                                <h3 className="text-2xl font-bold text-[#101a4b] mb-4">2. How We Use Your Information</h3>
                                <p className="mb-4">We use the information we collect for various purposes, including:</p>
                                <ul className="list-disc list-inside space-y-2">
                                    <li>To respond to your inquiries and provide you with the information or services you have requested.</li>
                                    <li>To communicate with you about your project or our services.</li>
                                    <li>To send you marketing materials, such as our brochure, if you have opted-in to receive them.</li>
                                    <li>To improve our website, services, and user experience.</li>
                                    <li>To maintain the security and integrity of our website.</li>
                                </ul>
                            </div>

                            {/* Section 3: Data Security */}
                            <div>
                                <h3 className="text-2xl font-bold text-[#101a4b] mb-4">3. Data Security</h3>
                                <p>
                                    We take the security of your data seriously and implement appropriate technical and organizational measures to protect it against unauthorized access, alteration, disclosure, or destruction. However, please note that no method of transmission over the internet or electronic storage is 100% secure.
                                </p>
                            </div>

                            {/* Section 4: Cookies */}
                            <div>
                                <h3 className="text-2xl font-bold text-[#101a4b] mb-4">4. Cookies</h3>
                                <p>
                                    Our website uses "cookies" to enhance user experience. A cookie is a small file placed on your device. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, if you do not accept cookies, you may not be able to use some portions of our website.
                                </p>
                            </div>

                            {/* Section 5: Third-Party Links */}
                            <div>
                                <h3 className="text-2xl font-bold text-[#101a4b] mb-4">5. Third-Party Links</h3>
                                <p>
                                    Our portfolio and other pages may contain links to external websites that are not operated by us (e.g., links to live projects). If you click on a third-party link, you will be directed to that third party's site. We have no control over and assume no responsibility for the content, privacy policies, or practices of any third-party sites or services. We strongly advise you to review the Privacy Policy of every site you visit.
                                </p>
                            </div>

                            {/* Section 6: Your Rights */}
                            <div>
                                <h3 className="text-2xl font-bold text-[#101a4b] mb-4">6. Your Rights</h3>
                                <p>
                                    You have the right to access, update, or request deletion of your personal information. If you wish to exercise any of these rights, please contact us using the information below.
                                </p>
                            </div>

                            {/* Section 7: Changes to This Policy */}
                            <div>
                                <h3 className="text-2xl font-bold text-[#101a4b] mb-4">7. Changes to This Privacy Policy</h3>
                                <p>
                                    We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last Updated" date at the top. You are advised to review this Privacy Policy periodically for any changes.
                                </p>
                            </div>

                            {/* Section 8: Contact Us */}
                            <div>
                                <h3 className="text-2xl font-bold text-[#101a4b] mb-4">8. Contact Us</h3>
                                <p>
                                    If you have any questions about this Privacy Policy, please contact us at:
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

export default PrivacyPolicyPage;