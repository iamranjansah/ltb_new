

import React, { useMemo, useState } from "react";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import { usePopup } from "../context/PopupContext.jsx";
import { useCalendly } from "../context/CalendlyContext.jsx";

import {
  Sparkles,
  Video,
  Palette,
  Code,
  Target,
  Search,
  Plus,
  Minus,
  Check,
  ArrowRight,
  Calculator,
  IndianRupee,
  Wallet,
  ShoppingBag,
  RotateCcw,
  Crown,
  Bot,
  User,
  UserRound,
  MessageCircle,
  Info,
  Trash2,
} from "lucide-react";

// ============================================
// PRICING DATA
// ============================================

const services = [
  {
    id: "video",
    name: "Video Editing & Reels",
    description: "Professional editing for reels, shorts and social media.",
    icon: Video,
    billing: "monthly",
    unit: "reels",
    customRate: 450,
    customLabel: "Custom rate: ₹450 per reel",
    plans: [
      { name: "Silver", units: 4, price: 1999, detail: "Basic editing, music & effects" },
      { name: "Gold", units: 8, price: 2999, detail: "Advanced editing & custom graphics" },
      { name: "Platinum", units: 15, price: 5999, detail: "Cinematic editing & motion graphics" },
    ],
  },
  {
    id: "posters",
    name: "Poster & Graphic Designing",
    description: "Creative social media posts, banners and promotional designs.",
    icon: Palette,
    billing: "monthly",
    unit: "designs",
    customRate: 250,
    customLabel: "Custom rate: ₹250 per design",
    plans: [
      { name: "Silver", units: 8, price: 1999, detail: "Basic templates & brand colors" },
      { name: "Gold", units: 15, price: 3999, detail: "Custom designs & multiple formats" },
      { name: "Platinum", units: 25, price: 7999, detail: "Premium designs & motion graphics" },
    ],
  },
  {
    id: "website",
    name: "Website Development",
    description: "Build a professional and responsive website for your business.",
    icon: Code,
    billing: "one-time",
    plans: [
      { name: "Silver", price: 9999, detail: "5-page static website, responsive design, basic SEO" },
      { name: "Gold", price: 13999, detail: "10-page website, professional design, advanced SEO" },
      { name: "Platinum", price: 17999, detail: "E-commerce website, payment gateway, business emails" },
    ],
  },
  {
    id: "ads",
    name: "Lead Generation & Ads",
    description: "Campaign setup and management for Google and Meta platforms.",
    icon: Target,
    billing: "monthly",
    note: "Advertising spend is not included in the service fee.",
    plans: [
      { name: "Silver", price: 2999, detail: "1 Meta Ads campaign, basic targeting and weekly reports" },
      { name: "Gold", price: 5999, detail: "3 Google + Meta campaigns, advanced targeting" },
      { name: "Platinum", price: 9999, detail: "5+ multi-platform campaigns and optimization" },
    ],
  },
  {
    id: "seo",
    name: "SEO & Content Marketing",
    description: "Improve your website's search visibility and content strategy.",
    icon: Search,
    billing: "monthly",
    plans: [
      { name: "Silver", price: 2999, detail: "On-page SEO, keyword research and monthly report" },
      { name: "Gold", price: 5999, detail: "Technical SEO, content strategy and 4 blog posts" },
      { name: "Platinum", price: 9999, detail: "SEO audit, content calendar, 8 articles and local SEO" },
    ],
  },
];

const ugcOptions = [
  {
    id: "ai",
    name: "AI UGC Video",
    price: 2000,
    icon: Bot,
    description: "AI-generated UGC-style video",
  },
  {
    id: "male",
    name: "Male UGC Video",
    price: 3000,
    icon: User,
    description: "Male creator-based UGC video",
  },
  {
    id: "female",
    name: "Female UGC Video",
    price: 5000,
    icon: UserRound,
    description: "Female creator-based UGC video",
  },
];

const addOns = [
  { id: "maintenance", name: "Website Maintenance", price: 1999, billing: "monthly" },
  { id: "content", name: "Content Writing", price: 2999, billing: "monthly" },
  { id: "social", name: "Social Media Management", price: 4999, billing: "monthly" },
  { id: "email", name: "Email Marketing", price: 2499, billing: "monthly" },
  { id: "analytics", name: "Advanced Analytics", price: 1499, billing: "monthly" },
  { id: "branding", name: "Brand Identity Package", price: 8999, billing: "one-time" },
];

// ============================================
// HELPERS
// ============================================

const formatPrice = (amount) =>
  `₹${Math.round(amount || 0).toLocaleString("en-IN")}`;

const initialServiceState = Object.fromEntries(
  services.map((service) => [
    service.id,
    {
      selected: false,
      mode: "package",
      planIndex: 0,
      quantity: 1,
    },
  ])
);

const initialUgcState = Object.fromEntries(
  ugcOptions.map((option) => [
    option.id,
    { selected: false, quantity: 1 },
  ])
);

const initialAddonState = Object.fromEntries(
  addOns.map((addon) => [
    addon.id,
    { selected: false, quantity: 1 },
  ])
);

// ============================================
// MAIN COMPONENT
// ============================================

const CustomPricingCalculator = () => {
  const { openPopup } = usePopup();
  const { openCalendlyPopup } = useCalendly();

  const [budget, setBudget] = useState("25000");
  const [serviceState, setServiceState] = useState(initialServiceState);
  const [ugcState, setUgcState] = useState(initialUgcState);
  const [addonState, setAddonState] = useState(initialAddonState);

  // ------------------------------------------
  // UPDATE HELPERS
  // ------------------------------------------

  const updateService = (id, changes) => {
    setServiceState((prev) => ({
      ...prev,
      [id]: { ...prev[id], ...changes },
    }));
  };

  const updateUgc = (id, changes) => {
    setUgcState((prev) => ({
      ...prev,
      [id]: { ...prev[id], ...changes },
    }));
  };

  const updateAddon = (id, changes) => {
    setAddonState((prev) => ({
      ...prev,
      [id]: { ...prev[id], ...changes },
    }));
  };

  const resetCalculator = () => {
    setBudget("25000");
    setServiceState(initialServiceState);
    setUgcState(initialUgcState);
    setAddonState(initialAddonState);
  };

  // ------------------------------------------
  // PRICE CALCULATION
  // ------------------------------------------

  const estimate = useMemo(() => {
    let oneTime = 0;
    let monthly = 0;
    const items = [];

    services.forEach((service) => {
      const selection = serviceState[service.id];

      if (!selection?.selected) return;

      let amount = 0;
      let description = "";

      if (
        (service.id === "video" || service.id === "posters") &&
        selection.mode === "custom"
      ) {
        const quantity = Math.max(1, Number(selection.quantity) || 1);
        amount = quantity * service.customRate;
        description = `${quantity} ${service.unit} × ${formatPrice(service.customRate)}`;
      } else {
        const plan = service.plans[selection.planIndex];
        const quantity =
          service.id === "video" || service.id === "posters"
            ? Math.max(1, Number(selection.quantity) || 1)
            : 1;

        amount = plan.price * quantity;

        description =
          `${plan.name} Package` +
          (quantity > 1 ? ` × ${quantity}` : "") +
          (plan.units ? ` (${plan.units * quantity} ${service.unit})` : "");
      }

      if (service.billing === "one-time") {
        oneTime += amount;
      } else {
        monthly += amount;
      }

      items.push({
        name: service.name,
        description,
        amount,
        billing: service.billing,
      });
    });

    ugcOptions.forEach((option) => {
      const selection = ugcState[option.id];

      if (!selection?.selected) return;

      const quantity = Math.max(1, Number(selection.quantity) || 1);
      const amount = option.price * quantity;

      oneTime += amount;

      items.push({
        name: option.name,
        description: `${quantity} video${quantity > 1 ? "s" : ""}`,
        amount,
        billing: "one-time",
      });
    });

    addOns.forEach((addon) => {
      const selection = addonState[addon.id];

      if (!selection?.selected) return;

      const quantity = Math.max(1, Number(selection.quantity) || 1);
      const amount = addon.price * quantity;

      if (addon.billing === "one-time") {
        oneTime += amount;
      } else {
        monthly += amount;
      }

      items.push({
        name: addon.name,
        description: quantity > 1 ? `Quantity: ${quantity}` : "Selected",
        amount,
        billing: addon.billing,
      });
    });

    return {
      oneTime,
      monthly,
      firstMonth: oneTime + monthly,
      items,
    };
  }, [serviceState, ugcState, addonState]);

  const budgetValue = Math.max(0, Number(budget) || 0);
  const remaining = budgetValue - estimate.firstMonth;
  const hasSelection = estimate.items.length > 0;

  // ------------------------------------------
  // QUOTATION SUMMARY
  // ------------------------------------------

  const getQuoteText = () => {
    const lines = estimate.items.map(
      (item) =>
        `- ${item.name}: ${item.description} | ${formatPrice(item.amount)} (${item.billing})`
    );

    return [
      "Let'sTeamB - Custom Package Estimate",
      "",
      ...lines,
      "",
      `One-time charges: ${formatPrice(estimate.oneTime)}`,
      `Monthly recurring charges: ${formatPrice(estimate.monthly)}`,
      `First month estimated total: ${formatPrice(estimate.firstMonth)}`,
      `Customer budget: ${formatPrice(budgetValue)}`,
      "",
      "Note: This is an indicative estimate, subject to final scope confirmation.",
    ].join("\n");
  };

  const requestQuote = () => {
    if (!hasSelection) return;

    openPopup(getQuoteText());
  };

  // ==========================================
  // UI
  // ==========================================

  return (
    <div className="min-h-screen bg-[#f7f6fc] font-poppins text-[#171536]">

      {/* HEADER */}

      <div className="relative overflow-hidden bg-gradient-to-br from-[#101a4b] via-[#29205f] to-[#8054b8]">

        <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-purple-400/20 blur-[100px]" />
        <div className="absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-violet-300/20 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl px-5 pt-5 md:px-8">
          <Header />
        </div>

        <div className="relative mx-auto max-w-5xl px-5 pb-28 pt-16 text-center md:px-8 md:pb-36 md:pt-24">

          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm font-medium text-purple-100 backdrop-blur-lg">
            <Sparkles size={16} />
            Build Your Own Digital Package
          </div>

          <h1 className="mt-7 text-4xl font-bold leading-tight text-white md:text-6xl">
            Your Business.
            <span className="block bg-gradient-to-r from-[#d8c5ff] via-white to-[#c4a5ff] bg-clip-text text-transparent">
              Your Budget. Your Choice.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-purple-100/80 md:text-lg">
            Choose the services you need, select quantities and
            get an instant estimated price. Create a package
            that works for your business.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4 text-sm text-purple-100/80">
            <span className="flex items-center gap-2">
              <Check size={16} /> Live Price Calculation
            </span>
            <span className="flex items-center gap-2">
              <Check size={16} /> Flexible Quantities
            </span>
            <span className="flex items-center gap-2">
              <Check size={16} /> Custom Packages
            </span>
          </div>

        </div>
      </div>

      {/* BUDGET INPUT */}

      <section className="relative z-10 -mt-12 px-5 md:px-8">
        <div className="mx-auto max-w-5xl rounded-3xl border border-white bg-white p-6 shadow-xl shadow-indigo-950/10 md:p-9">

          <div className="grid gap-7 md:grid-cols-[1fr_1.2fr] md:items-center">

            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-100 text-[#8054b8]">
                  <Wallet size={24} />
                </div>

                <div>
                  <p className="text-sm font-semibold text-[#8054b8]">
                    Start With Your Budget
                  </p>
                  <h2 className="text-xl font-bold text-[#171536]">
                    What's your budget?
                  </h2>
                </div>
              </div>

              <p className="mt-4 text-sm leading-6 text-gray-500">
                Enter your approximate budget. We'll help you
                compare it with your selected services.
              </p>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Your total available budget
              </label>

              <div className="flex items-center rounded-2xl border-2 border-purple-200 bg-[#faf9ff] px-4 transition focus-within:border-[#8054b8]">
                <IndianRupee className="text-[#8054b8]" size={22} />

                <input
                  type="number"
                  min="0"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  placeholder="Enter your budget"
                  className="w-full bg-transparent px-3 py-4 text-2xl font-bold text-[#29205f] outline-none"
                />
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {[10000, 25000, 50000, 100000].map((amount) => (
                  <button
                    key={amount}
                    onClick={() => setBudget(String(amount))}
                    className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                      Number(budget) === amount
                        ? "border-[#8054b8] bg-purple-100 text-[#8054b8]"
                        : "border-gray-200 text-gray-500 hover:border-purple-300"
                    }`}
                  >
                    {formatPrice(amount)}
                  </button>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* MAIN CALCULATOR */}

      <main className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">

        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">

          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#8054b8]">
              Customize Your Package
            </p>

            <h2 className="mt-3 text-3xl font-bold text-[#171536] md:text-4xl">
              Select Your Services
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-7 text-gray-500">
              Select a package or customize quantities wherever
              available. Your estimated price updates automatically.
            </p>
          </div>

          <button
            onClick={resetCalculator}
            className="inline-flex items-center gap-2 self-start rounded-full border border-purple-200 bg-white px-5 py-3 text-sm font-semibold text-[#8054b8] transition hover:bg-purple-50 md:self-auto"
          >
            <RotateCcw size={16} />
            Reset Calculator
          </button>

        </div>

        {/* SERVICE CARDS */}

        <div className="grid gap-6 lg:grid-cols-2">

          {services.map((service) => {
            const Icon = service.icon;
            const selection = serviceState[service.id];

            const isCustomAvailable =
              service.id === "video" || service.id === "posters";

            const selectedPlan = service.plans[selection.planIndex];

            return (
              <div
                key={service.id}
                className={`overflow-hidden rounded-3xl border-2 bg-white transition duration-300 ${
                  selection.selected
                    ? "border-[#8054b8] shadow-xl shadow-purple-900/5"
                    : "border-white shadow-lg shadow-indigo-950/[0.04]"
                }`}
              >

                <div className="p-6 md:p-7">

                  <div className="flex items-start justify-between gap-4">

                    <div className="flex items-start gap-4">

                      <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${
                        selection.selected
                          ? "bg-gradient-to-br from-[#29205f] to-[#8054b8] text-white"
                          : "bg-purple-50 text-[#8054b8]"
                      }`}>
                        <Icon size={23} />
                      </div>

                      <div>
                        <h3 className="text-lg font-bold text-[#171536]">
                          {service.name}
                        </h3>

                        <p className="mt-1 text-xs leading-5 text-gray-500">
                          {service.description}
                        </p>

                        <span className="mt-2 inline-block rounded-full bg-purple-50 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#8054b8]">
                          {service.billing === "one-time" ? "One-time service" : "Monthly service"}
                        </span>
                      </div>

                    </div>

                    <button
                      onClick={() =>
                        updateService(service.id, {
                          selected: !selection.selected,
                        })
                      }
                      aria-label={`Toggle ${service.name}`}
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition ${
                        selection.selected
                          ? "bg-[#29205f] text-white"
                          : "border border-purple-200 text-[#8054b8] hover:bg-purple-50"
                      }`}
                    >
                      {selection.selected ? <Check size={18} /> : <Plus size={18} />}
                    </button>

                  </div>

                  {selection.selected && (
                    <div className="mt-7 border-t border-purple-100 pt-6">

                      {/* PACKAGE / CUSTOM MODE */}

                      {isCustomAvailable && (
                        <div className="mb-5 flex rounded-xl bg-[#f3f0fa] p-1">
                          <button
                            onClick={() =>
                              updateService(service.id, { mode: "package" })
                            }
                            className={`flex-1 rounded-lg py-2.5 text-xs font-bold transition ${
                              selection.mode === "package"
                                ? "bg-white text-[#29205f] shadow-sm"
                                : "text-gray-500"
                            }`}
                          >
                            Choose a Package
                          </button>

                          <button
                            onClick={() =>
                              updateService(service.id, { mode: "custom" })
                            }
                            className={`flex-1 rounded-lg py-2.5 text-xs font-bold transition ${
                              selection.mode === "custom"
                                ? "bg-white text-[#29205f] shadow-sm"
                                : "text-gray-500"
                            }`}
                          >
                            Custom Quantity
                          </button>
                        </div>
                      )}

                      {/* PACKAGE SELECTOR */}

                      {(!isCustomAvailable || selection.mode === "package") && (
                        <div className="grid gap-3 sm:grid-cols-3">

                          {service.plans.map((plan, index) => (
                            <button
                              key={plan.name}
                              onClick={() =>
                                updateService(service.id, {
                                  planIndex: index,
                                })
                              }
                              className={`rounded-2xl border p-4 text-left transition ${
                                selection.planIndex === index
                                  ? "border-[#8054b8] bg-purple-50 ring-1 ring-[#8054b8]"
                                  : "border-gray-200 bg-white hover:border-purple-300"
                              }`}
                            >
                              <span className="text-xs font-bold text-[#8054b8]">
                                {plan.name}
                              </span>

                              <p className="mt-2 text-xl font-bold text-[#171536]">
                                {formatPrice(plan.price)}
                              </p>

                              {plan.units && (
                                <p className="mt-1 text-[11px] font-semibold text-gray-500">
                                  {plan.units} {service.unit}
                                </p>
                              )}

                              <p className="mt-2 text-[10px] leading-4 text-gray-500">
                                {plan.detail}
                              </p>

                              {selection.planIndex === index && (
                                <span className="mt-3 inline-flex items-center gap-1 text-[10px] font-bold text-[#8054b8]">
                                  <Check size={12} /> Selected
                                </span>
                              )}
                            </button>
                          ))}

                        </div>
                      )}

                      {/* CUSTOM QUANTITY */}

                      {isCustomAvailable && selection.mode === "custom" && (
                        <div className="rounded-2xl border border-purple-100 bg-[#faf9ff] p-5">

                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                              <p className="font-bold text-[#29205f]">
                                Choose your {service.unit}
                              </p>
                              <p className="mt-1 text-xs text-gray-500">
                                {service.customLabel}
                              </p>
                            </div>

                            <span className="rounded-full bg-purple-100 px-3 py-1.5 text-xs font-bold text-[#8054b8]">
                              Custom
                            </span>
                          </div>

                          <div className="mt-5 flex items-center justify-between gap-4">

                            <div className="flex items-center gap-3">
                              <button
                                onClick={() =>
                                  updateService(service.id, {
                                    quantity: Math.max(1, selection.quantity - 1),
                                  })
                                }
                                className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-200 bg-white text-[#8054b8]"
                              >
                                <Minus size={16} />
                              </button>

                              <input
                                type="number"
                                min="1"
                                value={selection.quantity}
                                onChange={(e) =>
                                  updateService(service.id, {
                                    quantity: Math.max(1, Number(e.target.value) || 1),
                                  })
                                }
                                className="w-20 rounded-xl border border-purple-200 bg-white py-2 text-center font-bold text-[#29205f] outline-none focus:border-[#8054b8]"
                              />

                              <button
                                onClick={() =>
                                  updateService(service.id, {
                                    quantity: selection.quantity + 1,
                                  })
                                }
                                className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-200 bg-white text-[#8054b8]"
                              >
                                <Plus size={16} />
                              </button>
                            </div>

                            <div className="text-right">
                              <p className="text-xs text-gray-500">Estimated price</p>
                              <p className="text-xl font-bold text-[#29205f]">
                                {formatPrice(service.customRate * selection.quantity)}
                              </p>
                            </div>

                          </div>
                        </div>
                      )}

                      {/* PACKAGE QUANTITY */}

                      {isCustomAvailable && selection.mode === "package" && (
                        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">

                          <div>
                            <p className="text-sm font-semibold text-gray-700">
                              Number of packages
                            </p>
                            <p className="mt-1 text-xs text-gray-500">
                              {selectedPlan.units * selection.quantity} {service.unit} in total
                            </p>
                          </div>

                          <div className="flex items-center gap-3">
                            <button
                              onClick={() =>
                                updateService(service.id, {
                                  quantity: Math.max(1, selection.quantity - 1),
                                })
                              }
                              className="flex h-9 w-9 items-center justify-center rounded-lg border border-purple-200 text-[#8054b8]"
                            >
                              <Minus size={15} />
                            </button>

                            <span className="w-6 text-center font-bold">
                              {selection.quantity}
                            </span>

                            <button
                              onClick={() =>
                                updateService(service.id, {
                                  quantity: selection.quantity + 1,
                                })
                              }
                              className="flex h-9 w-9 items-center justify-center rounded-lg border border-purple-200 text-[#8054b8]"
                            >
                              <Plus size={15} />
                            </button>
                          </div>

                        </div>
                      )}

                      {/* OTHER SERVICES PRICE */}

                      {!isCustomAvailable && (
                        <div className="mt-5 flex items-center justify-between rounded-xl bg-[#faf9ff] p-4">
                          <span className="text-sm font-medium text-gray-600">
                            Selected package
                          </span>
                          <span className="text-lg font-bold text-[#29205f]">
                            {formatPrice(selectedPlan.price)}
                          </span>
                        </div>
                      )}

                      {service.note && (
                        <p className="mt-4 flex items-start gap-2 text-xs leading-5 text-amber-700">
                          <Info size={15} className="mt-0.5 shrink-0" />
                          {service.note}
                        </p>
                      )}

                    </div>
                  )}

                </div>
              </div>
            );
          })}

        </div>

        {/* UGC SECTION */}

        <section className="mt-16">

          <div className="mb-8">
            <div className="inline-flex items-center gap-2 rounded-full bg-purple-100 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#8054b8]">
              <Sparkles size={15} />
              UGC Video Creation
            </div>

            <h2 className="mt-4 text-3xl font-bold text-[#171536] md:text-4xl">
              Make Your Brand Feel More Human.
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-7 text-gray-500">
              Select AI-generated or creator-based UGC videos.
              Choose your quantity and see the total instantly.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">

            {ugcOptions.map((option) => {
              const Icon = option.icon;
              const selection = ugcState[option.id];

              return (
                <div
                  key={option.id}
                  className={`rounded-3xl border-2 bg-white p-6 transition ${
                    selection.selected
                      ? "border-[#8054b8] shadow-xl shadow-purple-900/5"
                      : "border-white shadow-lg shadow-indigo-950/[0.04]"
                  }`}
                >

                  <div className="flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-50 text-[#8054b8]">
                      <Icon size={24} />
                    </div>

                    <button
                      onClick={() =>
                        updateUgc(option.id, {
                          selected: !selection.selected,
                        })
                      }
                      className={`flex h-9 w-9 items-center justify-center rounded-full ${
                        selection.selected
                          ? "bg-[#29205f] text-white"
                          : "border border-purple-200 text-[#8054b8]"
                      }`}
                    >
                      {selection.selected ? <Check size={17} /> : <Plus size={17} />}
                    </button>
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-[#171536]">
                    {option.name}
                  </h3>

                  <p className="mt-2 text-xs text-gray-500">
                    {option.description}
                  </p>

                  <div className="mt-5">
                    <span className="text-3xl font-bold text-[#29205f]">
                      {formatPrice(option.price)}
                    </span>
                    <span className="ml-1 text-xs text-gray-500">/ video</span>
                  </div>

                  {selection.selected && (
                    <div className="mt-6 flex items-center justify-between border-t border-purple-100 pt-5">

                      <span className="text-sm font-semibold text-gray-600">
                        Video quantity
                      </span>

                      <div className="flex items-center gap-3">
                        <button
                          onClick={() =>
                            updateUgc(option.id, {
                              quantity: Math.max(1, selection.quantity - 1),
                            })
                          }
                          className="flex h-9 w-9 items-center justify-center rounded-lg border border-purple-200 text-[#8054b8]"
                        >
                          <Minus size={15} />
                        </button>

                        <span className="w-5 text-center font-bold">
                          {selection.quantity}
                        </span>

                        <button
                          onClick={() =>
                            updateUgc(option.id, {
                              quantity: selection.quantity + 1,
                            })
                          }
                          className="flex h-9 w-9 items-center justify-center rounded-lg border border-purple-200 text-[#8054b8]"
                        >
                          <Plus size={15} />
                        </button>
                      </div>

                    </div>
                  )}

                  {selection.selected && (
                    <p className="mt-4 text-right text-sm font-bold text-[#8054b8]">
                      Total: {formatPrice(option.price * selection.quantity)}
                    </p>
                  )}

                </div>
              );
            })}

          </div>
        </section>

        {/* ADD-ON SERVICES */}

        <section className="mt-16">

          <div className="mb-8">
            <div className="inline-flex items-center gap-2 rounded-full bg-purple-100 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#8054b8]">
              <Plus size={15} />
              Extra Services
            </div>

            <h2 className="mt-4 text-3xl font-bold text-[#171536] md:text-4xl">
              Enhance Your Package
            </h2>

            <p className="mt-3 text-sm text-gray-500">
              Add more services to your custom package whenever needed.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

            {addOns.map((addon) => {
              const selection = addonState[addon.id];

              return (
                <div
                  key={addon.id}
                  className={`flex items-center justify-between gap-3 rounded-2xl border bg-white p-5 transition ${
                    selection.selected
                      ? "border-[#8054b8] shadow-md"
                      : "border-purple-100"
                  }`}
                >

                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-[#171536]">
                      {addon.name}
                    </h3>

                    <p className="mt-1 text-xs text-gray-500">
                      {formatPrice(addon.price)} / {addon.billing === "one-time" ? "one-time" : "month"}
                    </p>

                    {selection.selected && (
                      <div className="mt-3 flex items-center gap-3">
                        <button
                          onClick={() =>
                            updateAddon(addon.id, {
                              quantity: Math.max(1, selection.quantity - 1),
                            })
                          }
                          className="flex h-7 w-7 items-center justify-center rounded-lg border border-purple-200 text-[#8054b8]"
                        >
                          <Minus size={13} />
                        </button>

                        <span className="text-sm font-bold">
                          {selection.quantity}
                        </span>

                        <button
                          onClick={() =>
                            updateAddon(addon.id, {
                              quantity: selection.quantity + 1,
                            })
                          }
                          className="flex h-7 w-7 items-center justify-center rounded-lg border border-purple-200 text-[#8054b8]"
                        >
                          <Plus size={13} />
                        </button>
                      </div>
                    )}
                  </div>

                  <button
                    onClick={() =>
                      updateAddon(addon.id, {
                        selected: !selection.selected,
                      })
                    }
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition ${
                      selection.selected
                        ? "bg-[#29205f] text-white"
                        : "border border-purple-200 text-[#8054b8] hover:bg-purple-50"
                    }`}
                  >
                    {selection.selected ? <Check size={17} /> : <Plus size={17} />}
                  </button>

                </div>
              );
            })}

          </div>
        </section>

      </main>

      {/* LIVE ESTIMATE */}

      <section className="px-5 pb-20 md:px-8 md:pb-28">
        <div className="mx-auto max-w-7xl">

          <div className="overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#101a4b] via-[#29205f] to-[#6943a5] text-white shadow-2xl shadow-purple-950/15">

            <div className="grid lg:grid-cols-[1.2fr_0.8fr]">

              {/* SUMMARY */}

              <div className="p-7 md:p-10 lg:p-12">

                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-[#d8c5ff]">
                    <Calculator size={24} />
                  </div>

                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-purple-200">
                      Your Custom Estimate
                    </p>
                    <h2 className="mt-1 text-2xl font-bold md:text-3xl">
                      Package Summary
                    </h2>
                  </div>
                </div>

                {!hasSelection ? (
                  <div className="mt-10 rounded-2xl border border-white/15 bg-white/5 p-8 text-center">
                    <ShoppingBag className="mx-auto text-purple-200" size={35} />
                    <p className="mt-4 font-semibold">
                      Your package is empty
                    </p>
                    <p className="mt-2 text-sm text-purple-100/70">
                      Select services above to start building your package.
                    </p>
                  </div>
                ) : (
                  <div className="mt-8 space-y-3">

                    {estimate.items.map((item, index) => (
                      <div
                        key={`${item.name}-${index}`}
                        className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.06] p-4"
                      >
                        <div className="min-w-0">
                          <p className="font-semibold">{item.name}</p>
                          <p className="mt-1 text-xs text-purple-100/65">
                            {item.description}
                          </p>
                          <span className="mt-1 inline-block text-[10px] uppercase tracking-wider text-purple-200">
                            {item.billing === "one-time" ? "One-time" : "Monthly"}
                          </span>
                        </div>

                        <p className="shrink-0 font-bold">
                          {formatPrice(item.amount)}
                        </p>
                      </div>
                    ))}

                  </div>
                )}

                <div className="mt-8 border-t border-white/15 pt-6">

                  <div className="flex justify-between gap-4 py-2 text-sm text-purple-100/80">
                    <span>One-time project charges</span>
                    <span className="font-semibold text-white">
                      {formatPrice(estimate.oneTime)}
                    </span>
                  </div>

                  <div className="flex justify-between gap-4 py-2 text-sm text-purple-100/80">
                    <span>Monthly recurring charges</span>
                    <span className="font-semibold text-white">
                      {formatPrice(estimate.monthly)}
                    </span>
                  </div>

                </div>

              </div>

              {/* TOTAL */}

              <div className="flex flex-col justify-between border-t border-white/10 bg-white/[0.06] p-7 backdrop-blur-xl md:p-10 lg:border-l lg:border-t-0 lg:p-12">

                <div>

                  <div className="flex items-center gap-2 text-sm font-semibold text-purple-200">
                    <IndianRupee size={17} />
                    Estimated First Month Total
                  </div>

                  <p className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
                    {formatPrice(estimate.firstMonth)}
                  </p>

                  <p className="mt-3 text-xs leading-6 text-purple-100/65">
                    Includes one-time charges and the first month
                    of recurring services. Taxes, if applicable,
                    are not included.
                  </p>

                  <div className="mt-8 rounded-2xl border border-white/15 bg-white/10 p-5">

                    <div className="flex justify-between text-sm">
                      <span className="text-purple-100/80">Your budget</span>
                      <span className="font-bold">{formatPrice(budgetValue)}</span>
                    </div>

                    <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/15">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          remaining >= 0 ? "bg-emerald-300" : "bg-rose-300"
                        }`}
                        style={{
                          width: `${
                            budgetValue > 0
                              ? Math.min(100, (estimate.firstMonth / budgetValue) * 100)
                              : estimate.firstMonth > 0
                                ? 100
                                : 0
                          }%`,
                        }}
                      />
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-3 text-sm">

                      <span className="text-purple-100/75">
                        {remaining >= 0 ? "Remaining budget" : "Budget exceeded"}
                      </span>

                      <span className={`font-bold ${
                        remaining >= 0 ? "text-emerald-300" : "text-rose-300"
                      }`}>
                        {formatPrice(Math.abs(remaining))}
                      </span>

                    </div>

                  </div>

                </div>

                <div className="mt-8 space-y-3">

                  <button
                    onClick={requestQuote}
                    disabled={!hasSelection}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-4 font-bold text-[#29205f] transition hover:-translate-y-1 hover:bg-purple-50 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Request This Package
                    <ArrowRight size={18} />
                  </button>

                  <button
                    onClick={openCalendlyPopup}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-4 font-semibold text-white transition hover:bg-white/20"
                  >
                    <MessageCircle size={18} />
                    Book a Consultation
                  </button>

                </div>

              </div>
            </div>
          </div>

          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-6 text-amber-900">
            <Info className="mt-0.5 shrink-0" size={19} />
            <p>
              <strong>Important:</strong> This calculator provides an
              indicative estimate based on the listed rates. Final
              pricing may change depending on project scope, content
              requirements, revisions, timelines and applicable taxes.
              Advertising platform spend is separate from campaign
              management fees.
            </p>
          </div>

        </div>
      </section>

      {/* FINAL CTA */}

      <section className="px-5 pb-20 md:px-8">
        <div className="mx-auto max-w-7xl rounded-3xl bg-white p-8 text-center shadow-lg shadow-indigo-950/5 md:p-12">

          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-100 text-[#8054b8]">
            <Crown size={26} />
          </div>

          <h2 className="mt-6 text-2xl font-bold text-[#171536] md:text-4xl">
            Need Something More Specific?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-500">
            Tell us about your business goals. We'll help you create
            a custom solution that fits your requirements.
          </p>

          <button
            onClick={openCalendlyPopup}
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#29205f] to-[#8054b8] px-8 py-4 font-bold text-white shadow-lg shadow-purple-900/15 transition hover:-translate-y-1"
          >
            Talk to Our Team
            <ArrowRight size={18} />
          </button>

        </div>
      </section>

      <Footer />

    </div>
  );
};

export default CustomPricingCalculator;

