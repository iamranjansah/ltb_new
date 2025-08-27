import { useState, createContext, useContext, useCallback } from "react";
import { PopupModal } from "react-calendly";

// Create the context
const CalendlyContext = createContext();

// Create a custom hook for easy access from any component
export const useCalendly = () => {
    return useContext(CalendlyContext);
};

// Create the Provider component that will wrap your entire app
export const CalendlyProvider = ({ children }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [url, setUrl] = useState("");

    // This is the function that any button in your app will call
    const openCalendlyPopup = useCallback(() => {
        setUrl('https://calendly.com/letsteamb/quick-chat');
        setIsOpen(true);
    }, []);

    // Make sure we have a root element to attach the modal to
    const rootElement = typeof window !== 'undefined' ? document.getElementById("root") : null;

    return (
        <CalendlyContext.Provider value={{ openCalendlyPopup }}>
            {children}

            {/* The PopupModal now lives here, globally, for the whole app */}
            {rootElement && (
                <PopupModal
                    url={url}
                    onModalClose={() => setIsOpen(false)}
                    open={isOpen}
                    rootElement={rootElement}
                />
            )}
        </CalendlyContext.Provider>
    );
};