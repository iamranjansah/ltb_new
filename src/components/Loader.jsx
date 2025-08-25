import React, { useState, useEffect } from 'react';
import '../../src/Loader.css'; // Import your custom CSS file for additional styling

const Loader = () => {
    const [progress, setProgress] = useState(0);
    const [isVisible, setIsVisible] = useState(true);

    // Sample portfolio images - replace with your actual portfolio images
    const portfolioImages = [
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop",
        "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400&h=300&fit=crop",
        "https://images.unsplash.com/photo-1554774853-719586f82d77?w=400&h=300&fit=crop",
        "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=300&fit=crop",
        "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=400&h=300&fit=crop",
        "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=300&fit=crop"
    ];

    useEffect(() => {
        const timer = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(timer);
                    setTimeout(() => setIsVisible(false), 500);
                    return 100;
                }
                return prev + 1;
            });
        }, 50);

        return () => clearInterval(timer);
    }, []);

    if (!isVisible) return null;

    return (
        <div className="fixed inset-0 z-50 bg-white flex flex-col items-center justify-center overflow-hidden loader-container">
            {/* Animated background grid */}
            <div className="absolute inset-0 opacity-10 background-grid">
                <div className="grid grid-cols-8 gap-1 h-full animate-pulse grid-container">
                    {Array.from({ length: 64 }).map((_, i) => (
                        <div
                            key={i}
                            className="bg-gradient-to-br from-blue-500 to-purple-600 grid-item"
                            style={{
                                animationDelay: `${i * 0.1}s`,
                                animationDuration: '3s'
                            }}
                        />
                    ))}
                </div>
            </div>

            {/* Logo Section */}
            <div className="mb-16 text-center logo-section">
                <div className="mb-4 animate-bounce">
                    <img
                        src="/logo%20(blue).png"
                        alt="Digital Agency Logo"
                        className="w-56 mx-auto object-contain logo-image filter drop-shadow-lg"
                    />
                </div>
                <p className="text-gray-500 text-base tracking-wide tagline">Creative Solutions & Innovation</p>
            </div>

            {/* Progress Bar */}
            <div className="w-96 max-w-sm progress-container">
                <div className="flex justify-between items-center mb-3 progress-header">
                    <span className="text-gray-600 text-sm font-medium progress-label">Loading Experience</span>
                    <span className="text-gray-800 text-sm font-mono font-semibold progress-percentage">{progress}%</span>
                </div>
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden shadow-inner progress-bar-bg">
                    <div
                        className="h-full bg-gradient-to-r from-blue-500 via-purple-600 to-pink-500 transition-all duration-200 ease-out rounded-full progress-bar-fill"
                        style={{ width: `${progress}%` }}
                    />
                </div>
            </div>

            {/* Loading Text */}
            <div className="mt-8 text-center loading-text-container">
                <div className="flex items-center justify-center space-x-2 loading-text-content">
                    <span className="text-gray-600 text-sm font-medium loading-text">Preparing your digital experience</span>
                    <div className="flex space-x-1 loading-dots">
                        {[0, 1, 2].map((i) => (
                            <div
                                key={i}
                                className="w-1.5 h-1.5 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full animate-bounce loading-dot"
                                style={{
                                    animationDelay: `${i * 0.2}s`,
                                    animationDuration: '1.5s'
                                }}
                            />
                        ))}
                    </div>
                </div>
            </div>

            <style jsx>{`
                @keyframes fadeInUp {
                    from {
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
            `}</style>
        </div>
    );
};

export default Loader;