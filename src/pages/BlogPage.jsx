import React from "react";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import { Share2 } from "lucide-react";

// Import JSON file
import blogPost from "../data/blogPosts.json";

const BlogPage = () => {
    const handleShare = (platform) => {
        const url = window.location.href;
        const title = blogPost.title;

        switch (platform) {
            case "twitter":
                window.open(
                    `https://twitter.com/intent/tweet?text=${encodeURIComponent(
                        title
                    )}&url=${encodeURIComponent(url)}`,
                    "_blank"
                );
                break;
            case "facebook":
                window.open(
                    `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                        url
                    )}`,
                    "_blank"
                );
                break;
            case "linkedin":
                window.open(
                    `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                        url
                    )}`,
                    "_blank"
                );
                break;
            default:
                navigator.clipboard.writeText(url);
                alert("Link copied to clipboard!");
        }
    };

    return (
        <>
            <div className="min-h-screen bg-white font-poppins">
                {/* Hero Section */}
                <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-b from-[#101a4b] to-purple-400"></div>
                    <div className="absolute inset-0 bg-black/20"></div>

                    <div className="relative z-10">
                        <div className="px-6 sm:px-10 lg:px-28 py-4">
                            <Header />
                        </div>

                        {/* Article Header */}
                        <div className="px-6 sm:px-10 lg:px-28 pb-20">
                            <div className="max-w-5xl mx-auto">
                                {/* Category Badge */}
                                <div className="inline-flex items-center gap-2 mb-6">
                                    <div className="w-2 h-2 bg-purple-300 rounded-full"></div>
                                    <span className="text-sm font-semibold text-purple-200 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
                                        {blogPost.category}
                                    </span>
                                </div>

                                <h1 className="text-4xl sm:text-6xl font-lato font-bold text-white leading-tight mb-8">
                                    {blogPost.title}
                                </h1>

                                <p className="text-xl sm:text-2xl text-white/90 mb-12 leading-relaxed font-light">
                                    {blogPost.excerpt}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Featured Blog Image */}
                <div className="px-6 sm:px-10 lg:px-28 -mt-10">
                    <div className="max-w-5xl mx-auto">
                        <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                            <img
                                src={blogPost.image}
                                alt={blogPost.title}
                                className="w-full h-[400px] sm:h-[500px] object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                        </div>
                    </div>
                </div>

                {/* Article Content */}
                <div className="relative -mt-10 z-20">
                    <div className="px-6 sm:px-10 lg:px-28 py-20">
                        <div className="max-w-5xl mx-auto">
                            <article className="lg:col-span-8">
                                <div className="bg-white rounded-2xl shadow-sm p-8 sm:p-12">
                                    {/* Introduction */}
                                    <p className="text-lg text-gray-700 leading-relaxed mb-10">
                                        {blogPost.content.introduction}
                                    </p>

                                    {/* Sections */}
                                    {blogPost.content.sections.map((section, idx) => (
                                        <div key={idx} className="mb-12">
                                            <h2 className="text-3xl font-bold text-[#101a4b] mb-4 border-b pb-2">
                                                {section.title}
                                            </h2>
                                            <p className="text-gray-700 leading-relaxed text-lg">
                                                {section.body}
                                            </p>
                                        </div>
                                    ))}

                                    {/* Conclusion */}
                                    <div className="mt-16 pt-8 border-t border-gray-100">
                                        <h3 className="text-2xl font-bold text-[#101a4b] mb-4">
                                            Final Thoughts
                                        </h3>
                                        <p className="text-lg text-gray-700 leading-relaxed">
                                            {blogPost.content.conclusion}
                                        </p>
                                    </div>

                                    {/* CTA Section */}
                                    <div className="mt-16 bg-gradient-to-r from-purple-100 via-blue-50 to-white border border-purple-200 rounded-2xl p-10 shadow-md flex flex-col md:flex-row items-center gap-8">
                                        {/* CTA Image */}
                                        <div className="w-full md:w-1/3">
                                            <img
                                                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=600&q=80"
                                                alt="Grow your business"
                                                className="rounded-xl shadow-md"
                                            />
                                        </div>

                                        {/* CTA Text */}
                                        <div className="w-full md:w-2/3 text-center md:text-left">
                                            <h3 className="text-2xl font-bold text-[#101a4b] mb-4">
                                                Ready to Grow Your Business?
                                            </h3>
                                            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                                                Let’s Team B helps startups and small businesses with{" "}
                                                <span className="font-semibold text-purple-700">SEO, Ads, Branding</span>{" "}
                                                and <span className="font-semibold text-purple-700">Content</span>.
                                                We’ll help you grow smart, grow fast, and grow online.
                                            </p>
                                            <a
                                                href="https://letsteamb.com"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-block px-6 py-3 bg-[#101a4b] text-white text-lg rounded-xl shadow hover:bg-purple-700 transition-all duration-300"
                                            >
                                                🚀 Let’s Get Started
                                            </a>
                                        </div>
                                    </div>


                                    {/* Tags */}
                                    <div className="mt-16 pt-8 border-t border-gray-100">
                                        <h4 className="text-lg font-semibold text-gray-800 mb-4">
                                            Related Topics
                                        </h4>
                                        <div className="flex flex-wrap gap-3">
                                            {blogPost.tags.map((tag, index) => (
                                                <span
                                                    key={index}
                                                    className="px-4 py-2 bg-gradient-to-r from-purple-50 to-blue-50 text-purple-700 text-sm font-medium rounded-full hover:shadow-md transition-all duration-300 cursor-pointer border border-purple-100"
                                                >
                          #{tag}
                        </span>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Engagement Actions */}
                                    <div className="mt-12 pt-8 border-t border-gray-100">
                                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                                            <div className="flex items-center gap-3">
                        <span className="text-gray-500 font-medium mr-2">
                          Share:
                        </span>
                                                {["twitter", "facebook", "linkedin"].map((platform) => (
                                                    <button
                                                        key={platform}
                                                        onClick={() => handleShare(platform)}
                                                        className="p-3 bg-gradient-to-r from-blue-50 to-purple-50 text-blue-600 rounded-xl hover:shadow-md transition-all duration-300 border border-blue-100"
                                                    >
                                                        <Share2 size={18} />
                                                    </button>
                                                ))}
                                                <button
                                                    onClick={() => handleShare("copy")}
                                                    className="p-3 bg-gray-50 text-gray-600 rounded-xl hover:shadow-md transition-all duration-300 border border-gray-100"
                                                >
                                                    <Share2 size={18} />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </article>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </>
    );
};

export default BlogPage;
