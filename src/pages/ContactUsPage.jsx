import React, { useState } from "react";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPhone,
  faEnvelope,
  faMapMarkerAlt,
  faPaperPlane,
} from "@fortawesome/free-solid-svg-icons";

import {
  faLinkedin,
  faInstagram,
  faFacebook,
  faXTwitter,
} from "@fortawesome/free-brands-svg-icons";

import {
  ArrowRight,
  Sparkles,
  MessageCircle,
  Clock,
  Send,
  CheckCircle,
  MapPin,
} from "lucide-react";

import seoConfig from "@/seo/seoConfig.js";
import { Helmet } from "react-helmet";

const ContactUsPage = () => {
  const seo = seoConfig.contact;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formStatus, setFormStatus] = useState({
    type: "",
    message: "",
  });

  const handleChange = (e) => {
    const { id, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));

    if (formStatus.message) {
      setFormStatus({ type: "", message: "" });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsSubmitting(true);
    setFormStatus({ type: "", message: "" });

    const url =
      "https://script.google.com/macros/s/AKfycbzKn9XyLqmwdFEhS1yBsc2H-tMt4-iPB9rVIvyW7X5FrC452CmzBvAJtJlLhqHs2nxzLg/exec";

    try {
      const params = new URLSearchParams();

      params.append("name", formData.name);
      params.append("email", formData.email);
      params.append("phone", formData.phone);
      params.append(
        "message",
        `Subject: ${formData.subject}\n\nMessage: ${formData.message}`,
      );
      params.append("service", "Contact Page Enquiry");

      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: params.toString(),
      });

      if (!response.ok) {
        throw new Error("Form submission failed. Please try again.");
      }

      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });

      setFormStatus({
        type: "success",
        message:
          "Your message has been submitted successfully. Thank you for contacting Let'sTeamB!",
      });
    } catch (error) {
      console.error("Contact Form Submission Error:", error);

      setFormStatus({
        type: "error",
        message:
          error.message || "Something went wrong. Please try again later.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // CONTACT DETAILS
  const contactDetails = [
    {
      icon: faMapMarkerAlt,
      title: "Our Location",
      detail: "Pune, Maharashtra, India",
      description: "Serving businesses across India",
      link: null,
    },
    {
      icon: faEnvelope,
      title: "Email Us",
      detail: "letsteamb@gmail.com",
      description: "Send us your project enquiries",
      link: "mailto:letsteamb@gmail.com",
    },
    {
      icon: faPhone,
      title: "Call Us",
      detail: "+91 80848 87770",
      description: "Let's discuss your requirements",
      link: "tel:+918084887770",
    },
  ];

  // SOCIAL LINKS
  const socialLinks = [
    {
      icon: faFacebook,
      name: "Facebook",
      link: "https://www.facebook.com/letsteamb",
    },
    {
      icon: faXTwitter,
      name: "X",
      link: "https://www.x.com/letsteamb",
    },
    {
      icon: faLinkedin,
      name: "LinkedIn",
      link: "https://www.linkedin.com/company/letsteamb",
    },
    {
      icon: faInstagram,
      name: "Instagram",
      link: "https://www.instagram.com/letsteamb",
    },
  ];

  return (
    <>
      <Helmet>
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
        <meta name="keywords" content={seo.keywords} />
        <link rel="canonical" href={seo.canonical} />
      </Helmet>

      <main className="w-full overflow-hidden font-poppins bg-white">
        {/* ================= HERO SECTION ================= */}
        <section className="relative w-full overflow-hidden bg-gradient-to-br from-[#101a4b] via-[#29205f] to-[#8054b8]">
          {/* Background Effects */}
          <div className="absolute -top-32 -right-20 w-96 h-96 bg-[#c4a5ff]/20 rounded-full blur-3xl pointer-events-none" />

          <div className="absolute bottom-0 -left-20 w-80 h-80 bg-blue-400/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 px-5 sm:px-10 lg:px-28 pt-5">
            <Header />
          </div>

          <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-10 lg:px-12 pt-16 pb-24 lg:pt-24 lg:pb-32 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-md mb-7">
              <MessageCircle size={16} className="text-[#c4a5ff]" />
              <span className="text-sm font-medium text-white">
                Let's Start a Conversation
              </span>
            </div>

            <p className="text-[#c4a5ff] text-sm font-semibold uppercase tracking-[0.25em] mb-4">
              Contact Let'sTeamB
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-tight">
              Let's Talk About
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#c4a5ff] via-white to-[#c4a5ff]">
                Your Next Big Idea.
              </span>
            </h1>

            <p className="text-white/80 mt-7 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              Have a project in mind, need help growing your business, or simply
              want to explore an idea? We'd love to hear from you. Let's create
              something meaningful together.
            </p>

            <div className="flex flex-wrap justify-center gap-3 mt-9">
              {[
                "Web Development",
                "Digital Marketing",
                "Creative Solutions",
              ].map((item) => (
                <span
                  key={item}
                  className="px-4 py-2 rounded-full text-xs sm:text-sm border border-white/20 bg-white/10 text-white/90"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ================= CONTACT SECTION ================= */}
        <section className="relative w-full bg-gradient-to-b from-[#f8f7ff] via-white to-[#f1ebff] px-5 sm:px-10 lg:px-20 py-20 lg:py-28">
          <div className="absolute top-20 right-0 w-72 h-72 bg-[#c4a5ff]/10 blur-3xl rounded-full pointer-events-none" />

          <div className="relative max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
              {/* ================= CONTACT INFORMATION ================= */}
              <div className="relative overflow-hidden bg-gradient-to-br from-[#101a4b] via-[#29205f] to-[#8054b8] rounded-3xl p-8 sm:p-10 lg:p-12 text-white shadow-xl">
                <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#c4a5ff]/20 rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/15 text-[#c4a5ff] text-sm font-semibold mb-7">
                    <Sparkles size={16} />
                    Get Connected
                  </div>

                  <h2 className="text-3xl sm:text-4xl font-bold leading-tight mb-5">
                    Let's Make
                    <span className="block text-[#c4a5ff]">Things Happen.</span>
                  </h2>

                  <p className="text-white/75 leading-relaxed mb-10">
                    Tell us what you're looking to achieve. Whether it's a new
                    website, a marketing campaign or a creative project, we're
                    ready to listen.
                  </p>

                  {/* Contact Details */}
                  <div className="space-y-7">
                    {contactDetails.map((item) => {
                      const content = (
                        <>
                          <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center flex-shrink-0 group-hover:bg-[#c4a5ff]/20 transition-colors">
                            <FontAwesomeIcon
                              icon={item.icon}
                              className="text-[#c4a5ff] text-lg"
                            />
                          </div>

                          <div>
                            <h3 className="font-bold text-white text-base">
                              {item.title}
                            </h3>

                            <p className="text-white/90 text-sm sm:text-base mt-1 group-hover:text-[#c4a5ff] transition-colors">
                              {item.detail}
                            </p>

                            <p className="text-white/55 text-xs mt-1">
                              {item.description}
                            </p>
                          </div>
                        </>
                      );

                      return item.link ? (
                        <a
                          key={item.title}
                          href={item.link}
                          className="flex items-start gap-4 group"
                        >
                          {content}
                        </a>
                      ) : (
                        <div
                          key={item.title}
                          className="flex items-start gap-4 group"
                        >
                          {content}
                        </div>
                      );
                    })}
                  </div>

                  {/* Divider */}
                  <div className="border-t border-white/15 my-10" />

                  {/* Social Links */}
                  <div>
                    <h3 className="font-bold text-white mb-5">
                      Connect With Us
                    </h3>

                    <div className="flex items-center gap-3">
                      {socialLinks.map((social) => (
                        <a
                          key={social.name}
                          href={social.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Visit our ${social.name} page`}
                          className="w-11 h-11 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-white hover:bg-white hover:text-[#29205f] hover:-translate-y-1 transition-all duration-300"
                        >
                          <FontAwesomeIcon icon={social.icon} size="lg" />
                        </a>
                      ))}
                    </div>
                  </div>

                  {/* Location Footer */}
                  <div className="mt-10 flex items-center gap-3 text-white/60 text-sm">
                    <MapPin size={17} className="text-[#c4a5ff]" />
                    Pune, Maharashtra · Serving India
                  </div>
                </div>
              </div>

              {/* ================= CONTACT FORM ================= */}
              <div className="bg-white rounded-3xl p-8 sm:p-10 lg:p-12 shadow-xl border border-[#e9e3f5]">
                <div className="mb-8">
                  <span className="text-[#8054b8] text-sm font-bold uppercase tracking-[0.2em]">
                    Send an Enquiry
                  </span>

                  <h2 className="text-3xl sm:text-4xl font-bold text-[#101a4b] mt-3">
                    Send Us a Message
                  </h2>

                  <p className="text-gray-500 mt-3 leading-relaxed">
                    Fill in the details below and tell us a little about what
                    you need.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Name and Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-semibold text-[#101a4b] mb-2"
                      >
                        Full Name
                      </label>

                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        autoComplete="name"
                        maxLength={100}
                        placeholder="Your full name"
                        className="w-full px-4 py-3.5 bg-[#f8f7ff] border border-[#e5def2] rounded-xl text-[#101a4b] placeholder:text-gray-400 outline-none focus:border-[#8054b8] focus:ring-2 focus:ring-[#8054b8]/15 transition-all"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-semibold text-[#101a4b] mb-2"
                      >
                        Email Address
                      </label>

                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        autoComplete="email"
                        maxLength={150}
                        placeholder="you@example.com"
                        className="w-full px-4 py-3.5 bg-[#f8f7ff] border border-[#e5def2] rounded-xl text-[#101a4b] placeholder:text-gray-400 outline-none focus:border-[#8054b8] focus:ring-2 focus:ring-[#8054b8]/15 transition-all"
                      />
                    </div>
                  </div>

                  {/* Phone */}
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-semibold text-[#101a4b] mb-2"
                    >
                      Phone Number
                    </label>

                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      autoComplete="tel"
                      maxLength={20}
                      placeholder="+91 12345 67890"
                      className="w-full px-4 py-3.5 bg-[#f8f7ff] border border-[#e5def2] rounded-xl text-[#101a4b] placeholder:text-gray-400 outline-none focus:border-[#8054b8] focus:ring-2 focus:ring-[#8054b8]/15 transition-all"
                    />
                  </div>

                  {/* Subject */}
                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-sm font-semibold text-[#101a4b] mb-2"
                    >
                      Subject
                    </label>

                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      maxLength={150}
                      placeholder="What would you like to discuss?"
                      className="w-full px-4 py-3.5 bg-[#f8f7ff] border border-[#e5def2] rounded-xl text-[#101a4b] placeholder:text-gray-400 outline-none focus:border-[#8054b8] focus:ring-2 focus:ring-[#8054b8]/15 transition-all"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-semibold text-[#101a4b] mb-2"
                    >
                      Your Message
                    </label>

                    <textarea
                      id="message"
                      name="message"
                      rows="5"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      maxLength={3000}
                      placeholder="Tell us about your project or requirements..."
                      className="w-full px-4 py-3.5 bg-[#f8f7ff] border border-[#e5def2] rounded-xl text-[#101a4b] placeholder:text-gray-400 outline-none focus:border-[#8054b8] focus:ring-2 focus:ring-[#8054b8]/15 transition-all resize-y"
                    />
                  </div>

                  {/* Success / Error Message */}
                  {formStatus.message && (
                    <div
                      role="status"
                      aria-live="polite"
                      className={`flex items-start gap-3 p-4 rounded-xl text-sm ${
                        formStatus.type === "success"
                          ? "bg-green-50 text-green-800 border border-green-200"
                          : "bg-red-50 text-red-700 border border-red-200"
                      }`}
                    >
                      <CheckCircle size={19} className="flex-shrink-0 mt-0.5" />

                      <p>{formStatus.message}</p>
                    </div>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-[#29205f] to-[#8054b8] text-white rounded-xl font-semibold shadow-lg shadow-purple-900/15 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Sending Your Message...
                      </>
                    ) : (
                      <>
                        <FontAwesomeIcon icon={faPaperPlane} />
                        Send Message
                        <ArrowRight size={18} />
                      </>
                    )}
                  </button>

                  <p className="text-xs text-gray-400 text-center">
                    By submitting this form, you agree to be contacted regarding
                    your enquiry.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* ================= BOTTOM CTA ================= */}
        <section className="w-full px-5 sm:px-10 lg:px-20 pb-20">
          <div className="relative max-w-7xl mx-auto overflow-hidden rounded-3xl bg-gradient-to-r from-[#101a4b] via-[#29205f] to-[#8054b8] px-7 sm:px-12 py-12 sm:py-16 text-center">
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#c4a5ff]/20 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 text-[#c4a5ff] text-sm font-semibold mb-5">
                <Clock size={17} />
                Let's Get Started
              </div>

              <h2 className="text-3xl sm:text-4xl font-bold text-white">
                Great Things Start With a Conversation.
              </h2>

              <p className="text-white/75 mt-4 max-w-2xl mx-auto leading-relaxed">
                Share your idea with us. Let's explore possibilities and find
                the right way to move your business forward.
              </p>

              <a
                href="mailto:letsteamb@gmail.com"
                className="inline-flex items-center gap-3 mt-8 px-7 py-4 rounded-xl bg-white text-[#29205f] font-bold hover:bg-[#c4a5ff] transition-all duration-300 shadow-xl"
              >
                Email Our Team
                <Send size={17} />
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default ContactUsPage;
