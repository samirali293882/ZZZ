'use client';

import { useState, useEffect } from 'react';
import { ExternalLink } from 'lucide-react';
import Image from "next/image";

export default function VolumeProfile() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="mx-auto max-w-6xl px-4">
      <div className={`relative bg-white/5 dark:bg-neutral-800/50 backdrop-blur border border-white/10 dark:border-neutral-700 rounded-xl p-4 lg:p-5 transition-all duration-300 hover:bg-white/8 hover:border-white/20 hover:shadow-lg hover:shadow-blue-500/5 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        {/* Side-by-side Grid Layout */}
        <div className="grid md:grid-cols-2 gap-6 items-center">
          {/* Image Section - Left Side */}
          <div className="group order-1">
            <div className="relative h-32 md:h-40 rounded-lg overflow-hidden border border-white/20 bg-gradient-to-br from-purple-900/20 to-green-900/20 hover:border-white/30 transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/10">
              <Image
                src="https://images.pexels.com/photos/7948043/pexels-photo-7948043.jpeg"
                alt="Volume Profile - Volume Analysis Tools"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent group-hover:from-black/30 transition-all duration-300"></div>

              {/* Floating badge */}
              <div className="absolute top-4 left-4 bg-purple-600/90 backdrop-blur text-white px-3 py-1 rounded-full text-xs font-medium">
                Volume-at-Price
              </div>
            </div>
          </div>

          {/* Content Section - Right Side */}
          <div className="space-y-6 order-2">
            <div>
              <h3 className="text-lg md:text-xl font-bold text-white dark:text-neutral-100 mb-3">
                Volume Profile
              </h3>
              <p className="text-xs md:text-sm text-neutral-300 dark:text-neutral-200 leading-relaxed mb-4">
                Volume Profile displays trading activity over a specified time period at various price levels. It helps identify areas of high and low trading activity, revealing where the most volume was traded.
              </p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
