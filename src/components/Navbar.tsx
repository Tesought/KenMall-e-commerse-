import { ShoppingCart, Menu, LogOut } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { cn } from '../lib/utils';

export default function Navbar({ cartCount }: { cartCount: number }) {
  const { user, signOut } = useAuth();

  return (
    <nav className="sticky top-0 z-50 w-full bg-white shadow-[0_2px_4px_rgba(0,0,0,0.05)]">
      {/* Top micro-bar */}
      <div className="bg-[#f8f8f8] border-b border-border-theme text-text-muted text-[11px] py-1 px-4 hidden md:flex justify-between items-center tracking-wide font-medium">
        <div className="flex gap-4">
          <span>Welcome to KenMall - Kenya's Leading Online Shop</span>
        </div>
        <div className="flex gap-6">
          <Link to="#" className="hover:text-primary transition-colors">Sell on KenMall</Link>
          <Link to="#" className="hover:text-primary transition-colors">Help Center</Link>
          <Link to="#" className="hover:text-primary transition-colors">Tracker</Link>
          <Link to="#" className="hover:text-primary transition-colors">Mobile App</Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-10">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-1">
          <span className="text-2xl font-extrabold text-primary tracking-tighter uppercase underline decoration-primary decoration-[3px] underline-offset-8">KenMall</span>
        </Link>

        {/* Search Bar */}
        <div className="flex-1 max-w-2xl flex items-center h-10">
          <div className="flex w-full items-center border border-border-theme rounded-[4px] overflow-hidden focus-within:border-primary transition-colors bg-white">
            <input 
              type="text" 
              placeholder="Search for products, brands and categories" 
              className="w-full px-4 py-2 outline-none text-[13px] placeholder:text-gray-400"
            />
            <button className="bg-primary hover:opacity-90 px-8 h-full text-white font-bold text-xs transition-opacity uppercase">
              SEARCH
            </button>
          </div>
        </div>

        {/* Action Icons */}
        <div className="flex items-center gap-6">
          <div className="hidden lg:flex flex-col text-right">
            <span className="text-[10px] text-text-muted uppercase font-bold tracking-tighter">Account</span>
            <div className="flex items-center gap-2 group cursor-pointer" onClick={() => {}}>
              <span className="text-xs font-bold text-text-main group-hover:text-primary truncate max-w-[100px]">
                {user?.displayName?.split(' ')[0] || 'User'}
              </span>
              <button 
                onClick={(e) => { e.stopPropagation(); signOut(); }} 
                className="text-text-muted hover:text-red-500 transition-colors"
                title="Sign Out"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
          
          <Link to="/cart" className="flex items-center gap-2 text-text-main hover:text-primary transition-colors group relative font-medium text-sm">
            <div className="relative">
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2.5 bg-primary text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center border-2 border-white shadow-sm">
                  {cartCount}
                </span>
              )}
            </div>
            <span>Cart</span>
          </Link>
          
          <button className="md:hidden">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Categories Bar (Desktop) */}
      <div className="hidden md:block bg-white border-t border-border-theme">
        <div className="max-w-7xl mx-auto px-4 flex gap-8 items-center h-10 overflow-x-auto no-scrollbar py-1">
          <Link to="#" className="flex items-center gap-1 text-xs font-bold text-primary whitespace-nowrap">
            <Menu className="w-4 h-4" /> ALL CATEGORIES
          </Link>
          {['Flash Sales', 'Global Shop', 'Electronics', 'Fashion', 'Home & Living', 'Beauty', 'Groceries'].map((cat) => (
            <Link key={cat} to="#" className="text-xs font-semibold text-text-main hover:text-primary transition-colors whitespace-nowrap uppercase tracking-wide">
              {cat}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
