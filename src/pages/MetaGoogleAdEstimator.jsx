
import React, { useMemo, useState } from "react";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import { usePopup } from "@/context/PopupContext.jsx";
import { Helmet } from "react-helmet";
import seoConfig from "@/seo/seoConfig.js";

// --------------------------------------------------
// ESTIMATION BENCHMARKS
// These are illustrative planning assumptions.
// Update them with your actual campaign data over time.
// --------------------------------------------------

const metaData = {
    Awareness: {
        reachPerRupee: [58, 167],
        ctr: 0.8,
        costPerResult: null,
        resultType: "Reach Only",
        tip: "Focus on audience reach, brand visibility and creative frequency."
    },
    Traffic: {
        reachPerRupee: [13, 38],
        ctr: 2.0,
        costPerResult: 1.49,
        resultType: "Link Clicks",
        tip: "Use a clear CTA and landing page that loads quickly on mobile."
    },
    Engagement: {
        reachPerRupee: [9, 28],
        ctr: 1.2,
        costPerResult: 0.43,
        resultType: "Engagement Results",
        tip: "Use engaging videos, relatable content and interactive creatives."
    },
    Leads: {
        reachPerRupee: [18, 52],
        ctr: 1.5,
        costPerResult: 19.5,
        resultType: "Leads",
        tip: "Use a simple lead form, a strong offer and a clear value proposition."
    },
    "App Promotion": {
        reachPerRupee: [21, 62],
        ctr: 1.4,
        costPerResult: 10.5,
        resultType: "Installs",
        tip: "Highlight your app's key benefits and send users to the right app store."
    },
    Sales: {
        reachPerRupee: [18, 52],
        ctr: 1.5,
        costPerResult: 19.5,
        resultType: "Purchases",
        tip: "Use product-focused creatives, trust signals and a smooth checkout."
    }
};

const googleData = {
    "Search – Leads": {
        cpc: 27.5,
        ctr: 4.5,
        conversionRate: 3.5,
        resultType: "Leads",
        tip: "Target high-intent keywords and create relevant landing pages."
    },
    "Search – Sales": {
        cpc: 42.5,
        ctr: 3.5,
        conversionRate: 3,
        resultType: "Sales",
        tip: "Use purchase-intent keywords and optimize your product or sales page."
    },
    "Display – Branding": {
        cpc: 5.5,
        ctr: 1,
        conversionRate: 0.5,
        resultType: "Conversions",
        tip: "Use visually attractive banners and focus on relevant audience segments."
    },
    "Video (YouTube)": {
        cpc: 1.2,
        ctr: 0.7,
        conversionRate: 0.5,
        resultType: "Conversions",
        tip: "Capture attention in the opening seconds and include a clear CTA."
    },
    "App Installs": {
        cpc: 10,
        ctr: 1.5,
        conversionRate: 3.5,
        resultType: "Installs",
        tip: "Show your app's value quickly and optimize for app installs."
    }
};

const quickBudgets = [3000, 5000, 10000, 25000];

const formatNumber = (value) => {
    if (value === null || value === undefined || !Number.isFinite(value)) {
        return "—";
    }

    return Math.round(value).toLocaleString("en-IN");
};

const formatCurrency = (value) => {
    if (value === null || value === undefined || !Number.isFinite(value)) {
        return "—";
    }

    return `₹${Number(value).toLocaleString("en-IN", {
        maximumFractionDigits: 2
    })}`;
};

const EstimatorPage = () => {
    const { openPopup } = usePopup();

    const [activeTab, setActiveTab] = useState("Meta");
    const [budget, setBudget] = useState("5000");
    const [metaObjective, setMetaObjective] = useState("Awareness");
    const [googleObjective, setGoogleObjective] = useState("Search – Leads");
    const [showTips, setShowTips] = useState(true);

    const seo = seoConfig.adsEstimator;

    const numericBudget = Number(budget);

    // --------------------------------------------------
    // LIVE CALCULATION
    // useMemo avoids storing derived results separately.
    // --------------------------------------------------

    const results = useMemo(() => {
        if (!budget || !Number.isFinite(numericBudget) || numericBudget <= 0) {
            return null;
        }

        if (numericBudget > 10000000) {
            return null;
        }

        if (activeTab === "Meta") {
            const data = metaData[metaObjective];

            const minReach = Math.round(
                data.reachPerRupee[0] * numericBudget
            );

            const maxReach = Math.round(
                data.reachPerRupee[1] * numericBudget
            );

            const averageReach = (minReach + maxReach) / 2;

            const impressions = Math.round(averageReach * 1.2);

            const estimatedResults = data.costPerResult
                ? Math.round(numericBudget / data.costPerResult)
                : null;

            const estimatedClicks =
                metaObjective === "Traffic" ? estimatedResults : null;

            const estimatedCPM =
                impressions > 0
                    ? (numericBudget / impressions) * 1000
                    : null;

            return {
                platform: "Meta Ads",
                objective: metaObjective,
                reach: {
                    min: minReach,
                    max: maxReach
                },
                impressions,
                clicks: estimatedClicks,
                results: estimatedResults,
                resultType: data.resultType,
                ctr: data.ctr,
                cpc:
                    metaObjective === "Traffic"
                        ? data.costPerResult
                        : null,
                costPerResult: data.costPerResult,
                cpm: estimatedCPM,
                tip: data.tip
            };
        }

        const data = googleData[googleObjective];

        const clicks = Math.round(numericBudget / data.cpc);

        const impressions = Math.round(
            clicks / (data.ctr / 100)
        );

        const conversions = Math.round(
            clicks * (data.conversionRate / 100)
        );

        const estimatedCPM =
            impressions > 0
                ? (numericBudget / impressions) * 1000
                : null;

        return {
            platform: "Google Ads",
            objective: googleObjective,
            impressions,
            clicks,
            conversions,
            results: conversions,
            resultType: data.resultType,
            ctr: data.ctr,
            cpc: data.cpc,
            costPerResult:
                conversions > 0
                    ? numericBudget / conversions
                    : null,
            cpm: estimatedCPM,
            tip: data.tip
        };
    }, [
        budget,
        numericBudget,
        activeTab,
        metaObjective,
        googleObjective
    ]);

    const handleBudgetChange = (value) => {
        if (value === "" || /^\d+$/.test(value)) {
            setBudget(value);
        }
    };

    const handleReset = () => {
        setBudget("5000");
        setActiveTab("Meta");
        setMetaObjective("Awareness");
        setGoogleObjective("Search – Leads");
        setShowTips(true);
    };

    const resultCards = results
        ? [
              ...(results.reach
                  ? [
                        {
                            label: "Estimated Reach",
                            value: `${formatNumber(results.reach.min)} – ${formatNumber(results.reach.max)}`,
                            description: "Potential unique people",
                            icon: "👥",
                            color: "text-[#8054b8]"
                        }
                    ]
                  : []),
              {
                  label: "Impressions",
                  value: formatNumber(results.impressions),
                  description: "Estimated ad displays",
                  icon: "👁️",
                  color: "text-[#29205f]"
              },
              {
                  label: "Clicks",
                  value:
                      results.clicks !== null &&
                      results.clicks !== undefined
                          ? formatNumber(results.clicks)
                          : "—",
                  description: "Estimated link clicks",
                  icon: "🖱️",
                  color: "text-blue-600"
              },
              {
                  label: results.resultType,
                  value:
                      results.results !== null &&
                      results.results !== undefined
                          ? formatNumber(results.results)
                          : "—",
                  description: "Estimated campaign outcome",
                  icon: "🎯",
                  color: "text-green-600"
              },
              {
                  label: "CTR",
                  value: `${results.ctr}%`,
                  description: "Estimated click-through rate",
                  icon: "📊",
                  color: "text-indigo-600"
              },
              {
                  label: "CPM",
                  value: formatCurrency(results.cpm),
                  description: "Cost per 1,000 impressions",
                  icon: "💰",
                  color: "text-pink-600"
              }
          ]
        : [];

    return (
        <>
            <Helmet>
                <title>{seo.title}</title>
                <meta name="description" content={seo.description} />
                <meta name="keywords" content={seo.keywords} />
                <link rel="canonical" href={seo.canonical} />
            </Helmet>

            <div className="font-poppins overflow-hidden">

                {/* ================= HERO ================= */}

                <section className="relative w-full overflow-hidden bg-gradient-to-br from-[#101a4b] via-[#29205f] to-[#8054b8]">

                    <div className="absolute inset-0 opacity-20 pointer-events-none">
                        <div className="absolute top-10 left-10 w-72 h-72 bg-[#c4a5ff] rounded-full blur-[120px]" />
                        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-400 rounded-full blur-[140px]" />
                    </div>

                    <div className="relative z-10 px-6 sm:px-10 lg:px-28 py-4">
                        <Header />
                    </div>

                    <div className="relative z-10 max-w-5xl mx-auto text-center px-6 sm:px-10 pt-14 pb-24">

                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/10 text-white text-xs sm:text-sm mb-6 backdrop-blur-md">
                            <span className="w-2 h-2 rounded-full bg-[#c4a5ff] animate-pulse" />
                            SMART AD BUDGET ESTIMATOR
                        </div>

                        <h1 className="text-sm sm:text-base tracking-[0.3em] uppercase text-[#c4a5ff] font-semibold">
                            Campaign Planning Tool
                        </h1>

                        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mt-5">
                            Plan Your Ads.
                            <span className="block text-[#c4a5ff]">
                                Estimate Your Growth.
                            </span>
                        </h2>

                        <p className="text-white/80 mt-6 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
                            Discover what your advertising budget could achieve
                            with Meta and Google Ads. Get an instant estimate
                            before planning your next campaign.
                        </p>

                        <button
                            type="button"
                            onClick={() => openPopup(null)}
                            className="mt-9 px-8 py-4 bg-white text-[#101a4b] rounded-full font-semibold shadow-xl hover:bg-[#c4a5ff] hover:-translate-y-1 transition-all duration-300"
                        >
                            Discuss Your Campaign →
                        </button>

                        <p className="mt-5 text-xs sm:text-sm text-white/60">
                            Growing in Pune. Building for businesses across India.
                        </p>
                    </div>
                </section>

                {/* ================= ESTIMATOR ================= */}

                <section className="relative bg-gradient-to-b from-[#f8f7ff] via-white to-[#f1ebff] px-5 sm:px-10 lg:px-20 py-16 sm:py-24">

                    <div className="max-w-6xl mx-auto">

                        <div className="text-center mb-12">
                            <span className="text-sm uppercase tracking-[0.25em] text-[#8054b8] font-semibold">
                                Interactive Calculator
                            </span>

                            <h2 className="text-3xl sm:text-4xl font-bold text-[#101a4b] mt-3">
                                Calculate Your Ad Budget
                            </h2>

                            <p className="text-gray-500 mt-4 max-w-xl mx-auto">
                                Select your advertising platform, enter your
                                budget and explore your estimated campaign results.
                            </p>
                        </div>

                        <div className="bg-white rounded-[2rem] shadow-[0_20px_70px_rgba(41,32,95,0.10)] border border-purple-100 overflow-hidden">

                            {/* Platform Tabs */}

                            <div className="bg-gradient-to-r from-[#101a4b] to-[#29205f] p-6 sm:p-8">

                                <div className="flex flex-col sm:flex-row justify-between items-center gap-5">

                                    <div>
                                        <h3 className="text-xl font-bold text-white">
                                            Choose Advertising Platform
                                        </h3>
                                        <p className="text-white/60 text-sm mt-1">
                                            Select where you want to advertise.
                                        </p>
                                    </div>

                                    <div className="flex bg-white/10 p-1.5 rounded-full border border-white/10">

                                        {["Meta", "Google"].map((tab) => (
                                            <button
                                                key={tab}
                                                type="button"
                                                onClick={() => setActiveTab(tab)}
                                                className={`px-7 py-3 rounded-full text-sm font-semibold transition-all ${
                                                    activeTab === tab
                                                        ? "bg-white text-[#29205f] shadow-lg"
                                                        : "text-white hover:bg-white/10"
                                                }`}
                                            >
                                                {tab} Ads
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Calculator Inputs */}

                            <div className="p-6 sm:p-10">

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                                    {/* Budget */}

                                    <div>
                                        <label className="block text-sm font-semibold text-[#101a4b] mb-3">
                                            Your Advertising Budget
                                        </label>

                                        <div className="relative">
                                            <span className="absolute left-5 top-1/2 -translate-y-1/2 text-[#8054b8] font-bold text-xl">
                                                ₹
                                            </span>

                                            <input
                                                type="number"
                                                min="1"
                                                max="10000000"
                                                step="500"
                                                value={budget}
                                                onChange={(e) =>
                                                    handleBudgetChange(e.target.value)
                                                }
                                                placeholder="Enter your budget"
                                                className="w-full pl-12 pr-5 py-4 rounded-2xl border border-purple-100 bg-[#faf9ff] text-[#101a4b] font-semibold text-lg outline-none focus:border-[#8054b8] focus:ring-4 focus:ring-purple-100 transition-all"
                                            />
                                        </div>

                                        <p className="text-xs text-gray-400 mt-2">
                                            Enter your total campaign budget in INR.
                                        </p>

                                        {/* Quick Budget Buttons */}

                                        <div className="mt-5">
                                            <p className="text-xs font-semibold text-gray-500 mb-3 uppercase tracking-wider">
                                                Quick Select
                                            </p>

                                            <div className="flex flex-wrap gap-2">
                                                {quickBudgets.map((amount) => (
                                                    <button
                                                        key={amount}
                                                        type="button"
                                                        onClick={() =>
                                                            setBudget(String(amount))
                                                        }
                                                        className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-all ${
                                                            Number(budget) === amount
                                                                ? "bg-[#29205f] text-white border-[#29205f]"
                                                                : "bg-white text-[#29205f] border-purple-100 hover:border-[#8054b8] hover:bg-purple-50"
                                                        }`}
                                                    >
                                                        ₹{amount.toLocaleString("en-IN")}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Objective */}

                                    <div>
                                        <label className="block text-sm font-semibold text-[#101a4b] mb-3">
                                            Campaign Objective
                                        </label>

                                        {activeTab === "Meta" ? (
                                            <select
                                                value={metaObjective}
                                                onChange={(e) =>
                                                    setMetaObjective(e.target.value)
                                                }
                                                className="w-full px-5 py-4 rounded-2xl border border-purple-100 bg-[#faf9ff] text-[#101a4b] font-medium outline-none focus:border-[#8054b8] focus:ring-4 focus:ring-purple-100 transition-all"
                                            >
                                                {Object.keys(metaData).map((objective) => (
                                                    <option key={objective} value={objective}>
                                                        {objective}
                                                    </option>
                                                ))}
                                            </select>
                                        ) : (
                                            <select
                                                value={googleObjective}
                                                onChange={(e) =>
                                                    setGoogleObjective(e.target.value)
                                                }
                                                className="w-full px-5 py-4 rounded-2xl border border-purple-100 bg-[#faf9ff] text-[#101a4b] font-medium outline-none focus:border-[#8054b8] focus:ring-4 focus:ring-purple-100 transition-all"
                                            >
                                                {Object.keys(googleData).map((objective) => (
                                                    <option key={objective} value={objective}>
                                                        {objective}
                                                    </option>
                                                ))}
                                            </select>
                                        )}

                                        <p className="text-xs text-gray-400 mt-2">
                                            Choose the primary goal of your campaign.
                                        </p>

                                        <div className="mt-5 p-4 rounded-2xl bg-gradient-to-r from-[#f4f0ff] to-[#f8f5ff] border border-purple-100">
                                            <p className="text-xs uppercase tracking-wider text-[#8054b8] font-bold mb-2">
                                                Selected Platform
                                            </p>

                                            <p className="text-lg font-bold text-[#101a4b]">
                                                {activeTab === "Meta"
                                                    ? "Meta Ads"
                                                    : "Google Ads"}
                                            </p>

                                            <p className="text-sm text-gray-500 mt-1">
                                                {activeTab === "Meta"
                                                    ? "Facebook and Instagram advertising"
                                                    : "Google Search, Display and YouTube advertising"}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Validation */}

                                {budget && (numericBudget <= 0 || numericBudget > 10000000) && (
                                    <p className="mt-6 text-sm text-red-500">
                                        Please enter a budget between ₹1 and ₹1,00,00,000.
                                    </p>
                                )}

                                {/* Results */}

                                {results && (
                                    <div className="mt-12">

                                        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 mb-7">
                                            <div>
                                                <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#8054b8]">
                                                    Your Campaign Forecast
                                                </span>

                                                <h3 className="text-2xl font-bold text-[#101a4b] mt-2">
                                                    Estimated Results
                                                </h3>
                                            </div>

                                            <div className="flex items-center gap-2">
                                                <span className="px-4 py-2 rounded-full bg-purple-50 text-[#29205f] text-xs font-semibold">
                                                    {results.platform}
                                                </span>

                                                <span className="px-4 py-2 rounded-full bg-green-50 text-green-700 text-xs font-semibold">
                                                    Live Estimate
                                                </span>
                                            </div>
                                        </div>

                                        {/* Result Cards */}

                                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

                                            {resultCards.map((card) => (
                                                <div
                                                    key={card.label}
                                                    className="group p-6 rounded-2xl border border-purple-100 bg-gradient-to-br from-white to-[#faf9ff] hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                                                >
                                                    <div className="flex justify-between items-center">
                                                        <p className="text-sm text-gray-500 font-medium">
                                                            {card.label}
                                                        </p>

                                                        <span className="text-2xl">
                                                            {card.icon}
                                                        </span>
                                                    </div>

                                                    <h4 className={`text-2xl sm:text-3xl font-bold mt-4 ${card.color}`}>
                                                        {card.value}
                                                    </h4>

                                                    <p className="text-xs text-gray-400 mt-2">
                                                        {card.description}
                                                    </p>
                                                </div>
                                            ))}

                                        </div>

                                        {/* Cost Summary */}

                                        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">

                                            <div className="rounded-2xl p-6 bg-gradient-to-br from-[#101a4b] to-[#29205f] text-white">
                                                <p className="text-sm text-white/60">
                                                    Total Ad Budget
                                                </p>

                                                <h4 className="text-3xl font-bold mt-2">
                                                    {formatCurrency(numericBudget)}
                                                </h4>

                                                <p className="text-xs text-white/50 mt-2">
                                                    Your selected campaign investment
                                                </p>
                                            </div>

                                            <div className="rounded-2xl p-6 bg-gradient-to-br from-[#8054b8] to-[#29205f] text-white">
                                                <p className="text-sm text-white/60">
                                                    {activeTab === "Meta" &&
                                                    metaObjective !== "Traffic"
                                                        ? "Estimated Cost Per Result"
                                                        : "Estimated Cost Per Click"}
                                                </p>

                                                <h4 className="text-3xl font-bold mt-2">
                                                    {formatCurrency(
                                                        activeTab === "Meta"
                                                            ? results.costPerResult
                                                            : results.cpc
                                                    )}
                                                </h4>

                                                <p className="text-xs text-white/50 mt-2">
                                                    Based on the selected campaign assumptions
                                                </p>
                                            </div>
                                        </div>

                                        {/* Campaign Tip */}

                                        <div className="mt-6 p-6 rounded-2xl bg-[#f5f0ff] border border-purple-100">

                                            <div className="flex gap-3 items-start">
                                                <span className="text-2xl">💡</span>

                                                <div>
                                                    <h4 className="font-bold text-[#29205f]">
                                                        Campaign Recommendation
                                                    </h4>

                                                    <p className="text-sm text-gray-600 mt-2 leading-relaxed">
                                                        {results.tip}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Reset and Enquiry */}

                                        <div className="flex flex-col sm:flex-row gap-3 mt-8">
                                            <button
                                                type="button"
                                                onClick={handleReset}
                                                className="px-6 py-4 rounded-full border border-purple-200 text-[#29205f] font-semibold hover:bg-purple-50 transition-all"
                                            >
                                                ↻ Reset Calculator
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() => openPopup(null)}
                                                className="flex-1 px-6 py-4 rounded-full bg-gradient-to-r from-[#101a4b] via-[#29205f] to-[#8054b8] text-white font-semibold shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all"
                                            >
                                                Get a Campaign Strategy →
                                            </button>
                                        </div>

                                    </div>
                                )}

                                {/* Empty State */}

                                {!results && (
                                    <div className="mt-10 p-8 text-center rounded-2xl bg-[#faf9ff] border border-dashed border-purple-200">
                                        <div className="text-4xl mb-3">📈</div>

                                        <h3 className="font-bold text-[#101a4b] text-lg">
                                            Your Campaign Forecast Awaits
                                        </h3>

                                        <p className="text-sm text-gray-500 mt-2">
                                            Enter a valid budget to see your estimated advertising results.
                                        </p>
                                    </div>
                                )}

                            </div>
                        </div>

                        {/* ================= EXPLANATION ================= */}

                        <div className="mt-16">

                            <div className="text-center mb-9">
                                <span className="text-sm uppercase tracking-[0.25em] text-[#8054b8] font-semibold">
                                    Understand Your Numbers
                                </span>

                                <h2 className="text-3xl font-bold text-[#101a4b] mt-3">
                                    What Do These Metrics Mean?
                                </h2>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

                                {[
                                    {
                                        icon: "👥",
                                        title: "Reach",
                                        description: "The estimated number of unique people who may see your advertisement."
                                    },
                                    {
                                        icon: "👁️",
                                        title: "Impressions",
                                        description: "The estimated total number of times your advertisement is displayed."
                                    },
                                    {
                                        icon: "🖱️",
                                        title: "Clicks",
                                        description: "The estimated number of times people click on your advertisement."
                                    },
                                    {
                                        icon: "📊",
                                        title: "CTR",
                                        description: "Click-through rate: the percentage of impressions that result in clicks."
                                    },
                                    {
                                        icon: "💰",
                                        title: "CPC",
                                        description: "Cost per click: the average amount spent to get one click."
                                    },
                                    {
                                        icon: "📈",
                                        title: "CPM",
                                        description: "Cost per 1,000 impressions: a common metric for measuring ad delivery costs."
                                    }
                                ].map((item) => (
                                    <div
                                        key={item.title}
                                        className="bg-white p-6 rounded-2xl border border-purple-100 shadow-sm hover:shadow-lg transition-all"
                                    >
                                        <span className="text-3xl">
                                            {item.icon}
                                        </span>

                                        <h3 className="text-lg font-bold text-[#101a4b] mt-4">
                                            {item.title}
                                        </h3>

                                        <p className="text-sm text-gray-500 mt-2 leading-relaxed">
                                            {item.description}
                                        </p>
                                    </div>
                                ))}

                            </div>
                        </div>

                        {/* ================= DISCLAIMER ================= */}

                        <div className="mt-12 p-6 rounded-2xl bg-[#f4f0ff] border border-purple-100">
                            <h3 className="font-bold text-[#29205f] flex items-center gap-2">
                                <span>⚠️</span>
                                Important: Please Read
                            </h3>

                            <p className="text-sm text-gray-600 mt-3 leading-relaxed">
                                These figures are illustrative estimates based on
                                assumed advertising benchmarks. Actual campaign
                                performance can vary depending on industry,
                                location, audience, competition, ad creatives,
                                landing page quality, campaign setup and platform
                                algorithms. These estimates are not guaranteed
                                results and do not include agency fees or applicable
                                taxes. Actual performance should be evaluated using
                                your campaign account data.
                            </p>
                        </div>

                    </div>
                </section>

                {/* ================= FINAL CTA ================= */}

                <section className="px-6 sm:px-10 lg:px-20 pb-20 bg-gradient-to-b from-[#f1ebff] to-white">

                    <div className="relative max-w-6xl mx-auto overflow-hidden rounded-[2rem] bg-gradient-to-r from-[#101a4b] via-[#29205f] to-[#8054b8] p-8 sm:p-14 text-center">

                        <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-[#c4a5ff]/20 blur-[100px]" />

                        <div className="relative z-10">
                            <span className="text-sm uppercase tracking-[0.25em] text-[#c4a5ff] font-semibold">
                                Let's Grow Together
                            </span>

                            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-4">
                                Ready to Turn Your Budget Into Growth?
                            </h2>

                            <p className="text-white/70 max-w-2xl mx-auto mt-5">
                                Let's build an advertising strategy that aligns
                                with your business goals and makes every campaign
                                more meaningful.
                            </p>

                            <button
                                type="button"
                                onClick={() => openPopup(null)}
                                className="mt-8 px-8 py-4 rounded-full bg-white text-[#29205f] font-bold hover:bg-[#c4a5ff] transition-all shadow-xl"
                            >
                                Talk to Our Team →
                            </button>
                        </div>
                    </div>
                </section>

            </div>

            <Footer />
        </>
    );
};

export default EstimatorPage;
