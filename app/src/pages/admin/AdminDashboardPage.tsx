import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Wrench, 
  LogOut,
  DollarSign
} from 'lucide-react';

interface Stats {
  products: number;
  orders: number;
  repairs: number;
  revenue: number;
}

const navItems = [
  { label: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
  { label: 'Products', href: '/admin/products', icon: Package },
  { label: 'Orders', href: '/admin/orders', icon: ShoppingCart },
  { label: 'Repairs', href: '/admin/repairs', icon: Wrench },
];

export function AdminDashboardPage() {
  const navigate = useNavigate();
  const [stats, setStats] = useState<Stats>({
    products: 0,
    orders: 0,
    repairs: 0,
    revenue: 0
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check authentication
    const isAuthenticated = localStorage.getItem('adminAuthenticated');
    if (!isAuthenticated) {
      navigate('/admin');
      return;
    }

    // Simulate fetching stats
    const fetchStats = async () => {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setStats({
        products: 24,
        orders: 156,
        repairs: 43,
        revenue: 2847500
      });
      setIsLoading(false);
    };

    fetchStats();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('adminAuthenticated');
    navigate('/admin');
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const statCards = [
    { label: 'Total Products', value: stats.products, icon: Package, color: 'text-blue-400', bgColor: 'bg-blue-500/10' },
    { label: 'Total Orders', value: stats.orders, icon: ShoppingCart, color: 'text-green-400', bgColor: 'bg-green-500/10' },
    { label: 'Repair Requests', value: stats.repairs, icon: Wrench, color: 'text-orange-400', bgColor: 'bg-orange-500/10' },
    { label: 'Total Revenue', value: formatCurrency(stats.revenue), icon: DollarSign, color: 'text-[#C9A45C]', bgColor: 'bg-[#C9A45C]/10' },
  ];

  return (
    <div className="min-h-screen bg-[#0B0B0C] flex">
      {/* Sidebar */}
      <aside className="w-64 bg-[#141415] border-r border-[#2A2A2B] fixed h-full">
        <div className="p-6">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 bg-[#C9A45C]/10 rounded-lg flex items-center justify-center">
              <LayoutDashboard className="w-5 h-5 text-[#C9A45C]" />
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
                  item.href === '/admin/dashboard'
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
              Dashboard
            </h1>
            <p className="text-sm text-[#B8B2A6]">
              Welcome back! Here&apos;s what&apos;s happening today.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-[#B8B2A6]">
              {new Date().toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </span>
          </div>
        </div>

        {/* Stats Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-[#141415] p-6 rounded-xl border border-[#2A2A2B] animate-pulse">
                <div className="h-12 w-12 bg-[#2A2A2B] rounded-lg mb-4" />
                <div className="h-4 w-24 bg-[#2A2A2B] rounded mb-2" />
                <div className="h-8 w-16 bg-[#2A2A2B] rounded" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {statCards.map((stat, index) => (
              <div
                key={index}
                className="bg-[#141415] p-6 rounded-xl border border-[#2A2A2B] hover:border-[#C9A45C]/30 transition-colors"
              >
                <div className={`w-12 h-12 ${stat.bgColor} rounded-lg flex items-center justify-center mb-4`}>
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
                <p className="text-sm text-[#B8B2A6] mb-1">{stat.label}</p>
                <p className="text-2xl font-semibold text-[#F7F7F5]">{stat.value}</p>
              </div>
            ))}
          </div>
        )}

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Orders */}
          <div className="bg-[#141415] p-6 rounded-xl border border-[#2A2A2B]">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-[#F7F7F5]">Recent Orders</h3>
              <a href="/admin/orders" className="text-sm text-[#C9A45C] hover:text-[#D4B76A]">
                View All
              </a>
            </div>
            <div className="space-y-4">
              {[
                { customer: 'Ahmed Hassan', product: 'Royal Oak Automatic', amount: 45000, status: 'pending' },
                { customer: 'Mohammed Ali', product: 'Speedmaster Moonwatch', amount: 6800, status: 'confirmed' },
                { customer: 'Sarah Johnson', product: 'Submariner Date', amount: 9200, status: 'completed' },
              ].map((order, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-[#0B0B0C] rounded-lg">
                  <div>
                    <p className="text-sm font-medium text-[#F7F7F5]">{order.customer}</p>
                    <p className="text-xs text-[#B8B2A6]">{order.product}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-[#F7F7F5]">${order.amount.toLocaleString()}</p>
                    <span className={`text-xs px-2 py-1 rounded ${
                      order.status === 'completed' ? 'bg-green-500/20 text-green-400' :
                      order.status === 'confirmed' ? 'bg-blue-500/20 text-blue-400' :
                      'bg-yellow-500/20 text-yellow-400'
                    }`}>
                      {order.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Repairs */}
          <div className="bg-[#141415] p-6 rounded-xl border border-[#2A2A2B]">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-[#F7F7F5]">Recent Repair Requests</h3>
              <a href="/admin/repairs" className="text-sm text-[#C9A45C] hover:text-[#D4B76A]">
                View All
              </a>
            </div>
            <div className="space-y-4">
              {[
                { customer: 'Khalid Rahman', watch: 'Rolex Submariner', issue: 'Movement Service', status: 'pending' },
                { customer: 'Fatima Al-Rashid', watch: 'Omega Seamaster', issue: 'Battery Replacement', status: 'in_progress' },
                { customer: 'Omar Farooq', watch: 'Patek Philippe', issue: 'Strap Change', status: 'completed' },
              ].map((repair, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-[#0B0B0C] rounded-lg">
                  <div>
                    <p className="text-sm font-medium text-[#F7F7F5]">{repair.customer}</p>
                    <p className="text-xs text-[#B8B2A6]">{repair.watch} - {repair.issue}</p>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded ${
                    repair.status === 'completed' ? 'bg-green-500/20 text-green-400' :
                    repair.status === 'in_progress' ? 'bg-blue-500/20 text-blue-400' :
                    'bg-yellow-500/20 text-yellow-400'
                  }`}>
                    {repair.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-6 bg-[#141415] p-6 rounded-xl border border-[#2A2A2B]">
          <h3 className="text-lg font-semibold text-[#F7F7F5] mb-4">Quick Actions</h3>
          <div className="flex flex-wrap gap-4">
            <a
              href="/admin/products"
              className="flex items-center gap-2 px-4 py-2 bg-[#C9A45C]/10 text-[#C9A45C] rounded-lg hover:bg-[#C9A45C]/20 transition-colors"
            >
              <Package className="w-4 h-4" />
              Add New Product
            </a>
            <a
              href="/admin/orders"
              className="flex items-center gap-2 px-4 py-2 bg-blue-500/10 text-blue-400 rounded-lg hover:bg-blue-500/20 transition-colors"
            >
              <ShoppingCart className="w-4 h-4" />
              View Orders
            </a>
            <a
              href="/admin/repairs"
              className="flex items-center gap-2 px-4 py-2 bg-orange-500/10 text-orange-400 rounded-lg hover:bg-orange-500/20 transition-colors"
            >
              <Wrench className="w-4 h-4" />
              Manage Repairs
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
