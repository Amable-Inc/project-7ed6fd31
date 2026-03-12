'use client';

import { Waves, Home, Mountain, Palmtree, Castle, TreePine, Flame, Sparkles } from 'lucide-react';

const categories = [
  { icon: Waves, label: 'Beachfront' },
  { icon: Home, label: 'Cabins' },
  { icon: Mountain, label: 'Amazing views' },
  { icon: Palmtree, label: 'Tropical' },
  { icon: Castle, label: 'Castles' },
  { icon: TreePine, label: 'Countryside' },
  { icon: Flame, label: 'Trending' },
  { icon: Sparkles, label: 'OMG!' },
];

export default function Categories() {
  return (
    <div className="border-b border-gray-200">
      <div className="max-w-[1760px] mx-auto px-6 lg:px-20">
        <div className="flex items-center gap-8 py-4 overflow-x-auto scrollbar-hide">
          {categories.map((category) => (
            <button
              key={category.label}
              className="flex flex-col items-center gap-2 pb-3 border-b-2 border-transparent hover:border-gray-300 hover:text-black transition text-gray-600 min-w-fit"
            >
              <category.icon className="h-6 w-6" />
              <span className="text-xs font-semibold whitespace-nowrap">{category.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
