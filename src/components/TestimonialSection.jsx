
import React from "react";
import { FaStar, FaQuoteLeft } from "react-icons/fa";

const reviews = [
    {
        id: 1,
        author: "Holistic Jeevandhara Foundation",
        rating: 5,
        service: "Creative Design",
        customerReview:
            "The creativity and attention to detail were outstanding. The response exceeded all expectations!",
    },
    {
        id: 2,
        author: "Anant Industries",
        rating: 5,
        service: "Website Development",
        customerReview:
            "They built a professional eCommerce site that our team can actually manage. The difference is night and day.",
    },
    {
        id: 3,
        author: "Salveza Pharmaceuticals Pvt Ltd",
        rating: 5,
        service: "Logo & Branding",
        customerReview:
            "They delivered a clean, professional logo that perfectly communicates the trust and expertise our brand stands for.",
    },
    {
        id: 4,
        author: "Infinity",
        rating: 5,
        service: "Graphic Design & Ads",
        customerReview:
            "The posters were creative and on-brand, and the ad campaigns brought us real engagement. Fantastic execution!",
    },
    {
        id: 5,
        author: "Shri Kuber Jewellers",
        rating: 5,
        service: "Website Development",
        customerReview:
            "They designed a beautiful website for our store that truly reflects our brand. Our customers love the new look!",
    },
];

const TestimonialSection = () => {
    return (
        <section
            className="w-full bg-gradient-to-b from-[#101a4b] to-purple-400 py-20 lg:py-24 px-6 sm:px-10 lg:px-20 overflow-hidden"
            aria-labelledby="testimonial-heading"
        >
            <div className="max-w-7xl mx-auto">

                {/* Section Heading */}
                <div className="text-center mb-14 lg:mb-16">
                    <span className="inline-block px-5 py-2 rounded-full bg-white/10 text-purple-100 text-sm font-medium mb-5">
                        Client Testimonials
                    </span>

                    <h2
                        id="testimonial-heading"
                        className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white"
                    >
                        What Our Clients Say
                    </h2>

                    <p className="text-white/80 text-base sm:text-lg mt-5 max-w-2xl mx-auto leading-relaxed">
                        Great partnerships create great results. Here's what
                        businesses we've worked with have shared about their
                        experience with Let'sTeamB.
                    </p>
                </div>

                {/* Review Cards */}
                <div className="overflow-x-auto scrollbar-hide py-5">
                    <div className="flex gap-6 snap-x snap-mandatory">
                        {reviews.map((review) => (
                            <article
                                key={review.id}
                                className="w-[290px] sm:w-[340px] lg:w-[370px] min-h-[280px] bg-white/10 backdrop-blur-md border border-white/10 rounded-3xl p-7 shadow-lg hover:shadow-2xl hover:bg-white/15 transition-all duration-300 snap-center flex-shrink-0 flex flex-col"
                            >
                                {/* Quote Icon */}
                                <div className="flex items-center justify-between mb-5">
                                    <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center">
                                        <FaQuoteLeft className="text-purple-200 text-lg" />
                                    </div>

                                    <div className="flex items-center gap-1">
                                        {Array.from(
                                            { length: 5 },
                                            (_, i) => (
                                                <FaStar
                                                    key={i}
                                                    size={16}
                                                    className={
                                                        i < review.rating
                                                            ? "text-yellow-400"
                                                            : "text-white/30"
                                                    }
                                                />
                                            )
                                        )}
                                    </div>
                                </div>

                                {/* Review */}
                                <p className="text-white/90 text-sm sm:text-base leading-relaxed flex-grow">
                                    "{review.customerReview}"
                                </p>

                                {/* Divider */}
                                <div className="w-full h-px bg-white/15 my-5"></div>

                                {/* Client Details */}
                                <div>
                                    <h3 className="text-white font-semibold text-base leading-snug">
                                        {review.author}
                                    </h3>

                                    <span className="inline-block text-purple-100 text-xs mt-2 bg-white/10 px-3 py-1.5 rounded-full">
                                        {review.service}
                                    </span>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>

                {/* Bottom Text */}
                <div className="text-center mt-10">
                    <p className="text-white/80 text-sm sm:text-base">
                        Your business could be our next success story.
                    </p>
                </div>

            </div>
        </section>
    );
};

export default TestimonialSection;
