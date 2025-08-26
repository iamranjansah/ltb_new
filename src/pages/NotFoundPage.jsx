import React from "react";
import { Link } from "react-router-dom";
import { FaHome } from "react-icons/fa";

const NotFound = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-[#101a4b] to-purple-400 text-white font-poppins px-6">

            {/* 404 Number */}
            <h1 className="text-8xl font-bold mb-4">404</h1>

            {/* Message */}
            <h2 className="text-2xl md:text-3xl font-semibold mb-2">
                Page Not Found
            </h2>
            <p className="text-white/80 mb-8 text-center max-w-md">
                Sorry, the page you are looking for doesn’t exist or has been moved.
            </p>

            {/* Back Home Button */}
            <Link
                to="/"
                className="flex items-center gap-2 bg-white text-[#101a4b] px-6 py-3 rounded-full font-medium shadow-lg hover:shadow-xl hover:scale-105 transition-transform duration-300"
            >
                <FaHome />
                Back to Home
            </Link>
        </div>
    );
};

export default NotFound;
