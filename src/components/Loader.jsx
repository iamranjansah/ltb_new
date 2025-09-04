import React, { useState, useEffect } from 'react';
import '../../src/Loader.css'; // Import your custom CSS file for additional styling

const Loader = () => {
    const [progress, setProgress] = useState(0);
    const [isVisible, setIsVisible] = useState(true);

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
            <div className="text-center logo-section">
                <div className="mb-4 animate-bounce">
                    <img
                        src="/logo(blue)-lets-teamb.webp"
                        alt="Digital Agency Logo"
                        className="w-56 mx-auto object-contain logo-image filter drop-shadow-lg"
                    />
                </div>
            </div>

            {/* Loading Text */}
            <div className="sm:mt-8 text-center loading-text-container">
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