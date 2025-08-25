import React, { createContext, useContext, useState } from 'react';

const PopupContext = createContext();

export const PopupProvider = ({ children }) => {
    const [isPopupOpen, setIsPopupOpen] = useState(false);
    const [selectedService, setSelectedService] = useState(null);


    const openPopup = (serviceName = null) => {
        setSelectedService(serviceName);
        setIsPopupOpen(true)
    };
    const closePopup = () => {
        setIsPopupOpen(false);
        setSelectedService(null);
    };

    return (
        <PopupContext.Provider value={{ isPopupOpen, openPopup, closePopup, selectedService }}>
            {children}
        </PopupContext.Provider>
    );
};

export const usePopup = () => useContext(PopupContext);
