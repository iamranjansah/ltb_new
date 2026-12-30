
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTimes } from "@fortawesome/free-solid-svg-icons";
import { usePopup } from "../context/PopupContext.jsx";
import { useState } from "react";

const PopupForm = () => {
    const { isPopupOpen, closePopup, selectedService } = usePopup();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        message: "",
    });

    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.id]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (isSubmitting) return;

        setIsSubmitting(true);

        const url =
            "https://script.google.com/macros/s/AKfycbzKn9XyLqmwdFEhS1yBsc2H-tMt4-iPB9rVIvyW7X5FrC452CmzBvAJtJlLhqHs2nxzLg/exec";

        try {
            const params = new URLSearchParams();

            params.append("name", formData.name.trim());
            params.append("email", formData.email.trim());
            params.append("phone", formData.phone.trim());
            params.append("message", formData.message.trim());
            params.append("service", selectedService || "General Enquiry");

            // IMPORTANT: Routes this submission to Popup Enquiries.
            params.append("formType", "popup");

            const response = await fetch(url, {
                method: "POST",
                body: params,
            });

            if (!response.ok) {
                throw new Error(`Server returned status ${response.status}`);
            }

            const responseText = await response.text();

            if (!responseText.trim()) {
                throw new Error("Empty response received from server.");
            }

            let data;

            try {
                data = JSON.parse(responseText);
            } catch {
                throw new Error("Server returned an invalid response.");
            }

            if (data.result === "success" && data.success === true) {
                setFormData({
                    name: "",
                    email: "",
                    phone: "",
                    message: "",
                });

                alert("Your enquiry has been submitted successfully!");
            } else {
                throw new Error(
                    data.message || "Unable to submit your enquiry."
                );
            }

        } catch (error) {
            console.error("Popup Form Submission Error:", error);

            alert(
                "Submission could not be confirmed: " +
                error.message +
                ". Please check the spreadsheet before trying again."
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    if (!isPopupOpen) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm font-poppins"
            onClick={closePopup}
        >
            <div
                className="relative bg-[#101a4b] border border-purple-500/30 rounded-2xl shadow-2xl w-full max-w-md m-4 p-8 text-white transform transition-all duration-300 ease-in-out scale-95 opacity-0 animate-fade-in-scale"
                onClick={(e) => e.stopPropagation()}
                role="dialog"
                aria-modal="true"
            >
                <button
                    onClick={closePopup}
                    className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors hover:cursor-pointer"
                    aria-label="Close form"
                >
                    <FontAwesomeIcon icon={faTimes} className="h-6 w-6" />
                </button>

                <h2 className="text-3xl font-bold text-white mb-2">
                    {selectedService != null
                        ? `Enquiry for ${selectedService}`
                        : "Let's Connect"}
                </h2>

                <p className="text-gray-300 mb-6">
                    {selectedService
                        ? "Fill out the form below and we'll get back to you."
                        : "We'd love to hear from you. Fill out the form below."}
                </p>

                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1">
                            Name
                        </label>
                        <input
                            type="text"
                            id="name"
                            value={formData.name}
                            onChange={handleChange}
                            className="w-full px-4 py-2 bg-[#1d2158] border border-gray-600 rounded-lg placeholder-gray-400 focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                            placeholder="Your Name"
                            required
                        />
                    </div>

                    <div className="mb-4">
                        <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">
                            Email
                        </label>
                        <input
                            type="email"
                            id="email"
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full px-4 py-2 bg-[#1d2158] border border-gray-600 rounded-lg placeholder-gray-400 focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                            placeholder="you@example.com"
                            required
                        />
                    </div>

                    <div className="mb-4">
                        <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-1">
                            Phone
                        </label>
                        <input
                            type="tel"
                            id="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            className="w-full px-4 py-2 bg-[#1d2158] border border-gray-600 rounded-lg placeholder-gray-400 focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                            placeholder="+91 98765 43210"
                            required
                        />
                    </div>

                    <div className="mb-6">
                        <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-1">
                            Message
                        </label>
                        <textarea
                            id="message"
                            value={formData.message}
                            onChange={handleChange}
                            rows="4"
                            className="w-full px-4 py-2 bg-[#1d2158] border border-gray-600 rounded-lg placeholder-gray-400 focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                            placeholder="How can we help?"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-purple-500 to-purple-600 text-white py-3 rounded-lg font-semibold hover:from-purple-600 hover:to-purple-700 transition-all duration-300 hover:cursor-pointer disabled:opacity-60"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? "Submitting..." : "Submit"}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default PopupForm;
