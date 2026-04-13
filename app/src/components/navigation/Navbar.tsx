import { useState, useEffect } from 'react';
import { Menu, X, Watch } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Collection', href: '/collection' },
  { label: 'New Arrivals', href: '/new-arrivals' },
  { label: 'Contact', href: '/contact' },
  { label: 'Repair', href: '/repair' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#0B0B0C]/95 backdrop-blur-md py-4'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="px-6 lg:px-12 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <Watch className="w-7 h-7 text-[#C9A45C] transition-transform group-hover:rotate-12" />
            <span className="text-xl font-semibold tracking-[0.15em] text-[#F7F7F5] font-['Cormorant_Garamond']">
              MADINA
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-10">
            {navItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={`text-xs uppercase tracking-[0.18em] transition-colors duration-300 ${
                  location.pathname === item.href
                    ? 'text-[#C9A45C]'
                    : 'text-[#B8B2A6] hover:text-[#F7F7F5]'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Admin Link */}
          <div className="hidden lg:block">
            <Link
              to="/admin"
              className="text-xs uppercase tracking-[0.18em] text-[#B8B2A6] hover:text-[#C9A45C] transition-colors duration-300"
            >
              Admin
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-[#F7F7F5] hover:text-[#C9A45C] transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 bg-[#0B0B0C]/98 backdrop-blur-lg transition-all duration-500 lg:hidden ${
          isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {navItems.map((item, index) => (
            <Link
              key={item.href}
              to={item.href}
              className="text-2xl font-['Cormorant_Garamond'] text-[#F7F7F5] hover:text-[#C9A45C] transition-colors duration-300"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {item.label}
            </Link>
          ))}
          <div className="w-16 h-px bg-[#C9A45C]/30 my-4" />
          <Link
            to="/admin"
            className="text-lg font-['Cormorant_Garamond'] text-[#B8B2A6] hover:text-[#C9A45C] transition-colors duration-300"
          >
            Admin Login
          </Link>
        </div>
      </div>
    </>
  );
}
