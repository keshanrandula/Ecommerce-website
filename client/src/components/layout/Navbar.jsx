import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import {
  ShoppingBag,
  Search,
  User,
  Menu,
  X,
  Globe,
  Sparkles,
  Heart,
  LogOut,
  ChevronDown,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useCurrency } from '../../context/CurrencyContext';
import productService from '../../services/productService';

/**
 * Navbar Component
 * Features:
 * - Sticky top navigation with accessibility attributes
 * - Brand logo with traditional craft lotus motif
 * - Desktop and mobile responsive navigation
 * - Search bar with instant query forwarding
 * - Multi-currency switcher (LKR, USD, EUR, GBP)
 * - Dynamic shopping cart counter badge
 * - User authentication state & quick demo role switching
 */
export default function Navbar() {
  const { user, logout, isAuthenticated } = useAuth();
  const { cartCount } = useCart();
  const { currency, setCurrency, currencies } = useCurrency();
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [shopDropdownOpen, setShopDropdownOpen] = useState(false);
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;
    productService
      .getCategories()
      .then((data) => {
        if (active && Array.isArray(data)) {
          setCategories(data);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-cream/95 backdrop-blur-md border-b border-cream-dark shadow-sm">
      {/* Top Banner - Craft Authenticity & Ethical Dispatch */}
      <div className="bg-green text-cream text-[11px] py-1.5 px-4 font-medium border-b border-green-dark">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 sm:gap-3">
            <span className="flex items-center gap-1.5 text-gold font-semibold">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Certified Sri Lankan Artisan Guild</span>
            </span>
            <span className="hidden md:inline text-white/30">•</span>
            <span className="hidden md:inline text-cream/80">Direct dispatch from village workshops island-wide</span>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 text-[11px]">
            {/* Currency Selector */}
            <label htmlFor="currency-select" className="flex items-center gap-1 cursor-pointer hover:text-white">
              <Globe className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
              <span className="sr-only">Select Currency</span>
              <select
                id="currency-select"
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="bg-transparent text-white font-bold focus:outline-none focus:ring-1 focus:ring-gold rounded cursor-pointer"
                aria-label="Currency Switcher"
              >
                {currencies.map((c) => (
                  <option key={c.code} value={c.code} className="bg-green text-white">
                    {c.code} ({c.symbol})
                  </option>
                ))}
              </select>
            </label>

            <span className="text-white/30">|</span>

            {!isAuthenticated ? (
              <Link to="/register" className="hover:text-gold transition font-medium">
                Artisan Portal
              </Link>
            ) : (
              <span className="text-gold font-medium uppercase text-[10px]">
                {user.role} mode
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-3 sm:gap-4">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-3 shrink-0 focus-visible:ring-2 focus-visible:ring-terracotta rounded-lg">
          <div className="w-10 h-10 rounded-xl bg-green text-gold flex items-center justify-center shadow-md border border-gold/30">
            {/* Traditional Sri Lankan stylized lotus motif */}
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6" aria-hidden="true">
              <path d="M12 2C12 2 8 6 8 11C8 14.5 10 17 12 19C14 17 16 14.5 16 11C16 6 12 2 12 2Z" fill="currentColor" opacity="0.9" />
              <path d="M6 12C6 12 3 15 5 18C7 20 10 19 12 19C10 17 8 14.5 6 12Z" fill="currentColor" opacity="0.6" />
              <path d="M18 12C18 12 21 15 19 18C17 20 14 19 12 19C14 17 16 14.5 18 12Z" fill="currentColor" opacity="0.6" />
            </svg>
          </div>
          <div>
            <span className="text-2xl font-serif font-black tracking-tight text-green">
              Lanka<span className="text-terracotta">Craft</span>
            </span>
            <span className="block text-[9px] uppercase tracking-[0.2em] font-semibold text-brandText-muted -mt-1">
              Handmade in Sri Lanka
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6 text-xs font-bold uppercase tracking-wider text-brandText whitespace-nowrap" aria-label="Primary Navigation">
          <Link to="/" className="hover:text-terracotta transition focus-visible:text-terracotta">
            Home
          </Link>

          {/* Shop with Category Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setShopDropdownOpen(true)}
            onMouseLeave={() => setShopDropdownOpen(false)}
          >
            <Link
              to="/shop"
              onClick={() => setShopDropdownOpen(false)}
              className="inline-flex items-center gap-1 hover:text-terracotta transition focus-visible:text-terracotta py-2"
            >
              <span>Shop</span>
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>

            {shopDropdownOpen && (
              <div className="absolute left-0 top-full pt-1 w-56 z-50">
                <div className="bg-white rounded-2xl shadow-xl border border-cream-dark py-2 normal-case tracking-normal">
                  <Link
                    to="/shop"
                    onClick={() => setShopDropdownOpen(false)}
                    className="block px-4 py-2 text-xs font-bold text-green hover:bg-cream hover:text-terracotta border-b border-cream"
                  >
                    All Crafts
                  </Link>
                  {categories.map((cat) => (
                    <Link
                      key={cat._id || cat.id || cat.name}
                      to={`/shop?category=${encodeURIComponent(cat.name)}`}
                      onClick={() => setShopDropdownOpen(false)}
                      className="block px-4 py-2 text-xs font-semibold text-brandText hover:bg-cream hover:text-terracotta transition"
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link to="/artisan/art-rohini" className="hover:text-terracotta transition focus-visible:text-terracotta">
            Artisans
          </Link>
          <Link to="/craft-map" className="hover:text-terracotta transition focus-visible:text-terracotta">
            Craft Map
          </Link>
          <Link to="/about" className="hover:text-terracotta transition focus-visible:text-terracotta">
            About Us
          </Link>
          <Link to="/contact" className="hover:text-terracotta transition focus-visible:text-terracotta">
            Contact Us
          </Link>
        </nav>

        {/* Search Bar - Desktop */}
        <form onSubmit={handleSearchSubmit} className="hidden md:flex flex-1 max-w-[180px] xl:max-w-xs relative" role="search">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-brandText-light" aria-hidden="true" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Sri Lankan crafts..."
            aria-label="Search Sri Lankan crafts"
            className="w-full pl-9 pr-4 py-2 bg-white border border-cream-dark rounded-full text-xs text-brandText placeholder:text-brandText-light focus:outline-none focus:ring-1 focus:ring-terracotta focus:border-terracotta transition"
          />
        </form>

        {/* Right Header Actions */}
        <div className="flex items-center gap-3 sm:gap-4">
          {/* Wishlist Link */}
          <Link
            to="/shop"
            className="hidden sm:flex p-2 text-brandText hover:text-terracotta transition rounded-full hover:bg-cream-card focus-visible:ring-2 focus-visible:ring-terracotta"
            title="Saved Items"
            aria-label="Saved items wishlist"
          >
            <Heart className="w-5 h-5" aria-hidden="true" />
          </Link>

          {/* Cart Icon with Counter */}
          <Link
            to="/cart"
            className="group relative p-2 text-brandText hover:text-terracotta transition rounded-full hover:bg-cream-card active:scale-95 focus-visible:ring-2 focus-visible:ring-terracotta"
            title="Shopping Cart"
            aria-label={`Shopping cart with ${cartCount} items`}
          >
            <ShoppingBag className="w-5 h-5 transition-transform duration-200 group-hover:-translate-y-0.5" aria-hidden="true" />
            {cartCount > 0 && (
              <span
                key={cartCount}
                className="absolute -top-0.5 -right-0.5 bg-terracotta text-white font-bold text-[10px] w-4 h-4 rounded-full flex items-center justify-center shadow-sm animate-cart-pop"
              >
                {cartCount}
              </span>
            )}
          </Link>

          {/* User Profile / Auth State */}
          {isAuthenticated ? (
            <div className="relative">
              <button
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                className="flex items-center gap-2 p-1 rounded-full border border-cream-dark hover:border-terracotta transition focus-visible:ring-2 focus-visible:ring-terracotta"
                aria-haspopup="true"
                aria-expanded={userDropdownOpen}
                aria-label="User account menu"
              >
                <div className="w-8 h-8 rounded-full bg-green text-gold flex items-center justify-center font-bold text-xs uppercase border border-gold/20">
                  {user.name?.charAt(0) || 'U'}
                </div>
              </button>

              {/* Account Dropdown */}
              {userDropdownOpen && (
                <div
                  className="absolute right-0 mt-2 w-60 bg-white rounded-2xl shadow-xl border border-cream-dark py-2 z-50 animate-fade-in"
                  role="menu"
                >
                  <div className="px-4 py-2 border-b border-cream">
                    <p className="text-xs font-bold text-brandText">{user.name}</p>
                    <p className="text-[11px] text-brandText-muted truncate">{user.email}</p>
                    <span className="inline-block mt-1 text-[9px] uppercase font-bold px-2 py-0.5 rounded bg-green/10 text-green">
                      Active: {user.role}
                    </span>
                  </div>

                  {user.role === 'artisan' && (
                    <Link
                      to="/artisan/dashboard"
                      onClick={() => setUserDropdownOpen(false)}
                      className="block px-4 py-2 text-xs font-semibold text-brandText hover:bg-cream hover:text-green"
                      role="menuitem"
                    >
                      Artisan Studio Dashboard
                    </Link>
                  )}

                  {user.role === 'admin' && (
                    <Link
                      to="/admin/dashboard"
                      onClick={() => setUserDropdownOpen(false)}
                      className="block px-4 py-2 text-xs font-semibold text-brandText hover:bg-cream hover:text-green"
                      role="menuitem"
                    >
                      Admin Moderation Console
                    </Link>
                  )}

                  <button
                    onClick={() => {
                      logout();
                      setUserDropdownOpen(false);
                      toast.info('Signed out successfully.');
                    }}
                    className="w-full text-left px-4 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 flex items-center gap-2 border-t border-cream"
                    role="menuitem"
                  >
                    <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              to="/login"
              className="inline-flex items-center gap-1.5 text-xs font-bold bg-green hover:bg-green-dark text-white px-4 py-2 rounded-full shadow-sm transition focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-green"
            >
              <User className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
              <span>Sign In</span>
            </Link>
          )}

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-brandText hover:text-terracotta rounded-lg focus-visible:ring-2 focus-visible:ring-terracotta"
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" aria-hidden="true" /> : <Menu className="w-6 h-6" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-cream border-t border-cream-dark px-4 py-4 space-y-4 max-h-[75vh] overflow-y-auto shadow-lg">
          {/* Mobile Search */}
          <form onSubmit={handleSearchSubmit} className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-brandText-light" aria-hidden="true" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Sri Lankan crafts..."
              className="w-full pl-9 pr-4 py-2.5 bg-white border border-cream-dark rounded-xl text-xs text-brandText placeholder:text-brandText-light focus:outline-none focus:ring-1 focus:ring-terracotta"
            />
          </form>

          {/* Mobile Navigation Links */}
          <nav className="flex flex-col gap-1.5 text-xs font-bold uppercase tracking-wider text-brandText pt-1">
            <Link to="/" onClick={() => setMobileMenuOpen(false)} className="px-2 py-2 rounded-xl hover:bg-white hover:text-terracotta">
              Home
            </Link>
            <div className="space-y-2 py-1">
              <Link to="/shop" onClick={() => setMobileMenuOpen(false)} className="block px-2 py-1.5 rounded-xl hover:bg-white hover:text-terracotta">
                Shop (All Crafts)
              </Link>
              {categories.length > 0 && (
                <div className="grid grid-cols-2 gap-1.5 pl-2 normal-case tracking-normal">
                  {categories.map((cat) => (
                    <Link
                      key={cat._id || cat.id || cat.name}
                      to={`/shop?category=${encodeURIComponent(cat.name)}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className="px-2.5 py-2 rounded-xl bg-white border border-cream-dark text-[11px] font-semibold text-brandText-muted hover:border-terracotta hover:text-terracotta truncate"
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <Link to="/artisan/art-rohini" onClick={() => setMobileMenuOpen(false)} className="px-2 py-2 rounded-xl hover:bg-white hover:text-terracotta">
              Master Artisans
            </Link>
            <Link to="/craft-map" onClick={() => setMobileMenuOpen(false)} className="px-2 py-2 rounded-xl hover:bg-white hover:text-terracotta">
              Craft Map
            </Link>
            <Link to="/about" onClick={() => setMobileMenuOpen(false)} className="px-2 py-2 rounded-xl hover:bg-white hover:text-terracotta">
              About Us
            </Link>
            <Link to="/contact" onClick={() => setMobileMenuOpen(false)} className="px-2 py-2 rounded-xl hover:bg-white hover:text-terracotta">
              Contact Us
            </Link>
            {user?.role === 'artisan' && (
              <Link to="/artisan/dashboard" onClick={() => setMobileMenuOpen(false)} className="py-1.5 text-green">
                Artisan Studio
              </Link>
            )}
            {user?.role === 'admin' && (
              <Link to="/admin/dashboard" onClick={() => setMobileMenuOpen(false)} className="py-1.5 text-green">
                Admin Console
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
