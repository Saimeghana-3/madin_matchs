import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Check, MessageCircle, Share2, Heart } from 'lucide-react';
import type { Product } from '@/types';

// Mock products data
const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Royal Oak Automatic',
    brand: 'Audemars Piguet',
    price: 45000,
    description: 'Iconic octagonal bezel with integrated bracelet. This legendary timepiece features a 41mm stainless steel case, blue Grande Tapisserie dial, and the renowned Calibre 4302 selfwinding movement with 70-hour power reserve.',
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
    description: 'The first watch on the moon. This iconic chronograph features a 42mm stainless steel case, black dial with tachymeter scale, and the legendary Calibre 3861 manual-winding movement.',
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
    description: 'Timeless elegance in rose gold. This exquisite dress watch features a 39mm rose gold case, ivory lacquered dial, and the ultra-thin Calibre 240 self-winding movement.',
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
    description: 'The ultimate diving watch. This legendary timepiece features a 41mm Oystersteel case, green bezel and dial, and the Calibre 3235 self-winding movement with 70-hour power reserve.',
    image_url: '/images/product_4.jpg',
    stock: 4,
    featured: true,
    type: 'Diver'
  }
];

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [isWishlisted, setIsWishlisted] = useState(false);
  
  const product = mockProducts.find(p => p.id === id);
  
  if (!product) {
    return (
      <div className="min-h-screen bg-[#0B0B0C] pt-24 lg:pt-32 pb-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-semibold text-[#F7F7F5] mb-4">Product Not Found</h1>
          <Link to="/collection" className="btn-gold">
            Back to Collection
          </Link>
        </div>
      </div>
    );
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(price);
  };

  const handleWhatsAppOrder = () => {
    const message = encodeURIComponent(
      `Hello Madina Watch,\n\nI'm interested in ordering:\n*${product.name}* by ${product.brand}\nPrice: ${formatPrice(product.price)}\n\nPlease let me know the next steps.\n\nThank you!`
    );
    window.open(`https://wa.me/97141234567?text=${message}`, '_blank');
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${product.name} - Madina Watch`,
          text: `Check out this ${product.name} by ${product.brand}`,
          url: window.location.href,
        });
      } catch (err) {
        console.log('Share cancelled');
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0B0C] pt-24 lg:pt-32 pb-20">
      <div className="px-6 lg:px-12">
        {/* Back Button */}
        <Link
          to="/collection"
          className="inline-flex items-center gap-2 text-[#B8B2A6] hover:text-[#F7F7F5] transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Collection
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Image */}
          <div className="aspect-square bg-[#141415] rounded-2xl overflow-hidden">
            <img
              src={product.image_url}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Details */}
          <div className="flex flex-col">
            {/* Brand */}
            <p className="text-sm text-[#C9A45C] uppercase tracking-wider mb-3">
              {product.brand}
            </p>

            {/* Name */}
            <h1 className="text-3xl lg:text-4xl font-semibold font-['Cormorant_Garamond'] text-[#F7F7F5] mb-4">
              {product.name}
            </h1>

            {/* Price */}
            <p className="text-2xl lg:text-3xl font-semibold text-[#F7F7F5] mb-6">
              {formatPrice(product.price)}
            </p>

            {/* Stock Status */}
            <div className="flex items-center gap-2 mb-8">
              <Check className={`w-5 h-5 ${product.stock > 0 ? 'text-green-400' : 'text-red-400'}`} />
              <span className={product.stock > 0 ? 'text-green-400' : 'text-red-400'}>
                {product.stock > 0 ? `In Stock (${product.stock} available)` : 'Out of Stock'}
              </span>
            </div>

            {/* Description */}
            <p className="text-[#B8B2A6] leading-relaxed mb-8">
              {product.description}
            </p>

            {/* Specs */}
            <div className="grid grid-cols-2 gap-4 mb-10">
              <div className="bg-[#141415] p-4 rounded-lg">
                <p className="text-xs text-[#B8B2A6] uppercase tracking-wider mb-1">Type</p>
                <p className="text-[#F7F7F5]">{product.type}</p>
              </div>
              <div className="bg-[#141415] p-4 rounded-lg">
                <p className="text-xs text-[#B8B2A6] uppercase tracking-wider mb-1">Reference</p>
                <p className="text-[#F7F7F5]">REF-{product.id.padStart(6, '0')}</p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <button
                onClick={handleWhatsAppOrder}
                disabled={product.stock === 0}
                className="flex-1 py-4 bg-[#25D366] text-white rounded-full font-medium tracking-wider text-sm uppercase hover:bg-[#128C7E] transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-5 h-5" />
                Order via WhatsApp
              </button>
              
              <button
                onClick={() => setIsWishlisted(!isWishlisted)}
                className={`p-4 rounded-full border transition-colors ${
                  isWishlisted 
                    ? 'bg-red-500/20 border-red-500 text-red-400' 
                    : 'border-[#2A2A2B] text-[#B8B2A6] hover:text-[#F7F7F5] hover:border-[#F7F7F5]'
                }`}
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
              </button>
              
              <button
                onClick={handleShare}
                className="p-4 rounded-full border border-[#2A2A2B] text-[#B8B2A6] hover:text-[#F7F7F5] hover:border-[#F7F7F5] transition-colors"
              >
                <Share2 className="w-5 h-5" />
              </button>
            </div>

            {/* Note */}
            <p className="text-xs text-[#B8B2A6]/60">
              All watches come with original box, papers, and our 2-year warranty. 
              Authentication guaranteed.
            </p>
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-20">
          <h2 className="text-2xl font-semibold font-['Cormorant_Garamond'] text-[#F7F7F5] mb-8">
            You May Also Like
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {mockProducts
              .filter(p => p.id !== product.id)
              .slice(0, 3)
              .map((relatedProduct) => (
                <Link
                  key={relatedProduct.id}
                  to={`/product/${relatedProduct.id}`}
                  className="group block bg-[#141415] rounded-lg overflow-hidden border border-[#2A2A2B] hover:border-[#C9A45C]/50 transition-all duration-300"
                >
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={relatedProduct.image_url}
                      alt={relatedProduct.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-[#C9A45C] uppercase tracking-wider mb-1">
                      {relatedProduct.brand}
                    </p>
                    <h3 className="text-sm font-medium text-[#F7F7F5] group-hover:text-[#C9A45C] transition-colors">
                      {relatedProduct.name}
                    </h3>
                    <p className="text-sm text-[#B8B2A6] mt-1">
                      {formatPrice(relatedProduct.price)}
                    </p>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
