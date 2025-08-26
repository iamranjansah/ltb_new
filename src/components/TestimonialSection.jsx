import React from "react";
import { FaStar } from "react-icons/fa";

const reviews = [
    {
        id: 1,
        author: "Holistic Jeevandhara Foundation",
        rating: 5,
        customerReview: "The creativity and attention to detail were outstanding. The response exceeded all expectations!",
    },
    {
        id: 2,
        author: "Anant Industries",
        rating: 5,
        customerReview: "They built a professional eCommerce site that our team can actually manage. The difference is night and day.",
    },
    {
        id: 3,
        author: "Salveza Pharmaceuticals Pvt Ltd",
        rating: 5,
        customerReview: "They delivered a clean, professional logo that perfectly communicates the trust and expertise our brand stands for.",
    },
    {
        id: 4,
        author: "Infinity",
        rating: 5,
        customerReview: "The posters were creative and on-brand, and the ad campaigns brought us real engagement. Fantastic execution!",
    },
    {
        id: 5,
        author: "Shri Kuber Jewellers",
        rating: 5,
        customerReview: "They designed a beautiful website for our store that truly reflects our brand. Our customers love the new look!",
    },
];

const TestimonialSection = () => {
    return (
        <section className="w-full bg-gradient-to-b from-[#101a4b] to-purple-400 py-24 px-6 sm:px-10 lg:px-20">
            <div className="max-w-7xl mx-auto text-center mb-16">
                <h2 className="text-4xl sm:text-5xl font-bold text-white">
                    What Our Clients Say
                </h2>
                <p className="text-white/80 text-base sm:text-lg mt-4 max-w-2xl mx-auto">
                    Hear from some of our happy clients who trusted us to bring their ideas to life.
                </p>
            </div>

            {/* Scrollable container */}
            <div className="overflow-x-auto scrollbar-hide py-5">
                <div className="flex gap-6 snap-x snap-mandatory">
                    {reviews.map((review) => (
                        <div
                            key={review.id}
                            className="w-[300px] sm:w-[350px] lg:w-[380px] bg-white/10 backdrop-blur-md rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-shadow duration-300 snap-center flex-shrink-0 text-center"
                        >
                            <h4 className="text-white font-semibold mb-2">
                                {review.author}
                            </h4>
                            <div className="flex justify-center mb-4">
                                {Array.from({ length: 5 }, (_, i) => (
                                    <FaStar
                                        key={i}
                                        size={20}
                                        className={i < review.rating ? "text-yellow-400" : "text-white/40"}
                                    />
                                ))}
                            </div>
                            <p className="text-white/80 text-sm">
                                {review.customerReview}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TestimonialSection;
