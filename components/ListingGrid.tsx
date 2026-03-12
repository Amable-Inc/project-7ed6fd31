'use client';

import { Star } from 'lucide-react';

const listings = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80',
    location: 'Malibu, California',
    host: 'Beach House',
    dates: 'Apr 15-20',
    price: 450,
    rating: 4.95,
    reviews: 127
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80',
    location: 'Aspen, Colorado',
    host: 'Mountain Cabin',
    dates: 'May 1-6',
    price: 380,
    rating: 4.89,
    reviews: 95
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?w=800&q=80',
    location: 'Bali, Indonesia',
    host: 'Villa with pool',
    dates: 'Jun 10-17',
    price: 280,
    rating: 4.98,
    reviews: 203
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80',
    location: 'Paris, France',
    host: 'Luxury Apartment',
    dates: 'Jul 5-12',
    price: 520,
    rating: 4.92,
    reviews: 164
  },
  {
    id: 5,
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
    location: 'Lake Tahoe, Nevada',
    host: 'Lakehouse retreat',
    dates: 'Aug 20-27',
    price: 420,
    rating: 4.87,
    reviews: 88
  },
  {
    id: 6,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
    location: 'Miami, Florida',
    host: 'Modern Beach House',
    dates: 'Sep 3-10',
    price: 550,
    rating: 4.93,
    reviews: 142
  },
  {
    id: 7,
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
    location: 'Tokyo, Japan',
    host: 'Urban Loft',
    dates: 'Oct 15-20',
    price: 320,
    rating: 4.91,
    reviews: 176
  },
  {
    id: 8,
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80',
    location: 'Santorini, Greece',
    host: 'Cave House',
    dates: 'Nov 5-12',
    price: 480,
    rating: 4.96,
    reviews: 201
  },
  {
    id: 9,
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&q=80',
    location: 'Tulum, Mexico',
    host: 'Beachfront Villa',
    dates: 'Dec 10-17',
    price: 390,
    rating: 4.88,
    reviews: 134
  },
  {
    id: 10,
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
    location: 'New York, USA',
    host: 'Penthouse',
    dates: 'Jan 8-15',
    price: 680,
    rating: 4.94,
    reviews: 189
  },
  {
    id: 11,
    image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800&q=80',
    location: 'Swiss Alps, Switzerland',
    host: 'Chalet',
    dates: 'Feb 12-19',
    price: 590,
    rating: 4.99,
    reviews: 156
  },
  {
    id: 12,
    image: 'https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?w=800&q=80',
    location: 'Barcelona, Spain',
    host: 'Gothic Quarter Flat',
    dates: 'Mar 5-12',
    price: 340,
    rating: 4.86,
    reviews: 112
  },
];

export default function ListingGrid() {
  return (
    <div className="max-w-[1760px] mx-auto px-6 lg:px-20 py-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {listings.map((listing) => (
          <div key={listing.id} className="group cursor-pointer">
            <div className="relative aspect-square mb-3 overflow-hidden rounded-xl">
              <img
                src={listing.image}
                alt={listing.location}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <button className="absolute top-3 right-3 p-2 hover:scale-110 transition">
                <svg
                  className="w-6 h-6 fill-none stroke-white stroke-2 drop-shadow-lg"
                  viewBox="0 0 24 24"
                >
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
              </button>
            </div>
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-gray-900 truncate">{listing.location}</h3>
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-black" />
                  <span className="text-sm font-medium">{listing.rating}</span>
                  <span className="text-sm text-gray-600">({listing.reviews})</span>
                </div>
              </div>
              <p className="text-gray-600 text-sm truncate">{listing.host}</p>
              <p className="text-gray-600 text-sm">{listing.dates}</p>
              <p className="text-gray-900 font-semibold">
                ${listing.price} <span className="font-normal">night</span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
