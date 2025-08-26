import React, { useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLocationArrow } from "@fortawesome/free-solid-svg-icons";

const ConsultationButton = () => {
    useEffect(() => {
        // Inject Calendly CSS
        const link = document.createElement("link");
        link.href = "https://assets.calendly.com/assets/external/widget.css";
        link.rel = "stylesheet";
        document.head.appendChild(link);

        // Inject Calendly JS
        const script = document.createElement("script");
        script.src = "https://assets.calendly.com/assets/external/widget.js";
        script.async = true;
        document.body.appendChild(script);

        return () => {
            // Clean up on unmount
            document.head.removeChild(link);
            document.body.removeChild(script);
        };
    }, []);

    const openCalendly = () => {
        if (window.Calendly) {
            window.Calendly.initPopupWidget({
                url: "https://calendly.com/letsteamb/quick-chat",
            });
        } else {
            console.error("Calendly script not loaded yet.");
        }
    };

    return (
        <button
            onClick={openCalendly}
            className="rounded-full px-6 py-3 bg-gradient-to-tr from-purple-500 to-purple-300
                 text-white text-sm sm:text-base md:text-lg shadow-md
                 hover:opacity-90 transition-all duration-300 hover:cursor-pointer
                 flex items-center justify-center"
        >
            Free Consultation
            <FontAwesomeIcon icon={faLocationArrow} className="ml-2" />
        </button>
    );
};

export default ConsultationButton;
