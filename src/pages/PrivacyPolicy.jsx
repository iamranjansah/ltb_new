import React from "react";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import { CheckCircle2, ShieldCheck, Mail, ArrowRight } from "lucide-react";

const PrivacyPolicyPage = () => {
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
                        <h1 className="text-3xl sm:text-5xl font-semibold font-lato tracking-wide leading-tight">
                            Privacy Policy
                        </h1>
                        <p className="mt-4 text-base sm:text-lg text-purple-200">
                            Your trust and privacy are our priority.
                        </p>
                        <p className="mt-2 text-sm text-gray-300">
                            Last Updated: {lastUpdatedDate}
                        </p>
                    </div>
                </div>

                {/* Policy Content Section */}
                <div className="w-full bg-white px-6 sm:px-10 lg:px-28 py-24">
                    <div className="max-w-4xl mx-auto text-gray-700">
                        {/* Introduction */}
                        <div className="mb-12">
                            <h2 className="text-3xl font-bold font-lato text-[#101a4b] mb-4">Introduction</h2>
                            <p className="text-lg leading-relaxed">
                                At Let's Team B, your privacy is our priority. We are a digital marketing agency offering services including Web Development, SEO, Video Editing, Graphic Designing, and Meta & Google Ads. This Privacy Policy explains how we collect, use, disclose, and protect your information when you interact with our website or our services.
                            </p>
                        </div>

                        <div className="space-y-10">
                            {/* Information We Collect */}
                            <div>
                                <h3 className="text-2xl font-bold text-[#101a4b] mb-4">Information We Collect</h3>
                                <div className="space-y-6">
                                    <div>
                                        <h4 className="font-semibold text-lg text-gray-800 mb-3">Personal Data</h4>
                                        <p className="mb-4">When you engage with us, we may collect the following personal information:</p>
                                        <ul className="space-y-2">
                                            {['Full Name', 'Email Address', 'Phone Number', 'Business Name', 'Location and IP Address', 'Service Interests (e.g., SEO, Web Development)', 'Messages from inquiry/contact forms', 'Scheduling Information via Calendly (name, email, and meeting details)'].map(item => (
                                                <li key={item} className="flex items-start">
                                                    <CheckCircle2 className="h-5 w-5 text-purple-500 mr-3 mt-1 flex-shrink-0" />
                                                    <span>{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-lg text-gray-800 mb-3">Non-Personal Data</h4>
                                        <p className="mb-4">We may automatically collect technical information to improve our services, including:</p>
                                        <ul className="space-y-2">
                                            {['Browser type and version', 'Device type and operating system', 'Pages visited on our website', 'Time spent on each page', 'Referring and exit pages', 'Date and time of visit', 'Cookies and similar tracking technologies'].map(item => (
                                                <li key={item} className="flex items-start">
                                                    <CheckCircle2 className="h-5 w-5 text-purple-500 mr-3 mt-1 flex-shrink-0" />
                                                    <span>{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>

                            {/* How We Use Your Information */}
                            <div>
                                <h3 className="text-2xl font-bold text-[#101a4b] mb-4">How We Use Your Information</h3>
                                <p className="mb-4">We use the information we collect for the following purposes:</p>
                                <ul className="space-y-2">
                                    {['Deliver and enhance our services', 'Respond to inquiries and consultations', 'Send service updates, offers, and newsletters (with your consent)', 'Process transactions and manage billing (where applicable)', 'Perform analytics to improve user experience and website performance', 'Ensure security, fraud prevention, and legal compliance'].map(item => (
                                        <li key={item} className="flex items-start">
                                            <CheckCircle2 className="h-5 w-5 text-purple-500 mr-3 mt-1 flex-shrink-0" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* === UPDATED SECTION === */}
                            {/* Sharing Your Information */}
                            <div>
                                <h3 className="text-2xl font-bold text-[#101a4b] mb-4">Sharing Your Information</h3>
                                <p className="mb-4">We do not sell your personal information. To provide our services effectively, we may share your data with the following categories of trusted third parties:</p>
                                <ul className="space-y-4">
                                    <li className="flex items-start">
                                        <ArrowRight className="h-5 w-5 text-purple-500 mr-3 mt-1 flex-shrink-0" />
                                        <div>
                                            <strong className="text-gray-800">Scheduling Tools:</strong> We use Calendly to schedule meetings and consultations. When you book an appointment, your personal data is provided directly to Calendly under their privacy policy. We encourage you to review <a href="https://calendly.com/privacy" target="_blank" rel="noopener noreferrer" className="text-purple-600 font-medium hover:underline">Calendly's privacy policy</a>.
                                        </div>
                                    </li>
                                    <li className="flex items-start">
                                        <ArrowRight className="h-5 w-5 text-purple-500 mr-3 mt-1 flex-shrink-0" />
                                        <div>
                                            <strong className="text-gray-800">Service Providers:</strong> We may share data with third-party vendors and other service providers that perform services on our behalf, such as CRM tools, payment processors, or cloud hosting services.
                                        </div>
                                    </li>
                                    <li className="flex items-start">
                                        <ArrowRight className="h-5 w-5 text-purple-500 mr-3 mt-1 flex-shrink-0" />
                                        <div>
                                            <strong className="text-gray-800">Legal Authorities:</strong> We may disclose your information if required to do so by law or in response to a valid legal process.
                                        </div>
                                    </li>
                                    <li className="flex items-start">
                                        <ArrowRight className="h-5 w-5 text-purple-500 mr-3 mt-1 flex-shrink-0" />
                                        <div>
                                            <strong className="text-gray-800">Business Partners:</strong> We may share information with collaborators, but only with your explicit prior consent.
                                        </div>
                                    </li>
                                </ul>
                            </div>

                            {/* Data Security */}
                            <div>
                                <h3 className="text-2xl font-bold text-[#101a4b] mb-4">Data Security</h3>
                                <p className="mb-4">We take your data seriously and implement robust security measures to protect it, including:</p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {['SSL Encryption', 'Secure Servers and Firewalls', 'Access Control Systems', 'Regular Security Monitoring'].map(item => (
                                        <div key={item} className="flex items-center bg-gray-50 p-4 rounded-lg border border-gray-200">
                                            <ShieldCheck className="h-6 w-6 text-green-600 mr-4 flex-shrink-0" />
                                            <span className="font-medium text-gray-800">{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Your Rights */}
                            <div>
                                <h3 className="text-2xl font-bold text-[#101a4b] mb-4">Your Rights</h3>
                                <p className="mb-4">You have the right to control your personal data. To exercise any of the rights below, please email us at <a href="mailto:letsteamb@gmail.com" className="text-purple-600 font-medium hover:underline">letsteamb@gmail.com</a>.</p>
                                <ul className="space-y-2">
                                    {['Access the personal data we hold about you', 'Correct or update inaccurate or incomplete data', 'Request deletion of your data ("Right to be Forgotten")', 'Withdraw consent to data processing at any time', 'Object to specific uses of your data (e.g., marketing communications)'].map(item => (
                                        <li key={item} className="flex items-start">
                                            <CheckCircle2 className="h-5 w-5 text-purple-500 mr-3 mt-1 flex-shrink-0" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Other Sections */}
                            <div className="space-y-6 pt-6 border-t border-gray-200">
                                <div>
                                    <h4 className="font-semibold text-lg text-gray-800 mb-2">Cookies Policy</h4>
                                    <p>We use cookies to understand website traffic, enhance your browsing experience, and maintain functionality. You can manage or disable cookies through your browser settings.</p>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-lg text-gray-800 mb-2">Children's Privacy</h4>
                                    <p>Our services are not intended for children under the age of 13. We do not knowingly collect personal information from minors. If we discover that a child has provided us with personal data, we will delete it immediately.</p>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-lg text-gray-800 mb-2">Policy Updates</h4>
                                    <p>We may update this Privacy Policy from time to time. Any changes will be posted on this page with the updated effective date. We recommend reviewing this page periodically.</p>
                                </div>
                            </div>

                            {/* Contact Us */}
                            <div className="mt-12 p-6 bg-purple-50 border border-purple-200 rounded-lg text-center">
                                <h3 className="text-2xl font-bold text-[#101a4b] mb-2">Questions or Concerns?</h3>
                                <p className="mb-4">Contact us anytime — we're here to help protect your privacy.</p>
                                <a href="mailto:letsteamb@gmail.com" className="inline-flex items-center justify-center px-5 py-3 bg-purple-600 text-white font-medium rounded-lg hover:bg-purple-700 transition-colors">
                                    <Mail className="h-5 w-5 mr-2" />
                                    Email Us
                                </a>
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