import { Search, User, ShoppingCart, Menu, X, BarChart2 } from 'lucide-react';
import { useState, FormEvent } from 'react';

interface HeaderProps {
  navigateTo: (page: string, data?: any) => void;
  basketCount: number;
}

export function Header({ navigateTo, basketCount }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigateTo('search', { query: searchQuery.trim() });
    }
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm">
          🎉 New Year Sale - Up to 40% off on selected appliances | Free delivery on orders over £50
        </div>
      </div>

      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}`
          <button
            onClick={() => navigateTo('home')}
            className="flex items-center space-x-2 group"
          >
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-2 rounded-lg group-hover:from-blue-700 group-hover:to-blue-800 transition-all">
              <ShoppingCart className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">
              Tech House
            </span>
          </button>

          {/* Navigation */}
          <nav className="hidden lg:flex items-center space-x-4">
            <button
              onClick={() => navigateTo('products', { category: 'cooking' })}
              className="text-gray-700 hover:text-blue-600 transition-colors relative group"
            >
              Kitchen
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300" />
            </button>
            <button
              onClick={() => navigateTo('products', { category: 'cleaning' })}
              className="text-gray-700 hover:text-blue-600 transition-colors relative group"
            >
              Cleaning
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300" />
            </button>
            <button
              onClick={() => navigateTo('products', { category: 'heating-cooling' })}
              className="text-gray-700 hover:text-blue-600 transition-colors relative group"
            >
              Heating & Cooling
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300" />
            </button>
            <button
              onClick={() => navigateTo('products', { category: 'personal-care' })}
              className="text-gray-700 hover:text-blue-600 transition-colors relative group"
            >
              Personal Care
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300" />
            </button>
            <button
              onClick={() => navigateTo('products', { category: 'entertainment' })}
              className="text-gray-700 hover:text-blue-600 transition-colors relative group"
            >
              Entertainment
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300" />
            </button>
          </nav>

          {/* Search & Actions */}
          <div className="flex items-center space-x-6">
            {/* Search Bar */}
            <form onSubmit={handleSearch} className="hidden xl:flex items-center bg-gray-50 rounded-lg px-4 py-2.5 w-80 border border-gray-200 focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-100 transition-all">
              <Search className="w-5 h-5 text-gray-400 mr-2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for products..."
                className="bg-transparent outline-none text-sm w-full text-gray-700 placeholder:text-gray-400"
              />
              <button type="submit" className="sr-only">Search</button>
            </form>

            {/* Account */}
            <button 
              onClick={() => navigateTo('account')}
              className="hidden sm:flex items-center text-gray-700 hover:text-blue-600 transition-colors group"
            >
              <div className="p-2 rounded-lg group-hover:bg-blue-50 transition-colors">
                <User className="w-5 h-5" />
              </div>
              <span className="hidden md:inline">Account</span>
            </button>

            {/* Compare */}
            <button 
              onClick={() => navigateTo('compare')}
              className="hidden sm:flex items-center text-gray-700 hover:text-blue-600 transition-colors group"
              aria-label="Compare products"
            >
              <div className="p-2 rounded-lg group-hover:bg-blue-50 transition-colors">
                <BarChart2 className="w-5 h-5" />
              </div>
              <span className="hidden md:inline">Compare</span>
            </button>

            {/* Basket */}
            <button
              onClick={() => navigateTo('basket')}
              className="flex items-center text-gray-700 hover:text-blue-600 transition-colors group relative"
              aria-label={`Basket (${basketCount} items)`}
            >
              <div className="relative p-2 rounded-lg group-hover:bg-blue-50 transition-colors">
                {/*{basketCount > 0 && (*/}
                {/*  <span className="absolute top-0 bg-gradient-to-r from-blue-600 to-blue-700 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold shadow-lg transform transition-transform duration-200 group-hover:scale-110">*/}
                {/*    {basketCount > 9 ? '9+' : basketCount}*/}
                {/*  </span>*/}
                {/*)}*/}
                <ShoppingCart className="w-5 h-5" />
              </div>
              <span className="hidden md:inline whitespace-nowrap">
                {basketCount > 0 ? `Basket (${basketCount})` : 'Basket'}
              </span>
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-gray-700 hover:text-blue-600 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-gray-200 space-y-2 animate-in fade-in slide-in-from-top-2 duration-200">
            <button
              onClick={() => {
                navigateTo('products', { category: 'cooking' });
                setMobileMenuOpen(false);
              }}
              className="block w-full text-left px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors"
            >
              Cooking
            </button>
            <button
              onClick={() => {
                navigateTo('products', { category: 'cleaning' });
                setMobileMenuOpen(false);
              }}
              className="block w-full text-left px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors"
            >
              Cleaning
            </button>
            <button
              onClick={() => {
                navigateTo('products', { category: 'entertainment' });
                setMobileMenuOpen(false);
              }}
              className="block w-full text-left px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors"
            >
              Entertainment
            </button>
            <button
              onClick={() => {
                navigateTo('products', { category: 'computing' });
                setMobileMenuOpen(false);
              }}
              className="block w-full text-left px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors"
            >
              Computing
            </button>
            <button
              onClick={() => {
                navigateTo('products', { category: 'mobile' });
                setMobileMenuOpen(false);
              }}
              className="block w-full text-left px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors"
            >
              Mobile
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
