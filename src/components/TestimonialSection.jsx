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

            <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
                {reviews.map((review) => (
                    <div
                        key={review.id}
                        className="bg-white/10 backdrop-blur-md rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-shadow duration-300 text-center"
                    >
                        <h4 className="text-white font-semibold mb-2">{review.author}</h4>
                        <div className="flex justify-center mb-4">
                            {Array.from({ length: 5 }, (_, i) => (
                                <FaStar
                                    key={i}
                                    size={20}
                                    className={i < review.rating ? "text-yellow-400" : "text-white/40"}
                                />
                            ))}
                        </div>
                        <p className="text-white/80 text-sm">{review.customerReview}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default TestimonialSection;
