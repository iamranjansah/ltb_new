import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Homepage from "./pages/Homepage.jsx";
import { PopupProvider } from "./context/PopupContext.jsx";
import PopupForm from "./components/PopupForm.jsx";
import AboutUs from "./pages/AboutUsPage.jsx";
import PortfolioPage from "./pages/PortfolioPage.jsx";
import BlogPage from "./pages/BlogPage.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";
import LandingPage from "./pages/LandingPage.jsx";
import PrivacyPolicyPage from "@/pages/PrivacyPolicy.jsx";
import TermsAndConditionsPage from "@/pages/TermsAndConditionsPage.jsx";
import {FloatingWhatsApp} from 'react-floating-whatsapp';

const App = () => {
    return (
        <PopupProvider>
            <Router>
                <ScrollToTop />
                <PopupForm />

                {/* WhatsApp Floating Button */}
                <FloatingWhatsApp
                    phoneNumber="+918371838860"
                    accountName="Let's TeamB"
                    allowEsc
                    allowClickAway
                    notification
                    notificationDelay={5}
                    chatMessage="Hello! I am interested in your services."
                    avatar="/logo-icon.jpg"
                />

                <Routes>
                    <Route path="/" element={<Homepage />} />
                    <Route path="/about" element={<AboutUs />} />
                    <Route path="/portfolio" element={<PortfolioPage />} />
                    <Route path="/blog/:slug" element={<BlogPage />} />
                    <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
                    <Route path="/terms-and-conditions" element={<TermsAndConditionsPage />} />
                    <Route path="/join-us" element={<LandingPage />} />
                </Routes>
            </Router>
        </PopupProvider>
    );
};

export default App;
