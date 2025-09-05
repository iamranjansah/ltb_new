import React, { useState } from 'react';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBolt, faTrophy, faStar, faUserCheck, faPaperPlane, faBriefcase, faFileArrowUp } from '@fortawesome/free-solid-svg-icons';
import seoConfig from "@/seo/seoConfig.js";
import { Helmet } from "react-helmet";

const HiringPage = () => {
    const seo = seoConfig.hiring;

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        role: "",
        message: "",
    });
    const [resume, setResume] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e) => setFormData({ ...formData, [e.target.id]: e.target.value });
    const handleFileChange = (e) => setResume(e.target.files?.[0] ?? null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const payload = new FormData();
            payload.append("name", formData.name);
            payload.append("email", formData.email);
            payload.append("phone", formData.phone);
            payload.append("role", formData.role);
            payload.append("message", formData.message);
            payload.append("service", "Hiring Application");
            if (resume) payload.append("resume", resume); // <-- file

            console.log(payload);

            const response = await fetch("https://script.google.com/macros/s/AKfycbzlxJoGDa6LKPKYskWq49e08IrW6oZhWkyqvY8oHV3U-7dcoCELQCb9GKON3QXLNaoD/exec", {
                method: "POST",
                body: payload, // no Content-Type header; browser sets multipart boundary
            });

            const result = await response.json();

            if (response.ok && result?.result === "success") {
                alert("Application submitted successfully! 🎉");
                setFormData({ name: "", email: "", phone: "", role: "", message: "" });
                setResume(null);
            } else {
                throw new Error(result?.message || "Form submission failed.");
            }
        } catch (err) {
            console.error("Submission Error:", err);
            alert("An error occurred: " + err.message);
        } finally {
            setIsSubmitting(false);
        }
    };

    const perks = [
        { icon: faBolt, title: "Fast Growth", text: "Level up quickly with hands-on client work." },
        { icon: faTrophy, title: "Real Impact", text: "Build campaigns that move the needle." },
        { icon: faStar, title: "Creative Freedom", text: "Pitch ideas, own outcomes, shine bright." },
        { icon: faUserCheck, title: "Supportive Team", text: "Collaborate with people who’ve got your back." },
    ];

    const roles = ["SEO Specialist", "Google Ads Specialist", "Web Developer", "Graphic Designer", "Video Editor"];

    return (
        <>
            <Helmet>
                <title>{seo.title}</title>
                <meta name="description" content={seo.description} />
                <meta name="keywords" content={seo.keywords} />
                <link rel="canonical" href={seo.canonical} />
            </Helmet>

            <div className="flex flex-col items-center justify-center font-poppins bg-white">
                {/* Hero Section (same pattern as Contact page) */}
                <div className="w-full bg-gradient-to-b from-[#101a4b] to-purple-400">
                    <div className="px-6 sm:px-10 lg:px-28 py-4">
                        <Header />
                    </div>
                    <div className="flex flex-col items-center text-center justify-center px-6 sm:px-10 lg:px-28 pt-12 pb-24">
                        <h1 className="text-4xl sm:text-6xl font-bold font-lato tracking-wide text-white">
                            Join Let’s TeamB
                        </h1>
                        <p className="text-white/90 mt-6 text-base sm:text-lg max-w-2xl">
                            We’re hiring passionate doers and problem-solvers. Apply now, upload your resume, and let’s build impact together.
                        </p>
                    </div>
                </div>

                {/* Two-Column Section (mirrors Contact layout) */}
                <div className="w-full bg-[#f9f9fb] px-6 sm:px-10 lg:px-20 py-24">
                    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">

                        {/* Card 1: Catchy Text / Perks / Roles */}
                        <div className="bg-white rounded-2xl shadow-lg p-8 lg:p-12 flex flex-col">
                            <h2 className="text-3xl font-bold text-[#101a4b] mb-6">Why Join Us?</h2>
                            <p className="text-gray-600 mb-8">
                                At Let’s TeamB, you’ll learn fast, ship real work, and grow with a team that values initiative and creativity.
                            </p>

                            <div className="space-y-6">
                                {perks.map((p, i) => (
                                    <div key={i} className="flex items-start gap-4 group">
                                        <div className="flex-shrink-0 w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                                            <FontAwesomeIcon icon={p.icon} className="text-purple-600 text-xl" />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-lg text-gray-800">{p.title}</h3>
                                            <p className="text-gray-600 group-hover:text-purple-600 transition-colors">{p.text}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-auto pt-10">
                                <h3 className="font-semibold text-lg text-gray-800 mb-4">We’re hiring for</h3>
                                <div className="flex flex-wrap gap-3">
                                    {roles.map((r) => (
                                        <span key={r} className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-full text-gray-700">
                      <FontAwesomeIcon icon={faBriefcase} />
                                            {r}
                    </span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Card 2: Application Form (with Resume Upload) */}
                        <div className="bg-white rounded-2xl shadow-lg p-8 lg:p-12">
                            <h2 className="text-3xl font-bold text-[#101a4b] mb-8">Apply Now</h2>
                            <form onSubmit={handleSubmit} className="space-y-6" encType="multipart/form-data">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <div>
                                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                                        <input
                                            type="text"
                                            id="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 transition"
                                            placeholder="John Doe"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                                        <input
                                            type="email"
                                            id="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 transition"
                                            placeholder="you@example.com"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        required
                                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 transition"
                                        placeholder="+91 12345 67890"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-2">Role Applying For</label>
                                    <select
                                        id="role"
                                        value={formData.role}
                                        onChange={handleChange}
                                        required
                                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 transition"
                                    >
                                        <option value="">-- Select a Role --</option>
                                        {roles.map((r, i) => (
                                            <option key={i} value={r}>{r}</option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Cover Message</label>
                                    <textarea
                                        id="message"
                                        rows="4"
                                        value={formData.message}
                                        onChange={handleChange}
                                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 transition"
                                        placeholder="Tell us why you’d be a great fit..."
                                    ></textarea>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Upload Resume (PDF/DOC)
                                    </label>
                                    <div className="flex items-center gap-3">
                                        <label className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-lg border border-gray-300 cursor-pointer hover:bg-gray-200 transition">
                                            <FontAwesomeIcon icon={faFileArrowUp} />
                                            <span>Choose file</span>
                                            <input
                                                type="file"
                                                name="resume"
                                                accept=".pdf,.doc,.docx"
                                                onChange={handleFileChange}
                                                required
                                                className="hidden"
                                            />
                                        </label>
                                        <span className="text-sm text-gray-600 truncate max-w-[60%]">
                                          {resume ? resume.name : "No file chosen"}
                                        </span>
                                    </div>
                                    <p className="text-xs text-gray-500 mt-1">Max 10 MB. Accepted: .pdf, .doc, .docx</p>
                                </div>

                                <div>
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-[#101a4b] to-purple-600 text-white rounded-lg font-medium hover:shadow-lg hover:cursor-pointer transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {isSubmitting ? 'Submitting...' : (
                                            <>
                                                <FontAwesomeIcon icon={faPaperPlane} />
                                                Submit Application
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

export default HiringPage;
