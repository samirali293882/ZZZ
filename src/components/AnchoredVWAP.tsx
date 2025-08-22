'use client';

import { LineChart, TrendingUp } from 'lucide-react';

export default function AnchoredVWAP() {
  return (
    <div className="bg-white/5 dark:bg-neutral-800/50 backdrop-blur border border-white/10 dark:border-neutral-700 rounded-2xl p-6 transition-all duration-300 hover:bg-white/8 hover:border-white/20 hover:shadow-lg hover:shadow-blue-500/10 h-fit">
      <div className="grid md:grid-cols-[1fr_2fr] gap-6 items-center">
        {/* Chart Section */}
        <div className="group order-2 md:order-1">
          <div className="relative h-32 md:h-40 rounded-xl overflow-hidden border border-white/20 bg-gradient-to-br from-blue-600/20 to-purple-600/20 hover:border-white/30 transition-all duration-300 hover:shadow-xl">
            <img
              src="https://cdn.builder.io/api/v1/image/assets%2F760f2099a5f24acf89f8281c78406ba3%2F5a9b987a14354793a936fe91505186c1?format=webp&width=800"
              alt="Anchored VWAP Chart"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent group-hover:from-black/50 transition-all duration-300"></div>

            {/* Floating badge */}
            <div className="absolute top-4 left-4 bg-blue-600/90 backdrop-blur text-white px-3 py-1.5 rounded-full text-sm font-medium">
              <LineChart className="h-4 w-4 inline mr-2" />
              A-VWAP
            </div>

            {/* Chart overlay icon */}
            <div className="absolute bottom-4 right-4 p-2 bg-white/10 backdrop-blur rounded-lg group-hover:bg-white/20 transition-all duration-300">
              <TrendingUp className="h-5 w-5 text-white" />
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="space-y-4 order-1 md:order-2">
          <div>
            <h3 className="text-lg md:text-xl font-bold text-white dark:text-neutral-100 mb-3">
              Anchored VWAP
            </h3>
            <p className="text-xs md:text-sm text-neutral-300 dark:text-neutral-200 leading-relaxed">
              Anchored VWAP calculates the volume-weighted average price from a specific user-chosen starting point, like a key event or price extreme. It integrates both price and volume data to reveal fair value levels and potential support/resistance zones over time. Traders use it for context-specific analysis, such as post-earnings or highs/lows, offering insights into buyer/seller dynamics.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
