import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Wrench, 
  LogOut,
  Plus,
  Search,
  Edit2,
  Trash2,
  X,
  Upload,
  Check
} from 'lucide-react';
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

const navItems = [
  { label: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
  { label: 'Products', href: '/admin/products', icon: Package },
  { label: 'Orders', href: '/admin/orders', icon: ShoppingCart },
  { label: 'Repairs', href: '/admin/repairs', icon: Wrench },
];

export function AdminProductsPage() {
  const navigate = useNavigate();
  const [products, setProducts] = useState<Product[]>(mockProducts);
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isDeleting, setIsDeleting] = useState<string | null>(null);

  useEffect(() => {
    const isAuthenticated = localStorage.getItem('adminAuthenticated');
    if (!isAuthenticated) {
      navigate('/admin');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('adminAuthenticated');
    navigate('/admin');
  };

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.brand.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this product?')) return;
    
    setIsDeleting(id);
    await new Promise(resolve => setTimeout(resolve, 500));
    setProducts(products.filter(p => p.id !== id));
    setIsDeleting(null);
  };

  const handleSave = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const newProduct: Product = {
      id: editingProduct?.id || Math.random().toString(36).substr(2, 9),
      name: formData.get('name') as string,
      brand: formData.get('brand') as string,
      price: Number(formData.get('price')),
      description: formData.get('description') as string,
      image_url: editingProduct?.image_url || '/images/product_1.jpg',
      stock: Number(formData.get('stock')),
      featured: formData.get('featured') === 'on',
      type: formData.get('type') as string,
    };

    if (editingProduct) {
      setProducts(products.map(p => p.id === editingProduct.id ? newProduct : p));
    } else {
      setProducts([...products, newProduct]);
    }

    setIsModalOpen(false);
    setEditingProduct(null);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className="min-h-screen bg-[#0B0B0C] flex">
      {/* Sidebar */}
      <aside className="w-64 bg-[#141415] border-r border-[#2A2A2B] fixed h-full">
        <div className="p-6">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 bg-[#C9A45C]/10 rounded-lg flex items-center justify-center">
              <Package className="w-5 h-5 text-[#C9A45C]" />
            </div>
            <div>
              <h2 className="text-lg font-semibold font-['Cormorant_Garamond'] text-[#F7F7F5]">
                Admin
              </h2>
              <p className="text-xs text-[#B8B2A6]">Madina Watch</p>
            </div>
          </div>

          <nav className="space-y-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  item.href === '/admin/products'
                    ? 'bg-[#C9A45C]/10 text-[#C9A45C]'
                    : 'text-[#B8B2A6] hover:bg-[#2A2A2B] hover:text-[#F7F7F5]'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span className="text-sm">{item.label}</span>
              </a>
            ))}
          </nav>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-[#2A2A2B]">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 w-full text-[#B8B2A6] hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span className="text-sm">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-3xl font-semibold font-['Cormorant_Garamond'] text-[#F7F7F5] mb-2">
              Products
            </h1>
            <p className="text-sm text-[#B8B2A6]">
              Manage your watch collection
            </p>
          </div>
          <button
            onClick={() => {
              setEditingProduct(null);
              setIsModalOpen(true);
            }}
            className="flex items-center gap-2 px-4 py-2 bg-[#C9A45C] text-[#0B0B0C] rounded-lg hover:bg-[#D4B76A] transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Product
          </button>
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#B8B2A6]" />
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-[#141415] border border-[#2A2A2B] rounded-lg text-[#F7F7F5] placeholder-[#5A5A5B] focus:outline-none focus:border-[#C9A45C] transition-colors"
          />
        </div>

        {/* Products Table */}
        <div className="bg-[#141415] rounded-xl border border-[#2A2A2B] overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#2A2A2B]">
                <th className="text-left px-6 py-4 text-xs uppercase tracking-wider text-[#B8B2A6]">Product</th>
                <th className="text-left px-6 py-4 text-xs uppercase tracking-wider text-[#B8B2A6]">Brand</th>
                <th className="text-left px-6 py-4 text-xs uppercase tracking-wider text-[#B8B2A6]">Price</th>
                <th className="text-left px-6 py-4 text-xs uppercase tracking-wider text-[#B8B2A6]">Stock</th>
                <th className="text-left px-6 py-4 text-xs uppercase tracking-wider text-[#B8B2A6]">Featured</th>
                <th className="text-right px-6 py-4 text-xs uppercase tracking-wider text-[#B8B2A6]">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product) => (
                <tr key={product.id} className="border-b border-[#2A2A2B] last:border-0 hover:bg-[#0B0B0C]/50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={product.image_url}
                        alt={product.name}
                        className="w-12 h-12 object-cover rounded-lg"
                      />
                      <span className="text-[#F7F7F5]">{product.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[#B8B2A6]">{product.brand}</td>
                  <td className="px-6 py-4 text-[#F7F7F5]">{formatPrice(product.price)}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-xs ${
                      product.stock > 0 ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                    }`}>
                      {product.stock}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {product.featured ? (
                      <Check className="w-5 h-5 text-[#C9A45C]" />
                    ) : (
                      <X className="w-5 h-5 text-[#5A5A5B]" />
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => {
                          setEditingProduct(product);
                          setIsModalOpen(true);
                        }}
                        className="p-2 text-[#B8B2A6] hover:text-[#C9A45C] hover:bg-[#C9A45C]/10 rounded-lg transition-colors"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(product.id)}
                        disabled={isDeleting === product.id}
                        className="p-2 text-[#B8B2A6] hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors disabled:opacity-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>

      {/* Add/Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80">
          <div className="bg-[#141415] rounded-2xl border border-[#2A2A2B] w-full max-w-lg max-h-[90vh] overflow-auto">
            <div className="p-6 border-b border-[#2A2A2B] flex items-center justify-between">
              <h2 className="text-xl font-semibold text-[#F7F7F5]">
                {editingProduct ? 'Edit Product' : 'Add New Product'}
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 text-[#B8B2A6] hover:text-[#F7F7F5] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-5">
              <div>
                <label className="block text-xs uppercase tracking-[0.15em] text-[#B8B2A6] mb-2">
                  Product Name
                </label>
                <input
                  type="text"
                  name="name"
                  defaultValue={editingProduct?.name}
                  required
                  className="w-full px-4 py-3 bg-[#0B0B0C] border border-[#2A2A2B] rounded-lg text-[#F7F7F5] placeholder-[#5A5A5B] focus:outline-none focus:border-[#C9A45C] transition-colors"
                  placeholder="e.g., Royal Oak Automatic"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-[0.15em] text-[#B8B2A6] mb-2">
                    Brand
                  </label>
                  <input
                    type="text"
                    name="brand"
                    defaultValue={editingProduct?.brand}
                    required
                    className="w-full px-4 py-3 bg-[#0B0B0C] border border-[#2A2A2B] rounded-lg text-[#F7F7F5] placeholder-[#5A5A5B] focus:outline-none focus:border-[#C9A45C] transition-colors"
                    placeholder="e.g., Rolex"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-[0.15em] text-[#B8B2A6] mb-2">
                    Type
                  </label>
                  <input
                    type="text"
                    name="type"
                    defaultValue={editingProduct?.type}
                    required
                    className="w-full px-4 py-3 bg-[#0B0B0C] border border-[#2A2A2B] rounded-lg text-[#F7F7F5] placeholder-[#5A5A5B] focus:outline-none focus:border-[#C9A45C] transition-colors"
                    placeholder="e.g., Automatic"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-[0.15em] text-[#B8B2A6] mb-2">
                    Price (USD)
                  </label>
                  <input
                    type="number"
                    name="price"
                    defaultValue={editingProduct?.price}
                    required
                    min="0"
                    className="w-full px-4 py-3 bg-[#0B0B0C] border border-[#2A2A2B] rounded-lg text-[#F7F7F5] placeholder-[#5A5A5B] focus:outline-none focus:border-[#C9A45C] transition-colors"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-[0.15em] text-[#B8B2A6] mb-2">
                    Stock
                  </label>
                  <input
                    type="number"
                    name="stock"
                    defaultValue={editingProduct?.stock}
                    required
                    min="0"
                    className="w-full px-4 py-3 bg-[#0B0B0C] border border-[#2A2A2B] rounded-lg text-[#F7F7F5] placeholder-[#5A5A5B] focus:outline-none focus:border-[#C9A45C] transition-colors"
                    placeholder="0"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.15em] text-[#B8B2A6] mb-2">
                  Description
                </label>
                <textarea
                  name="description"
                  defaultValue={editingProduct?.description}
                  required
                  rows={3}
                  className="w-full px-4 py-3 bg-[#0B0B0C] border border-[#2A2A2B] rounded-lg text-[#F7F7F5] placeholder-[#5A5A5B] focus:outline-none focus:border-[#C9A45C] transition-colors resize-none"
                  placeholder="Product description..."
                />
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  name="featured"
                  id="featured"
                  defaultChecked={editingProduct?.featured}
                  className="w-4 h-4 rounded border-[#2A2A2B] bg-[#0B0B0C] text-[#C9A45C] focus:ring-[#C9A45C]"
                />
                <label htmlFor="featured" className="text-sm text-[#B8B2A6]">
                  Featured Product
                </label>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.15em] text-[#B8B2A6] mb-2">
                  Product Image
                </label>
                <div className="border-2 border-dashed border-[#2A2A2B] rounded-lg p-8 text-center hover:border-[#C9A45C]/50 transition-colors cursor-pointer">
                  <Upload className="w-8 h-8 text-[#B8B2A6] mx-auto mb-3" />
                  <p className="text-sm text-[#B8B2A6]">
                    Click to upload or drag and drop
                  </p>
                  <p className="text-xs text-[#5A5A5B] mt-1">
                    PNG, JPG up to 5MB
                  </p>
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-3 border border-[#2A2A2B] text-[#B8B2A6] rounded-lg hover:border-[#F7F7F5] hover:text-[#F7F7F5] transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 bg-[#C9A45C] text-[#0B0B0C] rounded-lg hover:bg-[#D4B76A] transition-colors"
                >
                  {editingProduct ? 'Save Changes' : 'Add Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
