import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTimes } from "@fortawesome/free-solid-svg-icons";
import { usePopup } from "../context/PopupContext.jsx";
import {useState} from "react";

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
        setFormData({...formData, [e.target.id]: e.target.value});
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        const url = "https://script.google.com/macros/s/AKfycbwGbomucNWvVhF6-Y8E80U6AuWmeIrcioKL4S46QtSmrtq_k3l0-FyornXvwYzmfbP0sA/exec";

        try {
            const params = new URLSearchParams();
            params.append('name', formData.name);
            params.append('email', formData.email);
            params.append('phone', formData.phone);
            params.append('message', formData.message);
            params.append('service', selectedService || 'General Enquiry');

            const response = await fetch(url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded",
                },
                body: params.toString()
            });

            const responseText = await response.text();

            if (!responseText || responseText.trim() === '') {
                alert('Form may have been submitted, but received empty response. Please check your spreadsheet.');
                setIsSubmitting(false);
                return;
            }

            let data;
            try {
                data = JSON.parse(responseText);
            } catch (parseError) {
                alert('Form may have been submitted, but response was not valid JSON. Please check your spreadsheet.');
                setIsSubmitting(false);
                return;
            }

            if (data.result === 'success') {
                setFormData({
                    name: "",
                    email: "",
                    phone: "",
                    message: "",
                });
                alert('Form submitted successfully!');
            } else {
                let errorMessage;
                if (typeof data.message === 'string') {
                    errorMessage = data.message;
                } else if (typeof data.message === 'object' && data.message !== null) {
                    errorMessage = JSON.stringify(data.message);
                } else {
                    errorMessage = 'Unknown error occurred';
                }
                alert('Error: ' + errorMessage);
            }

        } catch (error) {
            if (error.name === 'TypeError' && error.message.includes('fetch')) {
                alert('Network error: Could not connect to server. Please check your internet connection.');
            } else if (error.name === 'SyntaxError') {
                alert('Server response error: Invalid response format.');
            } else {
                alert('Network error: ' + error.message);
            }
        }

        setIsSubmitting(false);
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
                    {selectedService != null ? `Enquiry for ${selectedService}` : "Let's Connect"}
                </h2>
                <p className="text-gray-300 mb-6">
                    {selectedService ? "Fill out the form below and we'll get back to you." : "We'd love to hear from you. Fill out the form below."}
                </p>

                <form onSubmit={handleSubmit}>
                    {/* Name */}
                    <div className="mb-4">
                        <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1">Name</label>
                        <input type="text" id="name" value={formData.name} onChange={handleChange}
                               className="w-full px-4 py-2 bg-[#1d2158] border border-gray-600 rounded-lg placeholder-gray-400 focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                               placeholder="Your Name" required />
                    </div>

                    {/* Email */}
                    <div className="mb-4">
                        <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">Email</label>
                        <input type="email" id="email" value={formData.email} onChange={handleChange}
                               className="w-full px-4 py-2 bg-[#1d2158] border border-gray-600 rounded-lg placeholder-gray-400 focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                               placeholder="you@example.com" required />
                    </div>

                    {/* Phone */}
                    <div className="mb-4">
                        <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-1">Phone</label>
                        <input type="tel" id="phone" value={formData.phone} onChange={handleChange}
                               className="w-full px-4 py-2 bg-[#1d2158] border border-gray-600 rounded-lg placeholder-gray-400 focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                               placeholder="+91 98765 43210" required />
                    </div>

                    {/* Message */}
                    <div className="mb-6">
                        <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-1">Message</label>
                        <textarea id="message" value={formData.message} onChange={handleChange}
                                  rows="4"
                                  className="w-full px-4 py-2 bg-[#1d2158] border border-gray-600 rounded-lg placeholder-gray-400 focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                                  placeholder="How can we help?" required></textarea>
                    </div>

                    <button type="submit"
                            className="w-full bg-gradient-to-r from-purple-500 to-purple-600 text-white py-3 rounded-lg font-semibold hover:from-purple-600 hover:to-purple-700 transition-all duration-300 hover:cursor-pointer"
                            disabled={isSubmitting}>
                        {isSubmitting ? "Submitting..." : "Submit"}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default PopupForm;
