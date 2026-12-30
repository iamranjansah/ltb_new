
import React, { useEffect, useRef, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBolt,
  faTrophy,
  faStar,
  faUserCheck,
  faPaperPlane,
  faBriefcase,
  faFileArrowUp,
} from "@fortawesome/free-solid-svg-icons";

const SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbxDtrZ0dLY9RwLOYhfD_8CiBzNHhpTUhsq5rRaFWUgWawx5Nswzlw_yQKcVhkPUyec8/exec";

const roles = [
  {
    title: "SEO Specialist",
    type: "Digital Marketing",
    description:
      "Improve search visibility, optimize websites, and help businesses grow organically.",
  },
  {
    title: "Google Ads Specialist",
    type: "Performance Marketing",
    description:
      "Plan, manage, and optimize paid advertising campaigns focused on measurable results.",
  },
  {
    title: "Web Developer",
    type: "Development",
    description:
      "Build responsive, modern, and user-friendly websites and web applications.",
  },
  {
    title: "Graphic Designer",
    type: "Creative",
    description:
      "Create engaging visual designs for brands, campaigns, and digital platforms.",
  },
  {
    title: "Video Editor",
    type: "Video Production",
    description:
      "Edit engaging videos, reels, and advertising creatives for digital platforms.",
  },
];

const benefits = [
  {
    icon: faBolt,
    title: "Fast Growth",
    description:
      "Work on real projects, develop practical skills, and grow with every opportunity.",
  },
  {
    icon: faTrophy,
    title: "Real Impact",
    description:
      "Your ideas and contributions will make a meaningful difference to our projects.",
  },
  {
    icon: faStar,
    title: "Creative Freedom",
    description:
      "Bring your ideas to the table and explore new ways to solve challenges.",
  },
  {
    icon: faUserCheck,
    title: "Supportive Team",
    description:
      "Learn, collaborate, share ideas, and improve together in a supportive environment.",
  },
];

const initialFormData = {
  name: "",
  email: "",
  phone: "",
  role: "",
  resumeLink: "",
  message: "",
};

const HiringPage = () => {
  const [formData, setFormData] = useState(initialFormData);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const hiddenFormRef = useRef(null);
  const requestIdRef = useRef("");
  const timeoutRef = useRef(null);

  // Listen for the response sent by Google Apps Script
  useEffect(() => {
    const handleMessage = (event) => {
      const data = event.data;

      if (
        !data ||
        data.type !== "LETSTEAMB_HIRING_RESPONSE" ||
        data.requestId !== requestIdRef.current
      ) {
        return;
      }

      window.clearTimeout(timeoutRef.current);
      setLoading(false);
      requestIdRef.current = "";

      if (data.success) {
        setStatus({
          type: "success",
          message:
            "Your application has been submitted successfully! Our team will contact you if your profile matches the opportunity.",
        });

        setFormData(initialFormData);
      } else {
        setStatus({
          type: "error",
          message:
            data.message || "Unable to submit your application. Please try again.",
        });
      }
    };

    window.addEventListener("message", handleMessage);

    return () => {
      window.removeEventListener("message", handleMessage);
      window.clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (status.message) {
      setStatus({ type: "", message: "" });
    }
  };

  const validateForm = () => {
    const name = formData.name.trim();
    const email = formData.email.trim();
    const phone = formData.phone.trim();
    const resumeLink = formData.resumeLink.trim();

    if (!name || !email || !phone || !formData.role || !resumeLink) {
      return "Please fill in all required fields.";
    }

    if (name.length > 100 || email.length > 150) {
      return "Please check the length of your name or email.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return "Please enter a valid email address.";
    }

    const phoneDigits = phone.replace(/\D/g, "");

    if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      return "Please enter a valid phone number.";
    }

    try {
      const url = new URL(resumeLink);

      if (!["http:", "https:"].includes(url.protocol)) {
        return "Please enter a valid resume URL.";
      }
    } catch {
      return "Please enter a valid resume URL.";
    }

    return "";
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (loading) return;

    const validationError = validateForm();

    if (validationError) {
      setStatus({
        type: "error",
        message: validationError,
      });
      return;
    }

    const hiddenForm = hiddenFormRef.current;

    if (!hiddenForm) {
      setStatus({
        type: "error",
        message: "Submission form could not be initialized.",
      });
      return;
    }

    setLoading(true);
    setStatus({ type: "", message: "" });

    const requestId =
      window.crypto?.randomUUID?.() ||
      `${Date.now()}-${Math.random().toString(36).slice(2)}`;

    requestIdRef.current = requestId;

    // Set the unique request ID
    hiddenForm.elements.namedItem("requestId").value = requestId;

    // Start timeout
    window.clearTimeout(timeoutRef.current);

    timeoutRef.current = window.setTimeout(() => {
      if (requestIdRef.current !== requestId) return;

      requestIdRef.current = "";
      setLoading(false);

      setStatus({
        type: "error",
        message:
          "We could not confirm your submission. Please check your application status before trying again.",
      });
    }, 30000);

    // Submit form to Google Apps Script through hidden iframe
    try {
      hiddenForm.submit();
    } catch (error) {
      console.error("Hiring submission error:", error);

      window.clearTimeout(timeoutRef.current);
      requestIdRef.current = "";
      setLoading(false);

      setStatus({
        type: "error",
        message: "Unable to send your application. Please try again.",
      });
    }
  };

  return (
    <div className="min-h-screen overflow-hidden bg-[#f8f7ff] text-[#17153b]">
      <Header />

      {/* HIDDEN GOOGLE APPS SCRIPT SUBMISSION */}
      <iframe
        name="hiringSubmissionFrame"
        title="Hiring submission"
        className="hidden"
      />

      <form
        ref={hiddenFormRef}
        action={SCRIPT_URL}
        method="POST"
        target="hiringSubmissionFrame"
        className="hidden"
      >
        <input type="hidden" name="requestId" defaultValue="" />
        <input type="hidden" name="name" value={formData.name.trim()} readOnly />
        <input type="hidden" name="email" value={formData.email.trim()} readOnly />
        <input type="hidden" name="phone" value={formData.phone.trim()} readOnly />
        <input type="hidden" name="role" value={formData.role} readOnly />
        <input
          type="hidden"
          name="resumeLink"
          value={formData.resumeLink.trim()}
          readOnly
        />
        <input
          type="hidden"
          name="message"
          value={formData.message.trim()}
          readOnly
        />
      </form>

      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#101a4b] via-[#29205f] to-[#64429b] pb-24 pt-32 text-white md:pb-32 md:pt-40">
        <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-[#8054b8]/30 blur-[100px]" />
        <div className="pointer-events-none absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-[#c4a5ff]/20 blur-[110px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 md:grid-cols-2 md:px-8">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-[#e4d6ff] backdrop-blur-md">
              <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
              Explore Career Opportunities
            </div>

            <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl">
              Build Your Career.
              <span className="block bg-gradient-to-r from-[#c4a5ff] via-white to-[#d9c7ff] bg-clip-text text-transparent">
                Create Real Impact.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-white/75 md:text-lg">
              Great work starts with great people. Join Let's TeamB, bring your
              ideas to life, work on exciting projects, and grow your skills in
              a creative and collaborative environment.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#apply"
                className="inline-flex items-center gap-3 rounded-xl bg-white px-7 py-4 font-bold text-[#29205f] shadow-xl transition duration-300 hover:-translate-y-1 hover:bg-[#eee6ff]"
              >
                Apply Now
                <FontAwesomeIcon icon={faPaperPlane} />
              </a>

              <a
                href="#open-positions"
                className="inline-flex items-center gap-3 rounded-xl border border-white/25 bg-white/10 px-7 py-4 font-semibold text-white backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:bg-white/20"
              >
                Explore Roles
                <FontAwesomeIcon icon={faBriefcase} />
              </a>
            </div>

            <div className="mt-12 flex flex-wrap gap-7 border-t border-white/15 pt-7">
              <div>
                <p className="text-2xl font-bold">Growth</p>
                <p className="mt-1 text-sm text-white/60">Learn continuously</p>
              </div>
              <div>
                <p className="text-2xl font-bold">Ideas</p>
                <p className="mt-1 text-sm text-white/60">Think creatively</p>
              </div>
              <div>
                <p className="text-2xl font-bold">Impact</p>
                <p className="mt-1 text-sm text-white/60">Make a difference</p>
              </div>
            </div>
          </div>

          {/* HERO VISUAL */}
          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute -inset-5 rounded-[2.5rem] bg-gradient-to-br from-[#c4a5ff]/30 to-[#8054b8]/10 blur-2xl" />

            <div className="relative rounded-[2rem] border border-white/20 bg-white/[0.09] p-6 shadow-2xl backdrop-blur-xl sm:p-9">
              <div className="flex items-center justify-between border-b border-white/15 pb-6">
                <div>
                  <p className="text-sm text-white/60">Your next chapter starts here</p>
                  <h2 className="mt-2 text-2xl font-bold">Let's grow together.</h2>
                </div>
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-2xl text-[#d9c7ff]">
                  <FontAwesomeIcon icon={faStar} />
                </div>
              </div>

              <div className="space-y-4 py-7">
                {[
                  "Work on meaningful projects",
                  "Learn through practical experience",
                  "Share ideas and innovate",
                  "Build skills for the future",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.06] p-4"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#c4a5ff]/20 text-[#d9c7ff]">
                      <FontAwesomeIcon icon={faUserCheck} />
                    </div>
                    <span className="text-sm font-medium text-white/90 sm:text-base">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              <div className="rounded-xl bg-gradient-to-r from-[#8054b8] to-[#5b3c91] p-5">
                <p className="text-sm text-white/75">Have the passion to create?</p>
                <p className="mt-1 text-lg font-bold">We would love to meet you.</p>
              </div>
            </div>

            <div className="absolute -right-3 -top-5 rounded-xl border border-white/20 bg-[#c4a5ff] px-5 py-3 font-bold text-[#29205f] shadow-xl sm:-right-7">
              Your Journey Starts Here
            </div>
          </div>
        </div>
      </section>

      {/* WHY JOIN US */}
      <section className="relative px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="inline-block rounded-full bg-[#8054b8]/10 px-4 py-2 text-sm font-bold text-[#68439b]">
              WHY LET'S TEAMB?
            </span>

            <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-[#17153b] sm:text-4xl md:text-5xl">
              More Than Just a
              <span className="text-[#8054b8]"> Workplace.</span>
            </h2>

            <p className="mt-5 leading-8 text-gray-600">
              We believe in learning by doing, thinking differently, and
              creating meaningful work. We want people who are excited to
              challenge themselves and grow.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit) => (
              <div
                key={benefit.title}
                className="group rounded-2xl border border-[#e8e0f5] bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-[#c4a5ff] hover:shadow-xl hover:shadow-[#8054b8]/10"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#29205f] to-[#8054b8] text-xl text-white shadow-lg transition duration-300 group-hover:scale-110">
                  <FontAwesomeIcon icon={benefit.icon} />
                </div>
                <h3 className="mt-6 text-xl font-bold text-[#17153b]">
                  {benefit.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-gray-600">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OPEN POSITIONS */}
      <section
        id="open-positions"
        className="scroll-mt-24 bg-white px-5 py-20 md:px-8 md:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <span className="inline-block rounded-full bg-[#8054b8]/10 px-4 py-2 text-sm font-bold text-[#68439b]">
                EXPLORE OPPORTUNITIES
              </span>
              <h2 className="mt-5 text-3xl font-extrabold text-[#17153b] sm:text-4xl">
                Find Your <span className="text-[#8054b8]">Role.</span>
              </h2>
              <p className="mt-4 max-w-xl leading-7 text-gray-600">
                Explore our current openings and find an opportunity that
                matches your interests and skills.
              </p>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-[#e8e0f5] bg-[#f8f7ff] px-5 py-3">
              <FontAwesomeIcon icon={faBriefcase} className="text-[#8054b8]" />
              <span className="text-sm font-semibold text-[#29205f]">
                {roles.length} Career Opportunities
              </span>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {roles.map((role) => (
              <div
                key={role.title}
                className="group flex flex-col justify-between gap-5 rounded-2xl border border-[#ece7f5] bg-[#fcfbff] p-6 transition duration-300 hover:border-[#c4a5ff] hover:bg-white hover:shadow-xl hover:shadow-[#8054b8]/10 sm:flex-row sm:items-center sm:p-7"
              >
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#8054b8]/10 text-lg text-[#8054b8] transition group-hover:bg-[#8054b8] group-hover:text-white">
                    <FontAwesomeIcon icon={faBriefcase} />
                  </div>

                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#8054b8]">
                      {role.type}
                    </span>
                    <h3 className="mt-1 text-lg font-bold text-[#17153b]">
                      {role.title}
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-6 text-gray-600">
                      {role.description}
                    </p>
                  </div>
                </div>

                <a
                  href="#apply"
                  onClick={() =>
                    setFormData((prev) => ({
                      ...prev,
                      role: role.title,
                    }))
                  }
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-[#8054b8]/30 px-5 py-3 text-sm font-bold text-[#68439b] transition hover:border-[#8054b8] hover:bg-[#8054b8] hover:text-white"
                >
                  Apply Now →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* APPLICATION SECTION */}
      <section
        id="apply"
        className="relative scroll-mt-20 overflow-hidden bg-gradient-to-br from-[#101a4b] via-[#29205f] to-[#64429b] px-5 py-20 md:px-8 md:py-28"
      >
        <div className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-[#8054b8]/30 blur-[100px]" />
        <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-[#c4a5ff]/20 blur-[110px]" />

        <div className="relative mx-auto grid max-w-7xl items-start gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          {/* LEFT CONTENT */}
          <div className="pt-3 text-white">
            <span className="inline-block rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-[#e4d6ff]">
              TAKE THE NEXT STEP
            </span>

            <h2 className="mt-6 text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl">
              Let's Build
              <span className="block text-[#c4a5ff]">Something Great.</span>
            </h2>

            <p className="mt-6 max-w-lg leading-8 text-white/70">
              Tell us a little about yourself, your skills, and what you would
              love to work on. Submit your application and take the first step
              towards becoming part of Let's TeamB.
            </p>

            <div className="mt-10 space-y-6">
              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#d9c7ff]">
                  <FontAwesomeIcon icon={faFileArrowUp} />
                </div>
                <div>
                  <h3 className="font-bold">Share Your Resume</h3>
                  <p className="mt-1 text-sm leading-6 text-white/60">
                    Provide a publicly accessible Google Drive or Dropbox
                    resume link.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#d9c7ff]">
                  <FontAwesomeIcon icon={faUserCheck} />
                </div>
                <div>
                  <h3 className="font-bold">Tell Us About Yourself</h3>
                  <p className="mt-1 text-sm leading-6 text-white/60">
                    Highlight your experience, strengths, and interests.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#d9c7ff]">
                  <FontAwesomeIcon icon={faPaperPlane} />
                </div>
                <div>
                  <h3 className="font-bold">Submit Your Application</h3>
                  <p className="mt-1 text-sm leading-6 text-white/60">
                    Our team will review your application.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12 rounded-2xl border border-white/15 bg-white/[0.07] p-6 backdrop-blur-md">
              <p className="text-sm font-medium text-white/60">
                A little reminder
              </p>
              <p className="mt-2 text-lg font-bold leading-7">
                Skills can be developed. Curiosity, initiative, and the
                willingness to learn make a difference.
              </p>
            </div>
          </div>

          {/* APPLICATION FORM */}
          <div className="rounded-3xl border border-white/20 bg-white p-6 shadow-2xl sm:p-9 md:p-10">
            <div className="mb-8">
              <span className="text-sm font-bold uppercase tracking-wider text-[#8054b8]">
                CAREER APPLICATION
              </span>
              <h3 className="mt-2 text-2xl font-extrabold text-[#17153b] sm:text-3xl">
                Apply for a Position
              </h3>
              <p className="mt-3 text-sm leading-6 text-gray-500">
                Fill in the details below. Fields marked with * are required.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-semibold text-[#29205f]">
                    Full Name *
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                    maxLength={100}
                    className="w-full rounded-xl border border-[#e5e0ef] bg-[#faf9ff] px-4 py-3.5 text-sm text-[#17153b] outline-none transition placeholder:text-gray-400 focus:border-[#8054b8] focus:bg-white focus:ring-4 focus:ring-[#8054b8]/10"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-semibold text-[#29205f]">
                    Email Address *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    required
                    maxLength={150}
                    className="w-full rounded-xl border border-[#e5e0ef] bg-[#faf9ff] px-4 py-3.5 text-sm text-[#17153b] outline-none transition placeholder:text-gray-400 focus:border-[#8054b8] focus:bg-white focus:ring-4 focus:ring-[#8054b8]/10"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="phone" className="mb-2 block text-sm font-semibold text-[#29205f]">
                    Phone Number *
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter phone number"
                    required
                    maxLength={20}
                    className="w-full rounded-xl border border-[#e5e0ef] bg-[#faf9ff] px-4 py-3.5 text-sm text-[#17153b] outline-none transition placeholder:text-gray-400 focus:border-[#8054b8] focus:bg-white focus:ring-4 focus:ring-[#8054b8]/10"
                  />
                </div>

                <div>
                  <label htmlFor="role" className="mb-2 block text-sm font-semibold text-[#29205f]">
                    Interested Position *
                  </label>
                  <select
                    id="role"
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-[#e5e0ef] bg-[#faf9ff] px-4 py-3.5 text-sm text-[#17153b] outline-none transition focus:border-[#8054b8] focus:bg-white focus:ring-4 focus:ring-[#8054b8]/10"
                  >
                    <option value="">Select a position</option>
                    {roles.map((role) => (
                      <option key={role.title} value={role.title}>
                        {role.title}
                      </option>
                    ))}
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="resumeLink" className="mb-2 block text-sm font-semibold text-[#29205f]">
                  Resume / CV Link *
                </label>
                <div className="relative">
                  <FontAwesomeIcon
                    icon={faFileArrowUp}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8054b8]"
                  />
                  <input
                    id="resumeLink"
                    name="resumeLink"
                    type="url"
                    value={formData.resumeLink}
                    onChange={handleChange}
                    placeholder="https://drive.google.com/..."
                    required
                    maxLength={1000}
                    className="w-full rounded-xl border border-[#e5e0ef] bg-[#faf9ff] py-3.5 pl-11 pr-4 text-sm text-[#17153b] outline-none transition placeholder:text-gray-400 focus:border-[#8054b8] focus:bg-white focus:ring-4 focus:ring-[#8054b8]/10"
                  />
                </div>
                <p className="mt-2 text-xs leading-5 text-gray-500">
                  Add a Google Drive or Dropbox link with viewing access enabled
                  so our team can open your resume.
                </p>
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-semibold text-[#29205f]">
                  Tell Us About Yourself
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Share your experience, skills, interests, or why you would like to join us..."
                  maxLength={2000}
                  className="w-full resize-y rounded-xl border border-[#e5e0ef] bg-[#faf9ff] px-4 py-3.5 text-sm text-[#17153b] outline-none transition placeholder:text-gray-400 focus:border-[#8054b8] focus:bg-white focus:ring-4 focus:ring-[#8054b8]/10"
                />
              </div>

              {status.message && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`rounded-xl border p-4 text-sm leading-6 ${
                    status.type === "success"
                      ? "border-green-200 bg-green-50 text-green-800"
                      : "border-red-200 bg-red-50 text-red-700"
                  }`}
                >
                  {status.message}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#29205f] via-[#68439b] to-[#8054b8] px-6 py-4 font-bold text-white shadow-lg shadow-[#8054b8]/20 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#8054b8]/30 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
              >
                {loading ? (
                  <>
                    <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Submitting Application...
                  </>
                ) : (
                  <>
                    Submit Application
                    <FontAwesomeIcon icon={faPaperPlane} />
                  </>
                )}
              </button>

              <p className="text-center text-xs leading-5 text-gray-400">
                By submitting this form, you agree to let Let's TeamB contact
                you regarding your application.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#f8f7ff] px-5 py-16 md:px-8 md:py-20">
        <div className="mx-auto max-w-5xl rounded-3xl bg-gradient-to-r from-[#29205f] to-[#8054b8] px-6 py-12 text-center text-white shadow-xl shadow-[#8054b8]/15 sm:px-12">
          <h2 className="text-2xl font-extrabold sm:text-3xl md:text-4xl">
            Don't See Your Perfect Role?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-7 text-white/75">
            We are always interested in connecting with passionate people.
            Share your profile with us and tell us how you can contribute.
          </p>
          <a
            href="#apply"
            onClick={() =>
              setFormData((prev) => ({
                ...prev,
                role: "Other",
              }))
            }
            className="mt-8 inline-flex items-center gap-3 rounded-xl bg-white px-7 py-4 font-bold text-[#29205f] transition duration-300 hover:-translate-y-1 hover:bg-[#eee6ff]"
          >
            Submit Your Profile
            <FontAwesomeIcon icon={faPaperPlane} />
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HiringPage;
