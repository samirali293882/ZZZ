'use client';

import Link from "next/link";
import Navigation from "./Navigation";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-neutral-900 bg-[#0b0b0e]/60 backdrop-blur dark:border-neutral-700 dark:bg-gray-900/60 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Link href="/" className="text-white font-semibold tracking-tight dark:text-neutral-100 transition-colors duration-300">
            TradersPool
          </Link>
        </div>
        <Navigation />
      </div>
    </header>
  );
}
