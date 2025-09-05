import React, { useState, useEffect } from 'react'
import Header from "../components/Header.jsx"
import Footer from "../components/Footer.jsx"
import { usePopup } from "@/context/PopupContext.jsx"
import {Helmet} from "react-helmet";
import seoConfig from "@/seo/seoConfig.js";

const metaData = {
    Awareness: { reachPerRupee: [58, 167], resultType: 'Reach Only', costPerResult: null },
    Traffic: { reachPerRupee: [13, 38], resultType: 'Link Clicks', costPerResult: 1.49 },
    Engagement: { reachPerRupee: [9, 28], resultType: 'ThruPlay', costPerResult: 0.43 },
    Leads: { reachPerRupee: [18, 52], resultType: 'Leads', costPerResult: 19.5 },
    'App Promotion': { reachPerRupee: [21, 62], resultType: 'Installs', costPerResult: 10.5 },
    Sales: { reachPerRupee: [18, 52], resultType: 'Purchases', costPerResult: 19.5 },
}

const googleData = {
    'Search – Leads': { cpc: 27.5, ctr: 4.5, conversionRate: 3.5, resultType: 'Leads' },
    'Search – Sales': { cpc: 42.5, ctr: 3.5, conversionRate: 3, resultType: 'Sales' },
    'Display – Branding': { cpc: 5.5, ctr: 1, conversionRate: 0.5, resultType: 'Reach' },
    'Video (YouTube)': { cpc: 1.2, ctr: 0.7, conversionRate: 0.5, resultType: 'Views' },
    'App Installs': { cpc: 10, ctr: 1.5, conversionRate: 3.5, resultType: 'Installs' },
}

const safeFormat = (n) =>
    typeof n === 'number' ? n.toLocaleString('en-IN', { maximumFractionDigits: 0 }) : '—'

const EstimatorPage = () => {
    const { openPopup } = usePopup()
    const [activeTab, setActiveTab] = useState('Meta')
    const [budget, setBudget] = useState('')
    const [metaObjective, setMetaObjective] = useState('Awareness')
    const [googleObjective, setGoogleObjective] = useState('Search – Leads')
    const [results, setResults] = useState(null)
    const [showTips, setShowTips] = useState(false)

    const seo = seoConfig.adsEstimator;


    useEffect(() => {
        if (!budget || budget <= 0) {
            setResults(null)
            return
        }

        if (activeTab === 'Meta') {
            const data = metaData[metaObjective]
            const [minReachPer, maxReachPer] = data.reachPerRupee
            const minReach = Math.round(minReachPer * budget)
            const maxReach = Math.round(maxReachPer * budget)
            const avgReach = (minReach + maxReach) / 2
            const impressions = Math.round(avgReach * 1.2)
            const clicks = data.costPerResult ? Math.round(budget / data.costPerResult) : null
            const ctr = data.costPerResult ? ((1 / data.costPerResult) * 100).toFixed(2) : null
            const cpc = data.costPerResult || null
            const cpm = (budget / impressions * 1000).toFixed(2)

            setResults({
                type: 'Meta',
                reach: { min: minReach, max: maxReach },
                impressions,
                clicks,
                ctr,
                cpc,
                cpm,
                resultType: data.resultType,
            })
        } else {
            const data = googleData[googleObjective]
            const impressions = Math.round((budget / data.cpc / (data.ctr / 100)) || 0)
            const clicks = Math.round(impressions * (data.ctr / 100))
            const conversions = Math.round(clicks * (data.conversionRate / 100))
            const ctr = data.ctr.toFixed(2)
            const cpc = data.cpc.toFixed(2)
            const cpm = (budget / impressions * 1000).toFixed(2)

            setResults({
                type: 'Google',
                impressions,
                clicks,
                conversions,
                ctr,
                cpc,
                cpm,
                resultType: data.resultType,
            })
        }
    }, [budget, metaObjective, googleObjective, activeTab])

    return (
        <>
            <Helmet>
                <title>{seo.title}</title>
                <meta name="description" content={seo.description} />
                <meta name="keywords" content={seo.keywords} />
                <link rel="canonical" href={seo.canonical} />
            </Helmet>

            <div className="flex flex-col items-center justify-center font-poppins">
                {/* Hero Section */}
                <div className="w-full bg-gradient-to-b from-[#101a4b] to-purple-500">
                    <div className="px-6 sm:px-10 lg:px-28 py-4">
                        <Header />
                    </div>

                    <div className="flex flex-col items-center justify-center text-center px-6 sm:px-10 lg:px-28 pb-16">
                        <h1 className="uppercase font-lato text-sm sm:text-base text-white">Estimator</h1>
                        <h2 className="text-3xl sm:text-5xl font-semibold font-lato tracking-wide leading-tight text-white mt-3">
                            Estimate Your Ad Campaign Results
                        </h2>
                        <p className="text-white mt-6 text-base sm:text-lg max-w-2xl">
                            Enter your budget and objective to see estimated reach, impressions, CTR, and conversions across Meta & Google Ads.
                        </p>
                        <a
                            className="inline-block px-6 py-3 bg-white text-[#101a4b] rounded-md mt-6 font-medium hover:bg-gray-200 transition-all hover:cursor-pointer"
                            onClick={() => openPopup(null)}
                        >
                            Get Started
                        </a>
                    </div>
                </div>

                {/* Estimator Tool Section */}
                <div className="w-full bg-[#f9f9fb] px-6 sm:px-10 lg:px-20 py-20">
                    <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-lg p-8">
                        {/* Tabs */}
                        <div className="flex justify-center mb-8">
                            {['Meta', 'Google'].map((tab) => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    className={`px-6 py-2 mx-2 rounded-full font-semibold transition-all ${
                                        activeTab === tab
                                            ? 'bg-gradient-to-r from-[#101a4b] to-purple-500 text-white shadow-md'
                                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                    }`}
                                >
                                    {tab} Ads
                                </button>
                            ))}
                        </div>

                        {/* Inputs */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div>
                                <label className="block font-medium text-gray-800 mb-2">Enter Budget (₹)</label>
                                <input
                                    type="number"
                                    value={budget}
                                    onChange={(e) => setBudget(Number(e.target.value))}
                                    className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
                                    placeholder="e.g. 3000"
                                />
                            </div>

                            {activeTab === 'Meta' ? (
                                <div>
                                    <label className="block font-medium text-gray-800 mb-2">Meta Ad Objective</label>
                                    <select
                                        value={metaObjective}
                                        onChange={(e) => setMetaObjective(e.target.value)}
                                        className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
                                    >
                                        {Object.keys(metaData).map((obj) => (
                                            <option key={obj} value={obj}>
                                                {obj}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            ) : (
                                <div>
                                    <label className="block font-medium text-gray-800 mb-2">Google Ad Objective</label>
                                    <select
                                        value={googleObjective}
                                        onChange={(e) => setGoogleObjective(e.target.value)}
                                        className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
                                    >
                                        {Object.keys(googleData).map((obj) => (
                                            <option key={obj} value={obj}>
                                                {obj}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            )}
                        </div>

                        {/* Results */}
                        {results && (
                            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 text-center">
                                {results.reach && (
                                    <div className="bg-[#f9f9fb] p-6 rounded-3xl shadow-md">
                                        <p className="text-sm text-gray-500">Estimated Reach</p>
                                        <h2 className="text-2xl font-bold text-[#101a4b]">
                                            {safeFormat(results.reach.min)} – {safeFormat(results.reach.max)}
                                        </h2>
                                    </div>
                                )}
                                <div className="bg-[#f9f9fb] p-6 rounded-3xl shadow-md">
                                    <p className="text-sm text-gray-500">Impressions</p>
                                    <h2 className="text-2xl font-bold text-purple-600">{safeFormat(results.impressions)}</h2>
                                </div>
                                <div className="bg-[#f9f9fb] p-6 rounded-3xl shadow-md">
                                    <p className="text-sm text-gray-500">CTR</p>
                                    <h2 className="text-2xl font-bold text-blue-600">{results.ctr}%</h2>
                                </div>
                                <div className="bg-[#f9f9fb] p-6 rounded-3xl shadow-md">
                                    <p className="text-sm text-gray-500">{results.resultType}</p>
                                    <h2 className="text-2xl font-bold text-green-600">
                                        {safeFormat(results.clicks || results.conversions)}
                                    </h2>
                                </div>
                                <div className="bg-[#f9f9fb] p-6 rounded-3xl shadow-md">
                                    <p className="text-sm text-gray-500">CPC / Cost per Result</p>
                                    <h2 className="text-2xl font-bold text-pink-600">₹{results.cpc}</h2>
                                </div>
                                <div className="bg-[#f9f9fb] p-6 rounded-3xl shadow-md">
                                    <p className="text-sm text-gray-500">CPM</p>
                                    <h2 className="text-2xl font-bold text-indigo-600">₹{results.cpm}</h2>
                                </div>
                            </div>
                        )}

                        {/* Tips */}
                        {results && (
                            <div className="mt-8 text-center">
                                <button
                                    onClick={() => setShowTips(!showTips)}
                                    className="text-sm text-purple-600 hover:underline"
                                >
                                    {showTips ? 'Hide Explanation' : 'What do these numbers mean?'}
                                </button>

                                {showTips && (
                                    <div className="mt-4 bg-[#f9f9fb] p-6 rounded-2xl text-left text-sm text-gray-700 shadow-md">
                                        <ul className="space-y-2">
                                            <li><strong>🧍 Reach:</strong> Estimated unique people who will see your ad.</li>
                                            <li><strong>👁 Impressions:</strong> Total ad views (some people may see it more than once).</li>
                                            <li><strong>🖱 CTR:</strong> % of viewers who clicked on your ad.</li>
                                            <li><strong>💰 CPC:</strong> Average cost to get one click.</li>
                                            <li><strong>📈 CPM:</strong> Cost per 1,000 impressions — used mostly for awareness.</li>
                                            <li><strong>🎯 Results:</strong> Depends on campaign objective (Leads, Installs, etc.).</li>
                                        </ul>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
            <Footer />
        </>
    )
}

export default EstimatorPage
