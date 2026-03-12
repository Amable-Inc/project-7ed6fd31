'use client';

import { Search, Globe, Menu, User } from 'lucide-react';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-[1760px] mx-auto px-6 lg:px-20">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center">
            <svg className="h-8 w-auto text-[#FF385C]" viewBox="0 0 102 32" fill="currentColor">
              <path d="M51.3 15.3c0 8.2-6.2 14.7-14.7 14.7-8.2 0-14.7-6.5-14.7-14.7S28.4.6 36.6.6c8.2 0 14.7 6.5 14.7 14.7zm-3.7 0c0-6.2-4.8-11-11-11s-11 4.8-11 11 4.8 11 11 11 11-4.8 11-11zM102 15.3c0 8.2-6.2 14.7-14.7 14.7-8.2 0-14.7-6.5-14.7-14.7S79.1.6 87.3.6c8.2 0 14.7 6.5 14.7 14.7zm-3.7 0c0-6.2-4.8-11-11-11s-11 4.8-11 11 4.8 11 11 11 11-4.8 11-11zM65.1 3.1v26.7h-3.7V3.1h3.7zM14.7 3.1c-4.5 0-8.5 2.5-10.5 6.2L.3 3.9C3.1 1.4 6.8 0 10.8 0c6.5 0 11.8 4.5 13.2 10.5h-3.9c-1.3-3.9-5-6.7-9.4-6.7v-.7zm0 23.8c4.4 0 8.1-2.8 9.4-6.7h3.9c-1.4 6-6.7 10.5-13.2 10.5-4 0-7.7-1.4-10.5-3.9l3.9-5.4c2 3.7 6 6.2 10.5 6.2v-.7z"/>
            </svg>
            <span className="ml-2 text-xl font-bold text-[#FF385C] hidden sm:inline">airbnb</span>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex items-center border border-gray-300 rounded-full shadow-sm hover:shadow-md transition cursor-pointer">
            <div className="px-6 py-2 border-r border-gray-300">
              <div className="text-sm font-semibold">Anywhere</div>
            </div>
            <div className="px-6 py-2 border-r border-gray-300">
              <div className="text-sm font-semibold">Any week</div>
            </div>
            <div className="px-6 py-2 pr-2 flex items-center">
              <div className="text-sm text-gray-600">Add guests</div>
              <div className="ml-3 bg-[#FF385C] rounded-full p-2">
                <Search className="h-4 w-4 text-white" />
              </div>
            </div>
          </div>

          {/* Right Menu */}
          <div className="flex items-center gap-3">
            <div className="hidden lg:block text-sm font-semibold px-4 py-3 rounded-full hover:bg-gray-100 cursor-pointer">
              Airbnb your home
            </div>
            <button className="p-2 hover:bg-gray-100 rounded-full">
              <Globe className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-2 border border-gray-300 rounded-full py-2 px-3 hover:shadow-md transition cursor-pointer">
              <Menu className="h-4 w-4" />
              <div className="bg-gray-700 rounded-full p-1">
                <User className="h-5 w-5 text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
