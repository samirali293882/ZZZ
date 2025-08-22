'use client';

import React, { useState, useEffect } from 'react';
import ChartChampionsFeatures from '../../components/ChartChampionsFeatures';
import TradingSoftwareExochart from '../../components/TradingSoftwareExochart';
import TradingSoftwareATAS from '../../components/TradingSoftwareATAS';
import TradingSoftwareQuantower from '../../components/TradingSoftwareQuantower';

export default function PricingPage() {
  const [activeTab, setActiveTab] = useState('chartChampions');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  type Plan = {
    name: string;
    duration: string;
    original?: string;
    price: string;
    cadence: string;
    discount?: string;
    discountIcon?: string;
    buy: string;
    features: string[];
    featured?: boolean;
  };

  const chartChampions: Plan[] = [
    {
      name: "Chart Champions",
      duration: "1 Month",
      original: "$ 270",
      price: "$ 70",
      cadence: "/ month",
      discount: "74% OFF",
      buy: "#",
      features: [
        "24 Hour Customer Support Response time",
        "Beginners Course",
        "Coaches Trade Recaps",
        "Exclusive Partner Deals",
        "Limited Community Discord Server",
        "Spectators",
        "Contenders",
        "Champions",
        "Daily BTC update (Monday Only)",
        "Daily BTC update (Every Weekday)",
        "Daily Stock update (Monday Only)",
        "Daily Stock update (Every Weekday)",
        "Live Weekly Trading AMA",
        "Weekly Trading Lessons",
        "Live Trading Sessions - x4",
        "Weekly BTC Trading Plan",
        "Weekly Altcoin Trading Plan",
        "Coaches Update Channels",
        "On-demand Learning Library",
        "Speedrun Master Class",
        "Daily Trading Sheet",
        "Trading Templates + Strategies",
        "Trading Journal",
        "Trading Assistant",
        "Trading Leaderboard Competition",
      ],
    },
    {
      name: "Chart Champions",
      duration: "1 Year",
      original: "$ 3200",
      price: "$ 600",
      cadence: "/ year",
      discount: "81% OFF",
      buy: "#",
      features: [
        "24 Hour Customer Support Response time",
        "Beginners Course",
        "Coaches Trade Recaps",
        "Exclusive Partner Deals",
        "Limited Community Discord Server",
        "Spectators",
        "Contenders",
        "Champions",
        "Daily BTC update (Monday Only)",
        "Daily BTC update (Every Weekday)",
        "Daily Stock update (Monday Only)",
        "Daily Stock update (Every Weekday)",
        "Live Weekly Trading AMA",
        "Weekly Trading Lessons",
        "Live Trading Sessions - x4",
        "Weekly BTC Trading Plan",
        "Weekly Altcoin Trading Plan",
        "Coaches Update Channels",
        "On-demand Learning Library",
        "Speedrun Master Class",
        "Daily Trading Sheet",
        "Trading Templates + Strategies",
        "Trading Journal",
        "Trading Assistant",
        "Trading Leaderboard Competition",
      ],
    }
  ];

  const proTradersLounge: Plan[] = [
    {
      name: "Pro Traders Lounge",
      duration: "1 Month",
      original: "$ 280",
      price: "$ 70",
      cadence: "/ month",
      discount: "50% OFF",
      buy: "#",
      features: [
        "Pro Academy Education Modules",
        "Access to Pro Traders Academy Discord",
        "3 Live Streams Weekly",
        "Access to PTL Discord",
        "11 Live Streams Weekly",
        "Access to the Live Lounge (Chill with the Pro Traders in Times of Volatility)",
        "Access to Live Trading Rooms",
        "Pro Traders Assistant Access 24/7",
        "Customer Support 24/7",
      ],
    },
    {
      name: "Pro Traders Lounge",
      duration: "1 Year",
      original: "$ 2200",
      price: "$ 400",
      cadence: "/ year",
      discount: "82% OFF",
      buy: "#",
      features: [
        "Pro Academy Education Modules",
        "Access to Pro Traders Academy Discord",
        "3 Live Streams Weekly",
        "Access to PTL Discord",
        "11 Live Streams Weekly",
        "Access to the Live Lounge (Chill with the Pro Traders in Times of Volatility)",
        "Access to Live Trading Rooms",
        "Pro Traders Assistant Access 24/7",
        "Customer Support 24/7",
      ],
    }
  ];

  const software: Plan[] = [
    {
      name: "Exochart Desktop Pro",
      duration: "6 Months",
      original: "$ 240",
      price: "$ 80",
      cadence: "/ year",
      discount: "57% OFF",
      buy: "#",
      features: [
        "Desktop PRO (1 device at a time)",
        "Web 10 live charts",
        "Historic data unlimited",
        "Live data",
        "Advanced Plugins",
        "Trade filters",
        "Advanced DOM/Tape",
        "dxFeed connector (CME, NASDAQ, EUREX)",
        "Bybit, Binance all pairs",
        "1 click Replay",
        "Open Interest profiles (crypto)",
      ],
    },
    {
      name: "ATAS Software",
      duration: "1 Year",
      original: "$ 240",
      price: "$ 270",
      cadence: "/ year",
      discount: "57% OFF",
      buy: "#",
      features: [
        "Real-time access to crypto exchanges",
        "Real-time futures data",
        "Real-time stock data",
        "3 active connections to exchanges and data providers",
        "Ability to connect referral crypto-accounts",
        "20 unique stock exchange assets for simultaneous analysis",
        "Drawing tools and technical indicators",
        "7 days of history Heatmap for crypto",
        "Market Replay",
        "Following Manager",
      ],
    },
    {
      name: "Quantower Software",
      duration: "1 Year",
      original: "$ 240",
      price: "$ 270",
      cadence: "/ year",
      discount: "57% OFF",
      buy: "#",
      features: [
        "Connection to Broker, Data feed, Exchange",
        "Multiple workspaces, templates, binds",
        "DOM Trader panel",
        "Time Statistics",
        "VWAP",
        "Anchored VWAP (custom)",
        "Dynamic VPOC indicator",
        "TPO Chart",
        "DOM Surface",
        "Power Trades",
        "Option Analytics",
      ],
    }
  ];


  const diamond: Plan[] = [
    {
      name: "Signal Premium",
      duration: "1 Month",
      original: "$ 3000",
      price: "$ 150",
      cadence: "/ month",
      discount: "95% OFF",
      discountIcon: "https://ext.same-assets.com/3802943734/2386656504.svg",
      buy: "https://kryptokings.org/pricing/?add-to-cart=238",
      features: [
        "Highly profitable trading signals",
        "Exclusive access to 80 VIP channels",
        "Crypto market and coin analysis 24/7",
        "Crypto Market Scanner",
        "Helpful community of fellow traders",
        "⚠️ Chart Champions not included",
      ],
    },
    {
      name: "Signal Premium+ Plan (12 Months)",
      duration: "12 Months",
      original: "$ 30000",
      price: "$ 700",
      cadence: "/ year",
      discount: "98% OFF",
      discountIcon: "https://ext.same-assets.com/3802943734/297971027.svg",
      buy: "https://kryptokings.org/pricing/?add-to-cart=248",
      features: [
        "Highly profitable trading signals",
        "Exclusive access to 80 VIP channels",
        "Additional 25+ VIP channels!",
        "Crypto market and coin analysis 24/7",
        "Crypto Market Scanner",
        "Helpful community of fellow traders",
        "⚠️ Chart Champions not included",
      ],
    },
  ];

  const Card = ({ p, tier }: { p: Plan; tier: string }) => {
    const getTierColors = () => {
      switch (tier) {
        case 'chartChampions':
          return p.featured
            ? "border-yellow-400 bg-gradient-to-br from-yellow-100/10 to-yellow-300/20 ring-1 ring-yellow-400/20"
            : "border-yellow-500 bg-gradient-to-br from-yellow-200/5 to-yellow-400/15";
        case 'proTradersLounge':
          return p.featured
            ? "border-green-400 bg-gradient-to-br from-green-100/10 to-green-300/20 ring-1 ring-green-400/20"
            : "border-green-500 bg-gradient-to-br from-green-200/5 to-green-400/15";
        case 'diamond':
          return p.featured
            ? "border-blue-400 bg-gradient-to-br from-blue-100/10 to-blue-300/20 ring-1 ring-blue-400/20"
            : "border-blue-500 bg-gradient-to-br from-blue-200/5 to-blue-400/15";
        case 'software':
          return p.featured
            ? "border-purple-400 bg-gradient-to-br from-purple-100/10 to-purple-300/20 ring-1 ring-purple-400/20"
            : "border-purple-500 bg-gradient-to-br from-purple-200/5 to-purple-400/15";
        default:
          return p.featured
            ? "border-neutral-700 bg-neutral-900/50 ring-1 ring-white/10 dark:border-neutral-600 dark:bg-neutral-800/70"
            : "border-neutral-800 bg-neutral-950/40 dark:border-neutral-700 dark:bg-neutral-800/50";
      }
    };

    return (
      <div
        className={`relative rounded-xl border p-6 transition-colors duration-300 ${getTierColors()}`}
      >
      {p.discount && (
        <div className="absolute right-3 top-3 flex items-center gap-2 rounded-full border border-neutral-800 bg-neutral-900/70 px-2 py-1 text-xs text-emerald-300">
          {p.discountIcon ? (
            <img alt="discount" src={p.discountIcon} className="h-4 w-4" />
          ) : null}
          <span>{p.discount}</span>
        </div>
      )}
      {p.featured && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-white px-3 py-1 text-xs font-semibold text-black shadow">
          Most popular
        </div>
      )}
      <h2 className="text-xl font-semibold">{p.name}</h2>

      <p className="mt-1 text-sm text-neutral-400">{p.duration}</p>
      <div className="mt-6 flex items-end gap-2">
        <span className="text-3xl font-semibold">{p.price}</span>
      </div>
      {p.original ? (
        <p className="mt-1 text-sm text-neutral-500 line-through">{p.original}</p>
      ) : null}
      <ul className="mt-6 space-y-2 text-sm text-neutral-300">
        {p.features.map((f, index) => (
          <li key={`feature-${index}`} className="flex items-start gap-2">
            <span className="mt-1 inline-block h-1.5 w-1.5 rounded-full bg-neutral-400" />
            <span>{f}</span>
          </li>
        ))}
      </ul>
      </div>
    );
  };

  const getPlansForTab = () => {
    switch (activeTab) {
      case 'chartChampions':
        return chartChampions;
      case 'proTradersLounge':
        return proTradersLounge;
      case 'diamond':
        return diamond;
      case 'software':
        return software;
      default:
        return chartChampions;
    }
  };

  if (!mounted) {
    return (
      <main className="min-h-screen text-white dark:text-neutral-100 relative transition-colors duration-300">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h1 className="text-4xl font-semibold tracking-tight dark:text-white transition-colors duration-300">Pricing</h1>
          <p className="mt-4 text-neutral-300 dark:text-neutral-200 transition-colors duration-300">Loading...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen text-white dark:text-neutral-100 relative transition-colors duration-300">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <h1 className="text-4xl font-semibold tracking-tight dark:text-white transition-colors duration-300">Pricing</h1>

        {/* Tab Navigation */}
        <div className="mt-12 flex flex-wrap gap-2 border-b border-neutral-800">
          <button
            onClick={() => setActiveTab('chartChampions')}
            className={`px-6 py-3 text-sm font-medium transition-colors duration-200 border-b-2 ${
              activeTab === 'chartChampions'
                ? 'border-white text-white'
                : 'border-transparent text-neutral-400 hover:text-neutral-200'
            }`}
          >
            Chart Champions
          </button>
          <button
            onClick={() => setActiveTab('proTradersLounge')}
            className={`px-6 py-3 text-sm font-medium transition-colors duration-200 border-b-2 ${
              activeTab === 'proTradersLounge'
                ? 'border-white text-white'
                : 'border-transparent text-neutral-400 hover:text-neutral-200'
            }`}
          >
            Pro Traders Lounge
          </button>
          <button
            onClick={() => setActiveTab('diamond')}
            className={`px-6 py-3 text-sm font-medium transition-colors duration-200 border-b-2 ${
              activeTab === 'diamond'
                ? 'border-white text-white'
                : 'border-transparent text-neutral-400 hover:text-neutral-200'
            }`}
          >
            Signal Premium
          </button>
          <button
            onClick={() => setActiveTab('software')}
            className={`px-6 py-3 text-sm font-medium transition-colors duration-200 border-b-2 ${
              activeTab === 'software'
                ? 'border-white text-white'
                : 'border-transparent text-neutral-400 hover:text-neutral-200'
            }`}
          >
            Advanced Software
          </button>
        </div>

        {/* Chart Champions Features - Show only when Chart Champions tab is active */}
        {activeTab === 'chartChampions' && (
          <div className="mt-8">
            <ChartChampionsFeatures />
          </div>
        )}

        {/* Advanced Software - Show only when software tab is active */}
        {activeTab === 'software' && (
          <div className="mt-8">
            <div className="text-center mb-8">
              <h2 className="text-lg md:text-xl font-bold text-white dark:text-neutral-100 mb-2">
                Advanced Trading Software
              </h2>
            </div>

            {/* Static Software Components */}
            <div className="space-y-8">
              <TradingSoftwareExochart />
              <TradingSoftwareATAS />
              <TradingSoftwareQuantower />
            </div>
          </div>
        )}

        {/* Plans Grid */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {getPlansForTab().map((p, index) => (
            <Card key={`${p.name}-${p.duration}-${index}`} p={p} tier={activeTab} />
          ))}
        </div>

        <p className="mt-8 text-xs text-neutral-500">
        </p>
      </div>
    </main>
  );
}
