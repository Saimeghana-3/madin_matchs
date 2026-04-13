import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import type { Product } from '@/types';

// Mock new arrivals data
const newArrivals: Product[] = [
  {
    id: '1',
    name: 'Royal Oak Automatic',
    brand: 'Audemars Piguet',
    price: 45000,
    description: 'Iconic octagonal bezel with integrated bracelet',
    image_url: '/images/product_1.jpg',
    stock: 3,
    featured: true,
    type: 'Automatic'
  },
  {
    id: '2',
    name: 'Speedmaster Moonwatch',
    brand: 'Omega',
    price: 6800,
    description: 'The first watch on the moon',
    image_url: '/images/product_2.jpg',
    stock: 5,
    featured: true,
    type: 'Chronograph'
  },
  {
    id: '4',
    name: 'Submariner Date',
    brand: 'Rolex',
    price: 9200,
    description: 'The ultimate diving watch',
    image_url: '/images/product_4.jpg',
    stock: 4,
    featured: true,
    type: 'Diver'
  }
];

export function NewArrivalsPage() {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className="min-h-screen bg-[#0B0B0C] pt-24 lg:pt-32 pb-20">
      <div className="px-6 lg:px-12">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <Sparkles className="w-5 h-5 text-[#C9A45C]" />
            <span className="micro-label">Just Arrived</span>
          </div>
          <h1 className="headline-lg text-[#F7F7F5] mb-4">
            NEW <span className="gold-text">ARRIVALS</span>
          </h1>
          <p className="body-text max-w-xl">
            Be the first to discover our latest acquisitions. Limited pieces added weekly.
          </p>
        </div>

        {/* Featured Banner */}
        <div className="relative mb-16 rounded-2xl overflow-hidden">
          <img
            src="/images/new_watch_detail.jpg"
            alt="New Arrivals"
            className="w-full h-[400px] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0C]/80 to-transparent" />
          <div className="absolute inset-0 flex flex-col justify-center px-8 lg:px-16">
            <span className="text-xs uppercase tracking-[0.18em] text-[#C9A45C] mb-4">
              This Week
            </span>
            <h2 className="text-3xl lg:text-5xl font-semibold font-['Cormorant_Garamond'] text-[#F7F7F5] mb-4 max-w-lg">
              FRESH DROPS FROM THE WORLD&apos;S FINEST BRANDS
            </h2>
            <Link
              to="/collection"
              className="inline-flex items-center gap-2 text-[#C9A45C] hover:text-[#D4B76A] transition-colors w-fit"
            >
              View Full Collection
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Products Grid */}
        <div className="mb-12">
          <h2 className="text-2xl font-semibold font-['Cormorant_Garamond'] text-[#F7F7F5] mb-8">
            Latest Additions
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {newArrivals.map((product) => (
              <Link
                key={product.id}
                to={`/product/${product.id}`}
                className="group block bg-[#141415] rounded-lg overflow-hidden border border-[#2A2A2B] hover:border-[#C9A45C]/50 transition-all duration-300"
              >
                {/* Image */}
                <div className="aspect-square overflow-hidden relative">
                  <img
                    src={product.image_url}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-[#C9A45C] text-[#0B0B0C] text-xs font-medium rounded-full">
                      NEW
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <p className="text-xs text-[#C9A45C] uppercase tracking-wider mb-2">
                    {product.brand}
                  </p>
                  <h3 className="text-lg font-medium text-[#F7F7F5] mb-2 group-hover:text-[#C9A45C] transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-sm text-[#B8B2A6] mb-4 line-clamp-2">
                    {product.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-semibold text-[#F7F7F5]">
                      {formatPrice(product.price)}
                    </span>
                    <span className="text-xs text-green-400 bg-green-500/20 px-2 py-1 rounded">
                      In Stock
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center py-12 border-t border-[#2A2A2B]">
          <p className="text-[#B8B2A6] mb-6">
            Want to be notified when new pieces arrive?
          </p>
          <Link
            to="/contact"
            className="btn-gold inline-flex items-center gap-3"
          >
            Subscribe to Updates
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
