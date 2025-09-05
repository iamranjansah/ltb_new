import React, { useState, useEffect } from "react";
import { X } from "lucide-react";
import { usePopup } from "../context/PopupContext.jsx";

const OfferPopup = ({ delay = 15000, storageKey = "offer_popup_seen", dismissHours = 24 }) => {
    const { openPopup } = usePopup();
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const lastDismissed = localStorage.getItem(storageKey);
        if (lastDismissed && Date.now() - parseInt(lastDismissed, 10) < dismissHours * 60 * 60 * 1000) {
            return; // Don't show if dismissed recently
        }

        const timer = setTimeout(() => setVisible(true), delay);
        return () => clearTimeout(timer);
    }, [delay, dismissHours, storageKey]);

    const handleClose = () => {
        setVisible(false);
        localStorage.setItem(storageKey, Date.now().toString());
    };

    const handleOpenForm = () => {
        setVisible(false);
        openPopup("Offer");
    };

    if (!visible) return null;

    return (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 px-4">
            <div className="relative bg-white rounded-2xl shadow-2xl p-1 w-full max-w-[500px]">
                {/* Close Button */}
                <button
                    onClick={handleClose}
                    className="absolute -top-3 -right-3 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 hover:cursor-pointer transition"
                >
                    <X size={20} className="text-gray-700" />
                </button>

                {/* Offer Image */}
                <div
                    className="cursor-pointer overflow-hidden rounded-xl"
                    onClick={handleOpenForm}
                >
                    <img
                        src="/offer-lets-teamb.webp" // <-- replace with your offer image
                        alt="Special Offer"
                        className="w-full h-auto rounded-xl shadow-lg hover:scale-103 transition-transform duration-300"
                    />
                </div>

                {/* Caption / Hint */}
                <p className="text-center mt-3 text-gray-600 text-sm">
                    🎁 Click the image to claim this offer!
                </p>
            </div>
        </div>
    );
};

export default OfferPopup;
