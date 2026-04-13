import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Eye, EyeOff, Watch, Loader2 } from 'lucide-react';

export function AdminLoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulate login - in production, this would call Supabase auth
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Demo credentials check
    if (email === 'admin@madinawatch.com' && password === 'admin123') {
      // Store auth state (in production, use proper auth context)
      localStorage.setItem('adminAuthenticated', 'true');
      navigate('/admin/dashboard');
    } else {
      setError('Invalid credentials. Please try again.');
    }

    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#0B0B0C] flex items-center justify-center px-6">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-[#C9A45C]/10 rounded-full mb-4">
            <Watch className="w-8 h-8 text-[#C9A45C]" />
          </div>
          <h1 className="text-2xl font-semibold font-['Cormorant_Garamond'] text-[#F7F7F5] mb-2">
            Admin Login
          </h1>
          <p className="text-sm text-[#B8B2A6]">
            Madina Watch Management System
          </p>
        </div>

        {/* Login Form */}
        <div className="bg-[#141415] p-8 rounded-2xl border border-[#2A2A2B]">
          {error && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
              <p className="text-sm text-red-400">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs uppercase tracking-[0.15em] text-[#B8B2A6] mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 bg-[#0B0B0C] border border-[#2A2A2B] rounded-lg text-[#F7F7F5] placeholder-[#5A5A5B] focus:outline-none focus:border-[#C9A45C] transition-colors"
                placeholder="admin@madinawatch.com"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-[0.15em] text-[#B8B2A6] mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full px-4 py-3 bg-[#0B0B0C] border border-[#2A2A2B] rounded-lg text-[#F7F7F5] placeholder-[#5A5A5B] focus:outline-none focus:border-[#C9A45C] transition-colors pr-12"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#B8B2A6] hover:text-[#F7F7F5] transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-4 bg-[#C9A45C] text-[#0B0B0C] rounded-full font-medium tracking-wider text-sm uppercase hover:bg-[#D4B76A] transition-colors duration-300 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Signing In...
                </>
              ) : (
                <>
                  <Lock className="w-4 h-4" />
                  Sign In
                </>
              )}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-[#2A2A2B]">
            <p className="text-xs text-[#B8B2A6]/60 text-center">
              Demo credentials:<br />
              Email: admin@madinawatch.com<br />
              Password: admin123
            </p>
          </div>
        </div>

        {/* Back Link */}
        <div className="text-center mt-8">
          <a
            href="/"
            className="text-sm text-[#B8B2A6] hover:text-[#F7F7F5] transition-colors"
          >
            ← Back to Website
          </a>
        </div>
      </div>
    </div>
  );
}
