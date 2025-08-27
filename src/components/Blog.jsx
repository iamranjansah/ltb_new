import React from 'react';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {faAngleRight, faLocationArrow} from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";

// import blog JSON
import blogPost from "../data/blogPosts.json";
import {useCalendly} from "@/context/CalendlyContext.jsx";

const Blog = () => {
    const { openCalendlyPopup } = useCalendly();
    const blogPosts = [blogPost];

    return (
        <div className="flex flex-col items-center justify-center bg-[#f1f1f3] pt-16 lg:pt-24 font-poppins">
            <div className="flex flex-col w-full">
                {/* Section Header */}
                <div className="flex flex-col items-center justify-center gap-4 w-full px-4 sm:px-6 lg:px-8 mb-16 lg:mb-20 max-w-7xl mx-auto">
                    <div className="text-center px-6 py-1.5 bg-purple-200 text-purple-800 rounded-full font-lato text-sm">Blogs</div>
                    <div className="flex flex-col items-center gap-5 relative text-center">
                        <h1 className="font-lato text-3xl sm:text-4xl lg:text-5xl leading-tight font-semibold w-full lg:w-3/4 text-[#101a4b]">
                            <FontAwesomeIcon icon={faAngleRight} className="text-[#B589D6] mr-1" />
                            Our Latest News and Articles
                        </h1>
                    </div>

                    {/* Blog Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 mt-12 lg:mt-16 w-full">
                        {blogPosts.map((post, idx) => (
                            <Link
                                key={idx}
                                to={`/blog/${post.slug}`} className="flex flex-col gap-3 group"
                            >
                                {/* Blog Image */}
                                <div className="aspect-[4/3] rounded-2xl overflow-hidden w-full shadow-lg">
                                    <img
                                        src={post.image}
                                        alt={post.title}
                                        className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                                    />
                                </div>
                                <p className="text-gray-500 font-normal text-sm pt-2">
                                    {post.category} - {new Date(post.datePublished).toLocaleDateString()}
                                </p>
                                <div className="w-full h-[1px] bg-gray-200"></div>
                                <h2 className="font-lato text-xl font-bold text-[#101a4b] leading-snug">
                                    {post.title}
                                </h2>
                                <p className="text-gray-600 text-sm">{post.excerpt}</p>
                            </Link>
                        ))}
                    </div>
                </div>

                {/* CTA */}
                <div className="flex flex-col items-center justify-center bg-gradient-to-b from-[#101a4b] to-purple-400 w-full py-12 text-center text-white gap-6 px-4">
                    <h3 className="text-2xl sm:text-3xl md:text-4xl font-semibold">
                        Let’s Grow Together
                        <br />
                        Schedule Free Call Today !!
                    </h3>
                    <button
                        onClick={openCalendlyPopup}
                        className="rounded-full px-6 py-3 bg-gradient-to-tr from-purple-500 to-purple-300
                         text-white text-sm sm:text-base md:text-lg shadow-md
                         hover:opacity-90 transition-all duration-300 hover:cursor-pointer
                         flex items-center justify-center"
                    >
                        Free Consultation
                        <FontAwesomeIcon icon={faLocationArrow} className="ml-2" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Blog;
