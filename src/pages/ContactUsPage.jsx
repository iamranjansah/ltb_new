import React, { useState } from 'react'; // Added useState
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPhone, faEnvelope, faMapMarkerAlt, faPaperPlane } from '@fortawesome/free-solid-svg-icons';
import { faLinkedin, faInstagram, faFacebook, faXTwitter } from '@fortawesome/free-brands-svg-icons';
import seoConfig from "@/seo/seoConfig.js";
import {Helmet} from "react-helmet";

const ContactUsPage = () => {
    const seo = seoConfig.contact;

    // --- START: Form logic from PopupForm ---
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
    });

    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.id]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        const url = "https://script.google.com/macros/s/AKfycbwGbomucNWvVhF6-Y8E80U6AuWmeIrcioKL4S46QtSmrtq_k3l0-FyornXvwYzmfbP0sA/exec";

        try {
            const params = new URLSearchParams();
            params.append('name', formData.name);
            params.append('email', formData.email);
            params.append('phone', formData.phone);
            // The message can combine subject and message for clarity in the spreadsheet
            params.append('message', `Subject: ${formData.subject}\n\nMessage: ${formData.message}`);
            params.append('service', 'Contact Page Enquiry'); // Hardcoded for this page

            const response = await fetch(url, {
                method: "POST",
                headers: { "Content-Type": "application/x-www-form-urlencoded" },
                body: params.toString()
            });

            // Basic response handling, can be customized as in your PopupForm
            if (response.ok) {
                setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
                alert('Form submitted successfully! We will get back to you shortly.');
            } else {
                throw new Error('Form submission failed.');
            }
        } catch (error) {
            console.error("Submission Error:", error);
            alert('An error occurred: ' + error.message);
        }

        setIsSubmitting(false);
    };

    const contactDetails = [
        {
            icon: faMapMarkerAlt,
            title: "Our Office",
            detail: "Jagatipota, Kolkata, West Bengal - 700099",
            link: "#"
        },
        {
            icon: faEnvelope,
            title: "Email Us",
            detail: "hello@letsteamb.com",
            link: "mailto:hello@letsteamb.com"
        },
        {
            icon: faPhone,
            title: "Call Us",
            detail: "+91 80848 87770",
            link: "tel:+918084887770"
        }
    ];

    const socialLinks = [
        { icon: faFacebook, link: "https://www.facebook.com/letsteamb" },
        { icon: faXTwitter, link: "https://www.x.com/letsteamb" },
        { icon: faLinkedin, link: "https://www.linkedin.com/company/letsteamb" },
        { icon: faInstagram, link: "https://www.instagram.com/letsteamb" },
    ];

    return (
        <>
            <Helmet>
                <title>{seo.title}</title>
                <meta name="description" content={seo.description} />
                <meta name="keywords" content={seo.keywords} />
                <link rel="canonical" href={seo.canonical} />
            </Helmet>

            <div className="flex flex-col items-center justify-center font-poppins bg-white">
                {/* Hero Section */}
                <div className="w-full bg-gradient-to-b from-[#101a4b] to-purple-400">
                    <div className="px-6 sm:px-10 lg:px-28 py-4">
                        <Header />
                    </div>
                    <div className="flex flex-col items-center text-center justify-center px-6 sm:px-10 lg:px-28 pt-12 pb-24">
                        <h1 className="text-4xl sm:text-6xl font-bold font-lato tracking-wide text-white">
                            Get in Touch
                        </h1>
                        <p className="text-white/90 mt-6 text-base sm:text-lg max-w-2xl">
                            We're here to help and answer any question you might have. Whether you have a project idea or just want to say hello, we look forward to hearing from you.
                        </p>
                    </div>
                </div>

                {/* Contact Section */}
                <div className="w-full bg-[#f9f9fb] px-6 sm:px-10 lg:px-20 py-24">
                    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">

                        {/* Card 1: Contact Details */}
                        <div className="bg-white rounded-2xl shadow-lg p-8 lg:p-12 flex flex-col">
                            <h2 className="text-3xl font-bold text-[#101a4b] mb-6">Contact Information</h2>
                            <p className="text-gray-600 mb-8">
                                Fill up the form and our team will get back to you within 24 hours. Alternatively, you can reach us through any of the channels below.
                            </p>

                            <div className="space-y-6">
                                {contactDetails.map((item, index) => (
                                    <a key={index} href={item.link} target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 group">
                                        <div className="flex-shrink-0 w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                                            <FontAwesomeIcon icon={item.icon} className="text-purple-600 text-xl" />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-lg text-gray-800">{item.title}</h3>
                                            <p className="text-gray-600 group-hover:text-purple-600 transition-colors">{item.detail}</p>
                                        </div>
                                    </a>
                                ))}
                            </div>

                            <div className="mt-auto pt-10">
                                <h3 className="font-semibold text-lg text-gray-800 mb-4">Follow Us</h3>
                                <div className="flex items-center gap-4">
                                    {socialLinks.map((social, index) => (
                                        <a key={index} href={social.link} className="w-10 h-10 flex items-center justify-center bg-gray-100 rounded-full text-gray-600 hover:bg-purple-600 hover:text-white transition-all duration-300">
                                            <FontAwesomeIcon icon={social.icon} />
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Card 2: Contact Form (Now Functional) */}
                        <div className="bg-white rounded-2xl shadow-lg p-8 lg:p-12">
                            <h2 className="text-3xl font-bold text-[#101a4b] mb-8">Send Us a Message</h2>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <div>
                                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                                        <input type="text" id="name" value={formData.name} onChange={handleChange} required className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 transition" placeholder="John Doe" />
                                    </div>
                                    <div>
                                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                                        <input type="email" id="email" value={formData.email} onChange={handleChange} required className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 transition" placeholder="you@example.com" />
                                    </div>
                                </div>
                                <div>
                                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                                    <input type="tel" id="phone" value={formData.phone} onChange={handleChange} required className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 transition" placeholder="+91 12345 67890" />
                                </div>
                                <div>
                                    <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                                    <input type="text" id="subject" value={formData.subject} onChange={handleChange} required className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 transition" placeholder="Regarding Web Development..." />
                                </div>
                                <div>
                                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Your Message</label>
                                    <textarea id="message" rows="5" value={formData.message} onChange={handleChange} required className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 transition" placeholder="Hi there, I would like to..."></textarea>
                                </div>
                                <div>
                                    <button type="submit" disabled={isSubmitting} className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-[#101a4b] to-purple-600 text-white rounded-lg font-medium hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed">
                                        {isSubmitting ? 'Sending...' : (
                                            <>
                                                <FontAwesomeIcon icon={faPaperPlane} />
                                                Send Message
                                            </>
                                        )}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
};

export default ContactUsPage;