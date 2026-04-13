import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Filter, ChevronDown, Search } from 'lucide-react';
import type { Product } from '@/types';

// Mock products data
const mockProducts: Product[] = [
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
    id: '3',
    name: 'Calatrava Dress Watch',
    brand: 'Patek Philippe',
    price: 28500,
    description: 'Timeless elegance in rose gold',
    image_url: '/images/product_3.jpg',
    stock: 2,
    featured: false,
    type: 'Dress'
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

const brands = ['All Brands', 'Rolex', 'Omega', 'Patek Philippe', 'Audemars Piguet'];
const types = ['All Types', 'Automatic', 'Chronograph', 'Dress', 'Diver'];
const priceRanges = [
  { label: 'All Prices', min: 0, max: Infinity },
  { label: 'Under $5,000', min: 0, max: 5000 },
  { label: '$5,000 - $10,000', min: 5000, max: 10000 },
  { label: '$10,000 - $50,000', min: 10000, max: 50000 },
  { label: 'Over $50,000', min: 50000, max: Infinity }
];

export function CollectionPage() {
  const [products] = useState<Product[]>(mockProducts);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(mockProducts);
  const [selectedBrand, setSelectedBrand] = useState('All Brands');
  const [selectedType, setSelectedType] = useState('All Types');
  const [selectedPriceRange, setSelectedPriceRange] = useState(priceRanges[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  useEffect(() => {
    let filtered = products;

    // Filter by brand
    if (selectedBrand !== 'All Brands') {
      filtered = filtered.filter(p => p.brand === selectedBrand);
    }

    // Filter by type
    if (selectedType !== 'All Types') {
      filtered = filtered.filter(p => p.type === selectedType);
    }

    // Filter by price
    filtered = filtered.filter(
      p => p.price >= selectedPriceRange.min && p.price <= selectedPriceRange.max
    );

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        p =>
          p.name.toLowerCase().includes(query) ||
          p.brand.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query)
      );
    }

    setFilteredProducts(filtered);
  }, [selectedBrand, selectedType, selectedPriceRange, searchQuery, products]);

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
          <span className="micro-label mb-4 block">Our Collection</span>
          <h1 className="headline-lg text-[#F7F7F5] mb-4">
            CURATED <span className="gold-text">TIMEPIECES</span>
          </h1>
          <p className="body-text max-w-xl">
            Discover our carefully selected collection of luxury watches from the world&apos;s most prestigious brands.
          </p>
        </div>

        {/* Filters */}
        <div className="mb-10">
          {/* Search Bar */}
          <div className="relative mb-6">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#B8B2A6]" />
            <input
              type="text"
              placeholder="Search watches..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full lg:w-96 pl-12 pr-4 py-3 bg-[#141415] border border-[#2A2A2B] rounded-lg text-[#F7F7F5] placeholder-[#5A5A5B] focus:outline-none focus:border-[#C9A45C] transition-colors"
            />
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="flex items-center gap-2 px-4 py-2 border border-[#C9A45C]/50 rounded-full text-sm text-[#B8B2A6] hover:text-[#F7F7F5] hover:border-[#C9A45C] transition-colors"
            >
              <Filter className="w-4 h-4" />
              Filters
              <ChevronDown className={`w-4 h-4 transition-transform ${isFilterOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* Active Filters */}
            {selectedBrand !== 'All Brands' && (
              <span className="px-3 py-1 bg-[#C9A45C]/20 text-[#C9A45C] text-xs rounded-full">
                {selectedBrand}
              </span>
            )}
            {selectedType !== 'All Types' && (
              <span className="px-3 py-1 bg-[#C9A45C]/20 text-[#C9A45C] text-xs rounded-full">
                {selectedType}
              </span>
            )}
            {selectedPriceRange.label !== 'All Prices' && (
              <span className="px-3 py-1 bg-[#C9A45C]/20 text-[#C9A45C] text-xs rounded-full">
                {selectedPriceRange.label}
              </span>
            )}
          </div>

          {/* Filter Dropdown */}
          {isFilterOpen && (
            <div className="mt-6 p-6 bg-[#141415] border border-[#2A2A2B] rounded-lg grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Brand Filter */}
              <div>
                <label className="block text-xs uppercase tracking-[0.15em] text-[#B8B2A6] mb-3">
                  Brand
                </label>
                <select
                  value={selectedBrand}
                  onChange={(e) => setSelectedBrand(e.target.value)}
                  className="w-full px-4 py-2 bg-[#0B0B0C] border border-[#2A2A2B] rounded-lg text-[#F7F7F5] focus:outline-none focus:border-[#C9A45C]"
                >
                  {brands.map(brand => (
                    <option key={brand} value={brand}>{brand}</option>
                  ))}
                </select>
              </div>

              {/* Type Filter */}
              <div>
                <label className="block text-xs uppercase tracking-[0.15em] text-[#B8B2A6] mb-3">
                  Type
                </label>
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="w-full px-4 py-2 bg-[#0B0B0C] border border-[#2A2A2B] rounded-lg text-[#F7F7F5] focus:outline-none focus:border-[#C9A45C]"
                >
                  {types.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              {/* Price Filter */}
              <div>
                <label className="block text-xs uppercase tracking-[0.15em] text-[#B8B2A6] mb-3">
                  Price Range
                </label>
                <select
                  value={selectedPriceRange.label}
                  onChange={(e) => setSelectedPriceRange(priceRanges.find(r => r.label === e.target.value) || priceRanges[0])}
                  className="w-full px-4 py-2 bg-[#0B0B0C] border border-[#2A2A2B] rounded-lg text-[#F7F7F5] focus:outline-none focus:border-[#C9A45C]"
                >
                  {priceRanges.map(range => (
                    <option key={range.label} value={range.label}>{range.label}</option>
                  ))}
                </select>
              </div>
            </div>
          )}
        </div>

        {/* Results Count */}
        <p className="text-sm text-[#B8B2A6] mb-6">
          Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'watch' : 'watches'}
        </p>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <Link
                key={product.id}
                to={`/product/${product.id}`}
                className="group block bg-[#141415] rounded-lg overflow-hidden border border-[#2A2A2B] hover:border-[#C9A45C]/50 transition-all duration-300"
              >
                {/* Image */}
                <div className="aspect-square overflow-hidden">
                  <img
                    src={product.image_url}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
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
                    <span className={`text-xs px-2 py-1 rounded ${
                      product.stock > 0 
                        ? 'bg-green-500/20 text-green-400' 
                        : 'bg-red-500/20 text-red-400'
                    }`}>
                      {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-[#B8B2A6] mb-4">No watches found matching your criteria.</p>
            <button
              onClick={() => {
                setSelectedBrand('All Brands');
                setSelectedType('All Types');
                setSelectedPriceRange(priceRanges[0]);
                setSearchQuery('');
              }}
              className="btn-gold"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
