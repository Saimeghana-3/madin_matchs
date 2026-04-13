import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Wrench, 
  LogOut,
  Search,
  MessageSquare
} from 'lucide-react';

interface RepairRequest {
  id: string;
  name: string;
  phone: string;
  watch_brand: string;
  issue: string;
  status: 'pending' | 'in_progress' | 'completed';
  date: string;
}

const mockRepairs: RepairRequest[] = [
  {
    id: 'REP-001',
    name: 'Khalid Rahman',
    phone: '+971 50 123 4567',
    watch_brand: 'Rolex',
    issue: 'Movement Service',
    status: 'pending',
    date: '2024-01-15'
  },
  {
    id: 'REP-002',
    name: 'Fatima Al-Rashid',
    phone: '+971 55 987 6543',
    watch_brand: 'Omega',
    issue: 'Battery Replacement',
    status: 'in_progress',
    date: '2024-01-14'
  },
  {
    id: 'REP-003',
    name: 'Omar Farooq',
    phone: '+971 52 456 7890',
    watch_brand: 'Patek Philippe',
    issue: 'Strap Change',
    status: 'completed',
    date: '2024-01-12'
  },
  {
    id: 'REP-004',
    name: 'Aisha Mohammed',
    phone: '+971 56 789 0123',
    watch_brand: 'Cartier',
    issue: 'Crystal Replacement',
    status: 'pending',
    date: '2024-01-10'
  }
];

const navItems = [
  { label: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
  { label: 'Products', href: '/admin/products', icon: Package },
  { label: 'Orders', href: '/admin/orders', icon: ShoppingCart },
  { label: 'Repairs', href: '/admin/repairs', icon: Wrench },
];

export function AdminRepairsPage() {
  const navigate = useNavigate();
  const [repairs, setRepairs] = useState<RepairRequest[]>(mockRepairs);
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

  const handleStatusChange = (repairId: string, newStatus: RepairRequest['status']) => {
    setRepairs(repairs.map(repair => 
      repair.id === repairId ? { ...repair, status: newStatus } : repair
    ));
  };

  const handleDelete = (repairId: string) => {
    if (!confirm('Are you sure you want to delete this repair request?')) return;
    setRepairs(repairs.filter(r => r.id !== repairId));
  };

  const filteredRepairs = repairs.filter(repair =>
    repair.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    repair.watch_brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
    repair.issue.toLowerCase().includes(searchQuery.toLowerCase()) ||
    repair.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleWhatsApp = (phone: string) => {
    window.open(`https://wa.me/${phone.replace(/\D/g, '')}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#0B0B0C] flex">
      {/* Sidebar */}
      <aside className="w-64 bg-[#141415] border-r border-[#2A2A2B] fixed h-full">
        <div className="p-6">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 bg-[#C9A45C]/10 rounded-lg flex items-center justify-center">
              <Wrench className="w-5 h-5 text-[#C9A45C]" />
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
                  item.href === '/admin/repairs'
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
              Repair Requests
            </h1>
            <p className="text-sm text-[#B8B2A6]">
              Manage watch repair and service requests
            </p>
          </div>
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#B8B2A6]" />
          <input
            type="text"
            placeholder="Search repair requests..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-[#141415] border border-[#2A2A2B] rounded-lg text-[#F7F7F5] placeholder-[#5A5A5B] focus:outline-none focus:border-[#C9A45C] transition-colors"
          />
        </div>

        {/* Repairs Table */}
        <div className="bg-[#141415] rounded-xl border border-[#2A2A2B] overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#2A2A2B]">
                <th className="text-left px-6 py-4 text-xs uppercase tracking-wider text-[#B8B2A6]">Request ID</th>
                <th className="text-left px-6 py-4 text-xs uppercase tracking-wider text-[#B8B2A6]">Customer</th>
                <th className="text-left px-6 py-4 text-xs uppercase tracking-wider text-[#B8B2A6]">Watch</th>
                <th className="text-left px-6 py-4 text-xs uppercase tracking-wider text-[#B8B2A6]">Issue</th>
                <th className="text-left px-6 py-4 text-xs uppercase tracking-wider text-[#B8B2A6]">Date</th>
                <th className="text-left px-6 py-4 text-xs uppercase tracking-wider text-[#B8B2A6]">Status</th>
                <th className="text-right px-6 py-4 text-xs uppercase tracking-wider text-[#B8B2A6]">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredRepairs.map((repair) => (
                <tr key={repair.id} className="border-b border-[#2A2A2B] last:border-0 hover:bg-[#0B0B0C]/50">
                  <td className="px-6 py-4 text-[#C9A45C] font-medium">{repair.id}</td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-[#F7F7F5]">{repair.name}</p>
                      <p className="text-xs text-[#B8B2A6]">{repair.phone}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[#F7F7F5]">{repair.watch_brand}</td>
                  <td className="px-6 py-4 text-[#B8B2A6]">{repair.issue}</td>
                  <td className="px-6 py-4 text-[#B8B2A6]">{repair.date}</td>
                  <td className="px-6 py-4">
                    <select
                      value={repair.status}
                      onChange={(e) => handleStatusChange(repair.id, e.target.value as RepairRequest['status'])}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border-0 cursor-pointer ${
                        repair.status === 'completed' ? 'bg-green-500/20 text-green-400' :
                        repair.status === 'in_progress' ? 'bg-blue-500/20 text-blue-400' :
                        'bg-yellow-500/20 text-yellow-400'
                      }`}
                    >
                      <option value="pending">Pending</option>
                      <option value="in_progress">In Progress</option>
                      <option value="completed">Completed</option>
                    </select>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleWhatsApp(repair.phone)}
                        className="p-2 text-[#B8B2A6] hover:text-[#25D366] hover:bg-[#25D366]/10 rounded-lg transition-colors"
                        title="Contact via WhatsApp"
                      >
                        <MessageSquare className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(repair.id)}
                        className="p-2 text-[#B8B2A6] hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                        title="Delete request"
                      >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Summary */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { label: 'Total Requests', value: repairs.length, color: 'text-[#F7F7F5]' },
            { label: 'Pending', value: repairs.filter(r => r.status === 'pending').length, color: 'text-yellow-400' },
            { label: 'In Progress', value: repairs.filter(r => r.status === 'in_progress').length, color: 'text-blue-400' },
            { label: 'Completed', value: repairs.filter(r => r.status === 'completed').length, color: 'text-green-400' },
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
