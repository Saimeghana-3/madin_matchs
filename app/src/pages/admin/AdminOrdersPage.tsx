import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Wrench, 
  LogOut,
  Search
} from 'lucide-react';

interface Order {
  id: string;
  customer_name: string;
  phone: string;
  product_name: string;
  product_brand: string;
  amount: number;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  date: string;
}

const mockOrders: Order[] = [
  {
    id: 'ORD-001',
    customer_name: 'Ahmed Hassan',
    phone: '+971 50 123 4567',
    product_name: 'Royal Oak Automatic',
    product_brand: 'Audemars Piguet',
    amount: 45000,
    status: 'pending',
    date: '2024-01-15'
  },
  {
    id: 'ORD-002',
    customer_name: 'Mohammed Ali',
    phone: '+971 55 987 6543',
    product_name: 'Speedmaster Moonwatch',
    product_brand: 'Omega',
    amount: 6800,
    status: 'confirmed',
    date: '2024-01-14'
  },
  {
    id: 'ORD-003',
    customer_name: 'Sarah Johnson',
    phone: '+971 52 456 7890',
    product_name: 'Submariner Date',
    product_brand: 'Rolex',
    amount: 9200,
    status: 'completed',
    date: '2024-01-12'
  },
  {
    id: 'ORD-004',
    customer_name: 'Khalid Rahman',
    phone: '+971 56 789 0123',
    product_name: 'Calatrava Dress Watch',
    product_brand: 'Patek Philippe',
    amount: 28500,
    status: 'cancelled',
    date: '2024-01-10'
  }
];

const navItems = [
  { label: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
  { label: 'Products', href: '/admin/products', icon: Package },
  { label: 'Orders', href: '/admin/orders', icon: ShoppingCart },
  { label: 'Repairs', href: '/admin/repairs', icon: Wrench },
];

export function AdminOrdersPage() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState<Order[]>(mockOrders);
  const [searchQuery, setSearchQuery] = useState('');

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

  const handleStatusChange = (orderId: string, newStatus: Order['status']) => {
    setOrders(orders.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
  };

  const filteredOrders = orders.filter(order =>
    order.customer_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    order.product_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    order.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
              <ShoppingCart className="w-5 h-5 text-[#C9A45C]" />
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
                  item.href === '/admin/orders'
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
              Orders
            </h1>
            <p className="text-sm text-[#B8B2A6]">
              Manage customer orders
            </p>
          </div>
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#B8B2A6]" />
          <input
            type="text"
            placeholder="Search orders..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-[#141415] border border-[#2A2A2B] rounded-lg text-[#F7F7F5] placeholder-[#5A5A5B] focus:outline-none focus:border-[#C9A45C] transition-colors"
          />
        </div>

        {/* Orders Table */}
        <div className="bg-[#141415] rounded-xl border border-[#2A2A2B] overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#2A2A2B]">
                <th className="text-left px-6 py-4 text-xs uppercase tracking-wider text-[#B8B2A6]">Order ID</th>
                <th className="text-left px-6 py-4 text-xs uppercase tracking-wider text-[#B8B2A6]">Customer</th>
                <th className="text-left px-6 py-4 text-xs uppercase tracking-wider text-[#B8B2A6]">Product</th>
                <th className="text-left px-6 py-4 text-xs uppercase tracking-wider text-[#B8B2A6]">Amount</th>
                <th className="text-left px-6 py-4 text-xs uppercase tracking-wider text-[#B8B2A6]">Date</th>
                <th className="text-left px-6 py-4 text-xs uppercase tracking-wider text-[#B8B2A6]">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order) => (
                <tr key={order.id} className="border-b border-[#2A2A2B] last:border-0 hover:bg-[#0B0B0C]/50">
                  <td className="px-6 py-4 text-[#C9A45C] font-medium">{order.id}</td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-[#F7F7F5]">{order.customer_name}</p>
                      <p className="text-xs text-[#B8B2A6]">{order.phone}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-[#F7F7F5]">{order.product_name}</p>
                      <p className="text-xs text-[#B8B2A6]">{order.product_brand}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[#F7F7F5]">{formatPrice(order.amount)}</td>
                  <td className="px-6 py-4 text-[#B8B2A6]">{order.date}</td>
                  <td className="px-6 py-4">
                    <select
                      value={order.status}
                      onChange={(e) => handleStatusChange(order.id, e.target.value as Order['status'])}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border-0 cursor-pointer ${
                        order.status === 'completed' ? 'bg-green-500/20 text-green-400' :
                        order.status === 'confirmed' ? 'bg-blue-500/20 text-blue-400' :
                        order.status === 'cancelled' ? 'bg-red-500/20 text-red-400' :
                        'bg-yellow-500/20 text-yellow-400'
                      }`}
                    >
                      <option value="pending">Pending</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="completed">Completed</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Summary */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            { label: 'Total Orders', value: orders.length, color: 'text-[#F7F7F5]' },
            { label: 'Pending', value: orders.filter(o => o.status === 'pending').length, color: 'text-yellow-400' },
            { label: 'Confirmed', value: orders.filter(o => o.status === 'confirmed').length, color: 'text-blue-400' },
            { label: 'Completed', value: orders.filter(o => o.status === 'completed').length, color: 'text-green-400' },
          ].map((stat, index) => (
            <div key={index} className="bg-[#141415] p-4 rounded-xl border border-[#2A2A2B]">
              <p className="text-xs text-[#B8B2A6] uppercase tracking-wider mb-1">{stat.label}</p>
              <p className={`text-2xl font-semibold ${stat.color}`}>{stat.value}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
