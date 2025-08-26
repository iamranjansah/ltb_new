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

const App = () => {
    return (
        <PopupProvider>
            <Router>
                <ScrollToTop />
                <PopupForm />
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
