'use client';

import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import Image from "next/image";
import ChartChampionsLogo from './ChartChampionsLogo';

interface Channel {
  name: string;
  logo: string;
  description: string;
}

interface ChannelGroup {
  id: number;
  title: string;
  description: string;
  channels: Channel[];
  category: string;
}

const channelGroups: ChannelGroup[] = [
  {
    id: 1,
    title: "Technical Analysis Experts",
    description: "Advanced charting and technical analysis communities",
    category: "Technical",
    channels: [
      { name: "21M Technicals", logo: "https://ext.same-assets.com/1159941532/4088475068.jpeg", description: "Technical analysis" },
      { name: "Warsnop ICF", logo: "https://ext.same-assets.com/1159941532/870417094.png", description: "Investment consulting" },
      { name: "Signal Express", logo: "https://ext.same-assets.com/1159941532/1742573608.png", description: "Fast signals" },
      { name: "Trade Devils", logo: "https://ext.same-assets.com/1159941532/4006297615.jpeg", description: "Aggressive trading" },
      { name: "Traders Grid", logo: "https://ext.same-assets.com/1159941532/1177884191.jpeg", description: "Grid trading" },
      { name: "Crypto Coin Coach", logo: "https://ext.same-assets.com/1159941532/3177441654.png", description: "Crypto coaching" }
    ]
  },
  {
    id: 2,
    title: "Premium Crypto Signals",
    description: "Top-tier crypto trading signals with proven track records",
    category: "Crypto",
    channels: [
      { name: "Haven Group", logo: "https://ugc.same-assets.com/xl_RbwfhXM5pu29w9DrpiZzLuzhnn6vN.jpeg", description: "Elite crypto signals" },
      { name: "Crypto Zone VIP", logo: "https://ext.same-assets.com/1159941532/1342270112.jpeg", description: "Professional trading" },
      { name: "The Birb Nest", logo: "https://ext.same-assets.com/1159941532/289527164.jpeg", description: "Community-driven signals" },
      { name: "Crypto King", logo: "https://ext.same-assets.com/1159941532/2881319521.png", description: "Market analysis" },
      { name: "Margin Whales", logo: "https://ext.same-assets.com/1159941532/1640121722.jpeg", description: "Whale tracking" },
      { name: "Crypto Cove", logo: "https://ext.same-assets.com/1159941532/2179604625.jpeg", description: "Technical analysis" }
    ]
  },
  {
    id: 3,
    title: "Forex & Trading Academy",
    description: "Professional forex education and live trading sessions",
    category: "Forex",
    channels: [
      { name: "Walsh Wealth", logo: "https://ext.same-assets.com/1159941532/1902774596.jpeg", description: "Wealth building strategies" },
      { name: "TraderSZ", logo: "https://ext.same-assets.com/1159941532/2901502568.jpeg", description: "Forex education" },
      { name: "Trading by CF", logo: "https://ext.same-assets.com/1159941532/437907161.png", description: "Live trading sessions" },
      { name: "Caixa Trading", logo: "https://ugc.same-assets.com/0fk1I7XiOIZHPCbiylQ9h8RwkTsL8mgO.jpeg", description: "Professional signals" },
      { name: "Ken Charts", logo: "https://ext.same-assets.com/1159941532/1174720029.jpeg", description: "Chart analysis" },
      { name: "Ritesh Trades", logo: "https://ext.same-assets.com/1159941532/2213053348.jpeg", description: "Market insights" }
    ]
  },
  {
    id: 4,
    title: "Options & Futures Hub",
    description: "Advanced options strategies and futures trading",
    category: "Options",
    channels: [
      { name: "Klondike PRO", logo: "https://ext.same-assets.com/1159941532/3961314525.jpeg", description: "Options strategies" },
      { name: "Whales Guide", logo: "https://ext.same-assets.com/1159941532/982377683.jpeg", description: "Market guidance" },
      { name: "Utopia Trading", logo: "https://ext.same-assets.com/1159941532/2435921417.png", description: "Futures trading" },
      { name: "Doctor Profit", logo: "https://ext.same-assets.com/1159941532/3658969275.png", description: "Trading psychology" },
      { name: "The Bulls", logo: "https://ext.same-assets.com/1159941532/3053139934.png", description: "Bullish strategies" },
      { name: "Universal Signals PRO", logo: "https://ext.same-assets.com/1159941532/390599703.jpeg", description: "Multi-market signals" }
    ]
  },
  {
    id: 5,
    title: "Premium VIP Lounges",
    description: "Exclusive VIP trading communities with premium access",
    category: "VIP",
    channels: [
      { name: "Credible Academy", logo: "https://ext.same-assets.com/1159941532/1902774596.jpeg", description: "Trading education" },
      { name: "Yo Crypto Platinum", logo: "https://ext.same-assets.com/1159941532/722921890.jpeg", description: "Premium crypto" },
      { name: "Rose Premium", logo: "https://ext.same-assets.com/1159941532/2894105260.jpeg", description: "VIP signals" },
      { name: "The Hunt", logo: "https://ext.same-assets.com/1159941532/2954232116.jpeg", description: "Market hunting" },
      { name: "Platter VIP", logo: "https://ext.same-assets.com/1159941532/2407259232.png", description: "Premium access" },
      { name: "Bitmex Premium", logo: "https://ext.same-assets.com/1159941532/1684895320.png", description: "Premium trading" }
    ]
  }
];

export default function ChannelShowcase() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<'channels' | 'secret'>('channels');
  const [secretPage, setSecretPage] = useState(0); // 0 for first page, 1 for second page

  // Removed auto-play functionality - manual navigation only

  const nextGroup = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === channelGroups.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevGroup = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? channelGroups.length - 1 : prevIndex - 1
    );
  };

  const goToGroup = (index: number) => {
    setCurrentIndex(index);
  };



  const currentGroup = channelGroups[currentIndex];

  return (
    <section className="relative">
      <div className="mx-auto max-w-4xl px-4">
        <div className="text-center mb-4">
          <h2 className="text-lg md:text-xl font-bold text-white dark:text-neutral-100 mb-2 hover:scale-105 transition-transform cursor-default">
            Premium Trading Channels
          </h2>
          <p className="text-xs text-neutral-300 dark:text-neutral-200 hover:text-neutral-100 transition-colors cursor-default">
            Access exclusive trading communities and professional signals
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-4">
          <div className="bg-white/5 backdrop-blur border border-white/10 rounded-xl p-1 flex gap-1">
            <button
              onClick={() => setActiveTab('channels')}
              className={`px-4 py-2 text-xs font-medium rounded-lg transition-all duration-200 ${
                activeTab === 'channels'
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'text-neutral-300 hover:text-white hover:bg-white/10'
              }`}
            >
              All Channels
            </button>
            <button
              onClick={() => setActiveTab('secret')}
              className={`px-4 py-2 text-xs font-medium rounded-lg transition-all duration-200 ${
                activeTab === 'secret'
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                  : 'text-neutral-300 hover:text-white hover:bg-white/10'
              }`}
            >
              Exclusive
            </button>
          </div>
        </div>



        {/* Secret Channels Section */}
        {activeTab === 'secret' && (
          <div className="bg-gradient-to-br from-purple-900/50 via-pink-900/50 to-purple-900/50 backdrop-blur border border-purple-500/30 rounded-xl p-4 lg:p-6 transition-all duration-300 hover:border-purple-400/50 hover:shadow-lg hover:shadow-purple-500/20">
            <div className="text-center mb-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-purple-600/20 border border-purple-500/30 rounded-full mb-3">
                <span className="text-sm font-medium text-purple-300">EXCLUSIVE ACCESS</span>
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
                {secretPage === 0 ? 'Exclusive Channels' : 'Elite Exclusive Vault'}
              </h3>
              <p className="text-sm text-purple-200 max-w-md mx-auto">
                {secretPage === 0
                  ? 'Elite trading communities with restricted access and premium signals'
                  : 'Ultra-exclusive trading masters with legendary market insights'
                }
              </p>

              {/* Secret Page Navigation */}
              <div className="flex items-center justify-center gap-2 mt-4">
                <button
                  onClick={() => setSecretPage(0)}
                  className={`px-4 py-2 text-xs font-medium rounded-lg transition-all duration-200 ${
                    secretPage === 0
                      ? 'bg-purple-600 text-white shadow-lg'
                      : 'text-purple-300 hover:text-white hover:bg-purple-600/30'
                  }`}
                >
                  Vault 1
                </button>
                <button
                  onClick={() => setSecretPage(1)}
                  className={`px-4 py-2 text-xs font-medium rounded-lg transition-all duration-200 ${
                    secretPage === 1
                      ? 'bg-purple-600 text-white shadow-lg'
                      : 'text-purple-300 hover:text-white hover:bg-purple-600/30'
                  }`}
                >
                  Vault 2
                </button>
              </div>
            </div>

            {/* First Secret Page */}
            {secretPage === 0 && (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
                {/* Walsh Wealth Group */}
                <div className="group bg-white/10 border border-purple-300/20 rounded-xl p-4 hover:bg-white/15 hover:border-purple-300/40 transition-all duration-300 hover:scale-105 transform">
                  <div className="relative h-24 mb-3 rounded-lg overflow-hidden border border-purple-300/30">
                    <Image
                      src="https://cdn.builder.io/api/v1/image/assets%2F949b3be1f5d243f49cfb2ba688a6fdf4%2F6a67759f018447e3a7e074795bfc7236?format=webp&width=800"
                      alt="Walsh Wealth Group"
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <h4 className="text-sm font-bold text-white mb-2 group-hover:text-purple-200 transition-colors">
                    Walsh Wealth Group
                  </h4>
                  <p className="text-xs text-purple-200 group-hover:text-purple-100 transition-colors">
                    Elite wealth building strategies and premium financial insights
                  </p>
                </div>

                {/* The Haven */}
                <div className="group bg-white/10 border border-purple-300/20 rounded-xl p-4 hover:bg-white/15 hover:border-purple-300/40 transition-all duration-300 hover:scale-105 transform">
                  <div className="relative h-24 mb-3 rounded-lg overflow-hidden border border-purple-300/30">
                    <Image
                      src="https://cdn.builder.io/api/v1/image/assets%2F949b3be1f5d243f49cfb2ba688a6fdf4%2Fd7061b0bd24c407c8e47ceb0d6e7b490?format=webp&width=800"
                      alt="The Haven"
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <h4 className="text-sm font-bold text-white mb-2 group-hover:text-purple-200 transition-colors">
                    The Haven
                  </h4>
                  <p className="text-xs text-purple-200 group-hover:text-purple-100 transition-colors">
                    Safe harbor for professional traders with exclusive signals
                  </p>
                </div>

                {/* Dr. Profit */}
                <div className="group bg-white/10 border border-purple-300/20 rounded-xl p-4 hover:bg-white/15 hover:border-purple-300/40 transition-all duration-300 hover:scale-105 transform">
                  <div className="relative h-24 mb-3 rounded-lg overflow-hidden border border-purple-300/30">
                    <Image
                      src="https://cdn.builder.io/api/v1/image/assets%2F949b3be1f5d243f49cfb2ba688a6fdf4%2F87b8f6856ced45a98953ff2cc5c59028?format=webp&width=800"
                      alt="Dr. Profit"
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <h4 className="text-sm font-bold text-white mb-2 group-hover:text-purple-200 transition-colors">
                    Dr. Profit
                  </h4>
                  <p className="text-xs text-purple-200 group-hover:text-purple-100 transition-colors">
                    Advanced trading psychology and profit maximization strategies
                  </p>
                </div>

                {/* Crypto Bheem (Bheem Lounge) */}
                <div className="group bg-white/10 border border-purple-300/20 rounded-xl p-4 hover:bg-white/15 hover:border-purple-300/40 transition-all duration-300 hover:scale-105 transform">
                  <div className="relative h-24 mb-3 rounded-lg overflow-hidden border border-purple-300/30">
                    <Image
                      src="https://cdn.builder.io/api/v1/image/assets%2F949b3be1f5d243f49cfb2ba688a6fdf4%2F458e80fb51734574887510e18eb23fef?format=webp&width=800"
                      alt="Crypto Bheem"
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <h4 className="text-sm font-bold text-white mb-2 group-hover:text-purple-200 transition-colors">
                    Crypto Bheem
                  </h4>
                  <p className="text-xs text-purple-200 group-hover:text-purple-100 transition-colors">
                    Premium crypto signals and market analysis from expert traders
                  </p>
                </div>

                {/* Bluntz and Capital */}
                <div className="group bg-white/10 border border-purple-300/20 rounded-xl p-4 hover:bg-white/15 hover:border-purple-300/40 transition-all duration-300 hover:scale-105 transform">
                  <div className="relative h-24 mb-3 rounded-lg overflow-hidden border border-purple-300/30">
                    <Image
                      src="https://cdn.builder.io/api/v1/image/assets%2F949b3be1f5d243f49cfb2ba688a6fdf4%2F58edea39e23540a2bcb2d718fac0b9db?format=webp&width=800"
                      alt="Bluntz and Capital"
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <h4 className="text-sm font-bold text-white mb-2 group-hover:text-purple-200 transition-colors">
                    Bluntz and Capital
                  </h4>
                  <p className="text-xs text-purple-200 group-hover:text-purple-100 transition-colors">
                    High-risk, high-reward trading strategies and market insights
                  </p>
                </div>

                {/* Dragon Trades */}
                <div className="group bg-white/10 border border-purple-300/20 rounded-xl p-4 hover:bg-white/15 hover:border-purple-300/40 transition-all duration-300 hover:scale-105 transform">
                  <div className="relative h-24 mb-3 rounded-lg overflow-hidden border border-purple-300/30">
                    <Image
                      src="https://cdn.builder.io/api/v1/image/assets%2F949b3be1f5d243f49cfb2ba688a6fdf4%2Ff0022cd9f6e44fe48cfbfe5fda970d72?format=webp&width=800"
                      alt="Dragon Trades"
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <h4 className="text-sm font-bold text-white mb-2 group-hover:text-purple-200 transition-colors">
                    Dragon Trades
                  </h4>
                  <p className="text-xs text-purple-200 group-hover:text-purple-100 transition-colors">
                    Legendary trading techniques and exclusive market predictions
                  </p>
                </div>
              </div>
            )}

            {/* Second Secret Page */}
            {secretPage === 1 && (
              <div className="grid grid-cols-2 md:grid-cols-2 gap-4 max-w-3xl mx-auto">
                {/* Chroma Trading */}
                <div className="group bg-white/10 border border-purple-300/20 rounded-xl p-4 hover:bg-white/15 hover:border-purple-300/40 transition-all duration-300 hover:scale-105 transform">
                  <div className="relative h-24 mb-3 rounded-lg overflow-hidden border border-purple-300/30">
                    <Image
                      src="https://cdn.builder.io/api/v1/image/assets%2F949b3be1f5d243f49cfb2ba688a6fdf4%2Faa6ed6ce68b94e05bbbeb3432cdc7335?format=webp&width=800"
                      alt="Chroma Trading"
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <h4 className="text-sm font-bold text-white mb-2 group-hover:text-purple-200 transition-colors">
                    Chroma Trading
                  </h4>
                  <p className="text-xs text-purple-200 group-hover:text-purple-100 transition-colors">
                    Innovative color-coded trading strategies and market analysis
                  </p>
                </div>

                {/* Illusion Crypto */}
                <div className="group bg-white/10 border border-purple-300/20 rounded-xl p-4 hover:bg-white/15 hover:border-purple-300/40 transition-all duration-300 hover:scale-105 transform">
                  <div className="relative h-24 mb-3 rounded-lg overflow-hidden border border-purple-300/30">
                    <Image
                      src="https://cdn.builder.io/api/v1/image/assets%2F949b3be1f5d243f49cfb2ba688a6fdf4%2F69865d4e74b24d95b28879f5bb85f04a?format=webp&width=800"
                      alt="Illusion Crypto"
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <h4 className="text-sm font-bold text-white mb-2 group-hover:text-purple-200 transition-colors">
                    Illusion Crypto
                  </h4>
                  <p className="text-xs text-purple-200 group-hover:text-purple-100 transition-colors">
                    Mystical market insights and advanced crypto trading techniques
                  </p>
                </div>

                {/* Greeny's Crypto Trading */}
                <div className="group bg-white/10 border border-purple-300/20 rounded-xl p-4 hover:bg-white/15 hover:border-purple-300/40 transition-all duration-300 hover:scale-105 transform">
                  <div className="relative h-24 mb-3 rounded-lg overflow-hidden border border-purple-300/30">
                    <Image
                      src="https://cdn.builder.io/api/v1/image/assets%2F949b3be1f5d243f49cfb2ba688a6fdf4%2F87220be232ec46e1937a7c50b1545986?format=webp&width=800"
                      alt="Greeny's Crypto Trading"
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <h4 className="text-sm font-bold text-white mb-2 group-hover:text-purple-200 transition-colors">
                    Greeny's Crypto Trading
                  </h4>
                  <p className="text-xs text-purple-200 group-hover:text-purple-100 transition-colors">
                    Green-focused sustainable trading with profitable crypto strategies
                  </p>
                </div>

                {/* GG-shot */}
                <div className="group bg-white/10 border border-purple-300/20 rounded-xl p-4 hover:bg-white/15 hover:border-purple-300/40 transition-all duration-300 hover:scale-105 transform">
                  <div className="relative h-24 mb-3 rounded-lg overflow-hidden border border-purple-300/30">
                    <Image
                      src="https://cdn.builder.io/api/v1/image/assets%2F949b3be1f5d243f49cfb2ba688a6fdf4%2F596ecf09484f43d2b7f8760c77a4dea3?format=webp&width=800"
                      alt="GG-shot"
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <h4 className="text-sm font-bold text-white mb-2 group-hover:text-purple-200 transition-colors">
                    GG-shot
                  </h4>
                  <p className="text-xs text-purple-200 group-hover:text-purple-100 transition-colors">
                    Expert precision trading with game-changing market shots
                  </p>
                </div>
              </div>
            )}

            {/* Secret Access Notice */}
            <div className="mt-6 text-center p-4 bg-purple-900/30 border border-purple-500/30 rounded-lg">
              <div className="flex items-center justify-center gap-2 mb-2">
                <span className="text-sm">⚡</span>
                <span className="text-sm font-medium text-purple-300">EXCLUSIVE ACCESS REQUIRED</span>
                <span className="text-sm">⚡</span>
              </div>
              <p className="text-xs text-purple-200">
                These premium channels require special invitation and verification. Limited spots available.
              </p>
            </div>
          </div>
        )}

        {/* All Channels Section - Original Channel Showcase with all groups */}
        {activeTab === 'channels' && (
          <div className="relative bg-white/5 dark:bg-neutral-800/50 backdrop-blur border border-white/10 dark:border-neutral-700 rounded-xl p-3 lg:p-4 transition-all duration-300 hover:bg-white/8 hover:border-white/20 hover:shadow-lg hover:shadow-blue-500/5">
            {/* Navigation Arrows */}
            <button
              onClick={prevGroup}
              className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-200 group z-10 hover:scale-110 transform"
              aria-label="Previous channel group"
            >
              <ChevronLeft className="h-3 w-3 text-white group-hover:text-blue-300" />
            </button>

            <button
              onClick={nextGroup}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-200 group z-10 hover:scale-110 transform"
              aria-label="Next channel group"
            >
              <ChevronRight className="h-3 w-3 text-white group-hover:text-blue-300" />
            </button>

            {/* Group Content */}
            <div className="text-center max-w-md mx-auto">
              {/* Category Badge */}
              <div className="inline-flex items-center px-2 py-0.5 bg-blue-600/20 border border-blue-500/30 rounded-full mb-2">
                <span className="text-xs font-medium text-blue-300">
                  {currentGroup.category}
                </span>
              </div>

              {/* Group Title & Description */}
              <h3 className="text-base font-bold text-white dark:text-neutral-100 mb-1 hover:text-blue-200 transition-colors cursor-default">
                {currentGroup.title}
              </h3>
              <p className="text-xs text-neutral-300 dark:text-neutral-200 mb-3 hover:text-neutral-100 transition-colors cursor-default">
                {currentGroup.description}
              </p>

              {/* Channels Grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mb-3">
                {currentGroup.channels.map((channel) => (
                  <div
                    key={channel.name}
                    className="group bg-white/2 border border-white/2 rounded-lg p-2 hover:bg-white/3 hover:border-white/4 transition-all duration-300 hover:scale-105 transform cursor-pointer"
                  >
                    <div className="relative w-20 h-20 mx-auto mb-1 overflow-hidden rounded-lg">
                      <Image
                        src={channel.logo}
                        alt={channel.name}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                    <h4 className="text-xs font-semibold text-white dark:text-neutral-100 mb-0.5 group-hover:text-blue-200 transition-colors truncate">
                      {channel.name}
                    </h4>
                    <p className="text-xs text-neutral-400 group-hover:text-neutral-300 transition-colors">
                      {channel.description}
                    </p>
                  </div>
                ))}
              </div>

              {/* View All Button */}
              <button className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-all duration-200 text-xs font-medium hover:scale-105 transform hover:shadow-lg">
                <span>View All {currentGroup.category} Channels</span>
                <ExternalLink className="h-2.5 w-2.5" />
              </button>
            </div>

            {/* Dots Navigation - only for channels */}
            <div className="flex items-center justify-center gap-2 mt-3">
              {channelGroups.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToGroup(index)}
                  className={`h-2 rounded-full transition-all duration-200 hover:scale-125 ${
                    index === currentIndex
                      ? 'bg-blue-500 w-6 shadow-lg shadow-blue-500/50'
                      : 'bg-white/30 hover:bg-white/60 w-2'
                  }`}
                  aria-label={`Go to channel group ${index + 1}`}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
