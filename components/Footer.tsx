'use client';

import { Globe } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50 mt-12">
      <div className="max-w-[1760px] mx-auto px-6 lg:px-20 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-semibold mb-3">Support</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="hover:underline cursor-pointer">Help Center</li>
              <li className="hover:underline cursor-pointer">AirCover</li>
              <li className="hover:underline cursor-pointer">Safety information</li>
              <li className="hover:underline cursor-pointer">Supporting people with disabilities</li>
              <li className="hover:underline cursor-pointer">Cancellation options</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-3">Community</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="hover:underline cursor-pointer">Airbnb.org: disaster relief housing</li>
              <li className="hover:underline cursor-pointer">Combating discrimination</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-3">Hosting</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="hover:underline cursor-pointer">Airbnb your home</li>
              <li className="hover:underline cursor-pointer">AirCover for Hosts</li>
              <li className="hover:underline cursor-pointer">Explore hosting resources</li>
              <li className="hover:underline cursor-pointer">Visit our community forum</li>
              <li className="hover:underline cursor-pointer">How to host responsibly</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-200 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-600">
          <div className="flex flex-wrap items-center gap-4">
            <span>© 2024 Airbnb, Inc.</span>
            <span>·</span>
            <span className="hover:underline cursor-pointer">Privacy</span>
            <span>·</span>
            <span className="hover:underline cursor-pointer">Terms</span>
            <span>·</span>
            <span className="hover:underline cursor-pointer">Sitemap</span>
          </div>
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 hover:underline">
              <Globe className="h-4 w-4" />
              <span className="font-semibold">English (US)</span>
            </button>
            <button className="hover:underline font-semibold">$ USD</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
