import React from 'react';
import {Routes, Route, useLocation} from 'react-router-dom';
import Homepage from "./pages/Homepage.jsx";
import { PopupProvider } from "./context/PopupContext.jsx";
import PopupForm from "./components/PopupForm.jsx";
import AboutUs from "./pages/AboutUsPage.jsx";
import PortfolioPage from "./pages/PortfolioPage.jsx";
// import BlogPage from "./pages/BlogPage.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";
import LandingPage from "./pages/LandingPage.jsx";
import PrivacyPolicyPage from "@/pages/PrivacyPolicy.jsx";
import TermsAndConditionsPage from "@/pages/TermsAndConditionsPage.jsx";
import {FloatingWhatsApp} from 'react-floating-whatsapp';
import NotFoundPage from "@/pages/NotFoundPage.jsx";
import PricingPage from "@/pages/PricingPage.jsx";
import MetaGoogleAdEstimator from "@/pages/MetaGoogleAdEstimator.jsx";
import ServicesPage from "@/pages/ServicesPage.jsx";
import ContactUsPage from "@/pages/ContactUsPage.jsx";
import TrailingSlashRedirect from "@/components/TrailingSlashRedirect.jsx";
import HiringPage from "@/pages/HiringPage.jsx";
import OfferPopup from "@/components/OfferPopUp.jsx";
import CustomPricingCalculator from "./pages/CustomPricingCalculator";

const App = () => {
    const location = useLocation();

    return (
        <PopupProvider>
            <ScrollToTop />
            <PopupForm />

            <TrailingSlashRedirect />
            {/* Show WhatsApp button on all pages EXCEPT Landing Page */}
            {location.pathname !== "/join-us" && (
                <FloatingWhatsApp
                    phoneNumber="+918084887770"
                    accountName="Let's TeamB"
                    allowEsc
                    allowClickAway
                    notification
                    notificationDelay={5}
                    chatMessage="Hello! Let’s connect to discuss your project."
                    avatar="/lets-teamb-logo.webp"
                />
            )}

            <Routes>
                <Route path="*" element={<NotFoundPage />} />
                <Route path="/" element={<Homepage />} />
                <Route path="/about" element={<AboutUs />} />
                <Route path="/services" element={<ServicesPage />} />
                <Route path="/portfolio" element={<PortfolioPage />} />
                <Route path="/pricing" element={<PricingPage />} />
                <Route path="/contact" element={<ContactUsPage />} />
                <Route path="/careers" element={<HiringPage />} />
                <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
                <Route path="/terms-and-conditions" element={<TermsAndConditionsPage />} />

                <Route path="/ad-estimator" element={<MetaGoogleAdEstimator />} />

                <Route path="/join-us" element={<LandingPage />} />
                <Route
  path="/price-cal"
  element={<CustomPricingCalculator />}
/>
                
            </Routes>

            <OfferPopup
                delay={10000} // show after 15s
                storageKey="letsteamb_offer_popup"
                dismissHours={24} // don't show again for 24h if dismissed
            />
        </PopupProvider>
    );
};

export default App;
