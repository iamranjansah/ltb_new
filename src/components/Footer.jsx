import React from 'react';

const Footer = () => {
    return (
        <div className="flex items-center justify-center text-white w-full">
            {/* The main gradient background container */}
            <div className="flex flex-col items-center justify-start font-poppins bg-gradient-to-r from-[#101a4b] to-purple-400 px-4 sm:px-6 lg:px-8 w-full">

                {/* Main footer content: stacks on mobile, side-by-side on medium screens and up */}
                <div className="flex flex-col lg:flex-row items-start justify-between w-full py-12 md:py-20 gap-12 md:gap-8 max-w-7xl mx-auto">

                    {/* Logo & Description Section */}
                    <div className="flex flex-col items-start justify-center w-full md:w-1/2 lg:w-2/5 gap-4">
                        {/* Placeholder for the logo */}
                        <div className={`w-[150px]`}>
                            <img src={`logo.png`} alt="logo" className={`w-full`}/>
                        </div>
                        <p className="w-full md:w-4/5 text-white/80 leading-relaxed">
                            A digital agency focused on creating unique and impactful online experiences to grow your business.
                        </p>
                    </div>

                    {/* Navigation Links and Contact Info - Flex container for both sections */}
                    <div className="flex flex-col md:flex-row md:justify-between md:w-full lg:w-3/5 gap-12 md:gap-8">

                        {/* Services Section */}
                        <div className="flex flex-col items-start justify-center w-full md:w-1/2 gap-4">
                            <h3 className="text-xl font-semibold mb-2">Services</h3>
                            <div className="flex flex-col items-start justify-center gap-2 text-white/80">
                                <a href="/#services" className="hover:text-purple-200 transition-colors">Web Development</a>
                                <a href="/#services" className="hover:text-purple-200 transition-colors">Google and Meta Ads</a>
                                <a href="/#services" className="hover:text-purple-200 transition-colors">Video and Reels Editing</a>
                                <a href="/#services" className="hover:text-purple-200 transition-colors">Graphic Designing</a>
                                <a href="/#services" className="hover:text-purple-200 transition-colors">SEO Optimization</a>
                            </div>
                        </div>

                        {/* Contact Us Section */}
                        <div className="flex flex-col items-start justify-center w-full md:w-1/2 gap-8 sm:gap-12">
                            <div className="flex flex-col items-start justify-center">
                                {/* Responsive font size */}
                                <a href="mailto:hello@letsteamb.com" className="text-xl sm:text-2xl font-semibold hover:text-purple-200 transition-colors">
                                    hello@letsteamb.com
                                </a>
                                <p className="text-white/70">Mon-Fri 10am-5pm</p>
                            </div>
                            <div className="flex flex-col items-start justify-center">
                                {/* Responsive font size */}
                                <a href="tel:9876547894" className="text-xl sm:text-2xl font-semibold hover:text-purple-200 transition-colors">
                                    +91 98765 47894
                                </a>
                                <p className="text-white/70">Free Consultation</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Simplified horizontal divider */}
                <div className="w-full border-t border-white/20 max-w-7xl mx-auto"></div>

                {/* Bottom Bar: Stacks and reverses on mobile, side-by-side on small screens and up */}
                <div className="flex flex-col-reverse sm:flex-row items-center justify-between py-6 w-full gap-4 max-w-7xl mx-auto">
                    <div>
                        <p className="text-sm text-white/60 text-center sm:text-left">
                            &copy; Let'sTeamB. Copyright 2025 All Rights Reserved
                        </p>
                    </div>
                    <div className="flex items-end justify-center gap-6 sm:gap-8">
                        <a href="/privacy-policy" className="text-sm hover:text-white transition-colors">Privacy Policy</a>
                        <a href="/terms-and-conditions" className="text-sm hover:text-white transition-colors">Terms Of Use</a>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Footer;