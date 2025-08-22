'use client';

import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const etfData = [
  {
    id: 'market-share',
    src: 'https://www.theblock.co/data/crypto-markets/bitcoin-etf/bitcoin-spot-etf-market-share/embed',
    title: 'Spot Bitcoin ETF Market Share'
  },
  {
    id: 'spot-vs-futures',
    src: 'https://www.theblock.co/data/crypto-markets/bitcoin-etf/spot-vs-futures-bitcoin-etf-market-share/embed',
    title: 'Spot vs Futures Bitcoin ETF Market Share'
  },
  {
    id: 'blackrock-holdings',
    src: 'https://www.theblock.co/data/crypto-markets/bitcoin-etf/blackrock-bitcoin-etf-ibit-on-chain-holdings/embed',
    title: 'BlackRock Bitcoin ETF (IBIT) On-chain Holdings'
  },
  {
    id: 'ethereum-volumes',
    src: 'https://www.theblock.co/data/crypto-markets/ethereum-etf/cumulative-spot-ethereum-etf-volumes/embed',
    title: 'Cumulative Spot Ethereum ETF Volumes'
  },
  {
    id: 'blackrock-etha-aum',
    src: 'https://www.theblock.co/data/crypto-markets/ethereum-etf/blackrock-etha-aum/embed',
    title: 'BlackRock Ethereum ETF (ETHA) AUM'
  }
];

export default function ETFDataCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlay) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === etfData.length - 1 ? 0 : prevIndex + 1
      );
    }, 10000); // 10 seconds between auto-transitions

    return () => clearInterval(interval);
  }, [isAutoPlay]);

  const nextETF = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === etfData.length - 1 ? 0 : prevIndex + 1
    );
    setIsAutoPlay(false);
  };

  const prevETF = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? etfData.length - 1 : prevIndex - 1
    );
    setIsAutoPlay(false);
  };

  const goToETF = (index: number) => {
    setCurrentIndex(index);
    setIsAutoPlay(false);
  };

  const currentETF = etfData[currentIndex];

  return (
    <div className="py-4 border-t border-white/10">
      <div className="text-center mb-5">
        <h2 className="text-lg md:text-xl font-bold text-white dark:text-neutral-100 mb-2">
          ETF Data
        </h2>
      </div>

      {/* Carousel Container */}
      <div className="relative">
        {/* Navigation Arrows */}
        <button
          onClick={prevETF}
          className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-200 group z-10 hover:scale-110 transform shadow-lg hover:shadow-xl"
          aria-label="Previous ETF data"
        >
          <ChevronLeft className="h-5 w-5 text-white group-hover:text-blue-300 transition-colors duration-200" />
        </button>

        <button
          onClick={nextETF}
          className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-200 group z-10 hover:scale-110 transform shadow-lg hover:shadow-xl"
          aria-label="Next ETF data"
        >
          <ChevronRight className="h-5 w-5 text-white group-hover:text-blue-300 transition-colors duration-200" />
        </button>

        {/* ETF Content Container */}
        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {etfData.map((etf, index) => (
              <div key={etf.id} className="w-full flex-shrink-0">
                <div className="bg-white/5 dark:bg-neutral-800/50 backdrop-blur border border-white/10 dark:border-neutral-700 rounded-xl p-6 transition-all duration-300 hover:bg-white/8 hover:border-white/20 hover:shadow-lg hover:shadow-blue-500/5">
                  <div className="rounded-lg overflow-hidden border border-white/10">
                    <iframe
                      width="100%"
                      height="280"
                      frameBorder="0"
                      src={etf.src}
                      title={etf.title}
                      className="w-full"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dots Navigation */}
        <div className="flex items-center justify-center gap-2 mt-4">
          {etfData.map((_, index) => (
            <button
              key={index}
              onClick={() => goToETF(index)}
              className={`h-2 rounded-full transition-all duration-200 hover:scale-125 ${
                index === currentIndex
                  ? 'bg-blue-500 w-8 shadow-lg shadow-blue-500/50'
                  : 'bg-white/30 hover:bg-white/60 w-2'
              }`}
              aria-label={`Go to ${etfData[index].title}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
