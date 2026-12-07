import React, { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import {
  LayoutDashboard,
  PlusCircle,
  Package,
  ShoppingCart,
  Users,
  ArrowLeft,
  LogOut,
  Menu,
  X,
  ExternalLink,
  ShieldCheck,
  Sparkles,
  Store,
  MapPin,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCurrency } from '../../context/CurrencyContext';

/**
 * DashboardLayout Component
 * Accessible responsive layout with Sidebar + Topbar for Artisan Studios and Admin Consoles.
 *
 * @param {string} role - 'artisan' | 'admin'
 */
export default function DashboardLayout({ role = 'artisan' }) {
  const { user, logout } = useAuth();
  const { currency, setCurrency } = useCurrency();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Navigation Links for Artisan Studio
  const artisanNav = [
    { name: 'Studio Dashboard', path: '/artisan/dashboard', icon: LayoutDashboard },
    { name: 'Creations & Inventory', path: '/artisan/my-products', icon: Package },
    { name: 'List New Craft', path: '/artisan/add-product', icon: PlusCircle },
    { name: 'Studio Orders', path: '/artisan/orders', icon: ShoppingCart },
  ];

  // Navigation Links for Admin Console
  const adminNav = [
    { name: 'Admin Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Manage Artisans', path: '/admin/manage-artisans', icon: Users },
    { name: 'Catalogue Moderation', path: '/admin/manage-products', icon: Package },
    { name: 'Platform Orders', path: '/admin/manage-orders', icon: ShoppingCart },
    { name: 'User Directory', path: '/admin/manage-users', icon: ShieldCheck },
    { name: 'Manage Craft Map', path: '/admin/manage-craft-map', icon: MapPin },
  ];

  const navItems = role === 'admin' ? adminNav : artisanNav;

  // Derive page title from active route
  const currentNav = navItems.find((item) => location.pathname === item.path);
  const pageTitle = currentNav ? currentNav.name : 'Studio Hub';

  const handleSignOut = () => {
    logout();
    if (role === 'admin') {
      toast.info('Signed out from Admin Console.');
      navigate('/admin');
    } else {
      toast.info('Signed out from Artisan Studio.');
      navigate('/login');
    }
  };

  return (
    <div className="min-h-screen flex bg-cream">
      {/* MOBILE BACKDROP */}
      {mobileSidebarOpen && (
        <div
          className="fixed inset-0 bg-brandText/40 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setMobileSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* SIDEBAR (Desktop Fixed + Mobile Drawer) */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-cream-dark flex flex-col justify-between shadow-sm transition-transform duration-300 lg:static lg:translate-x-0 ${
          mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        aria-label="Dashboard Navigation Sidebar"
      >
        <div>
          {/* Sidebar Brand Header */}
          <div className="p-5 border-b border-cream flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-xl bg-green text-gold flex items-center justify-center font-bold shadow-sm">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <span className="font-serif font-black text-lg text-green tracking-tight">
                  Lanka<span className="text-terracotta">Craft</span>
                </span>
                <span className="block text-[9px] uppercase font-bold tracking-widest text-gold -mt-1">
                  {role === 'admin' ? 'Admin Console' : 'Artisan Studio'}
                </span>
              </div>
            </Link>

            {/* Mobile Close Button */}
            <button
              onClick={() => setMobileSidebarOpen(false)}
              className="lg:hidden p-1.5 text-brandText hover:bg-cream rounded-lg"
              aria-label="Close sidebar menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Role Pill & Back to Storefront */}
          <div className="p-4 space-y-2">
            <div className="px-3 py-1.5 rounded-xl bg-cream border border-cream-dark flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-brandText-muted">
                {role === 'admin' ? 'Console Mode' : 'Studio Mode'}
              </span>
              <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-md bg-green text-gold">
                {role === 'artisan' ? 'Master Maker' : 'Admin'}
              </span>
            </div>

            <Link
              to="/"
              className="flex items-center gap-2 text-xs font-bold text-terracotta hover:underline px-3 py-2 rounded-xl transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Visit Customer Storefront</span>
            </Link>
          </div>

          {/* Navigation Links */}
          <nav className="px-3 space-y-1" aria-label="Dashboard sections">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileSidebarOpen(false)}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition focus-visible:ring-2 focus-visible:ring-terracotta ${
                    isActive
                      ? 'bg-green text-white shadow-sm'
                      : 'text-brandText hover:bg-cream hover:text-green'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* User Profile Card & Sign Out */}
        <div className="p-4 border-t border-cream space-y-3">
          <div className="flex items-center gap-3 px-2 py-1.5">
            <div className="w-9 h-9 rounded-xl bg-green text-gold flex items-center justify-center font-bold text-xs uppercase border border-gold/20 shrink-0">
              {user?.name?.charAt(0) || 'A'}
            </div>
            <div className="overflow-hidden">
              <p className="text-xs font-bold text-brandText truncate">
                {user?.name || 'Master Artisan'}
              </p>
              <p className="text-[10px] text-brandText-muted truncate">
                {user?.studioName || user?.email || 'Kandy Dumbara Looms'}
              </p>
            </div>
          </div>

          <button
            onClick={handleSignOut}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-bold text-rose-600 hover:bg-rose-50 rounded-xl transition focus-visible:ring-2 focus-visible:ring-rose-500"
          >
            <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* MAIN WRAPPER (Topbar + Content Outlet) */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* TOPBAR */}
        <header className="h-16 bg-white border-b border-cream-dark px-4 sm:px-8 flex items-center justify-between shrink-0 shadow-sm">
          {/* Left: Mobile hamburger & breadcrumbs */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileSidebarOpen(true)}
              className="lg:hidden p-2 text-brandText hover:bg-cream rounded-xl focus:outline-none"
              aria-label="Open sidebar menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <span className="text-[10px] uppercase font-bold tracking-wider text-terracotta hidden sm:block">
                {role === 'admin' ? 'Governance Console' : 'Artisan Workshop'}
              </span>
              <h1 className="text-base sm:text-lg font-serif font-black text-green leading-tight">
                {pageTitle}
              </h1>
            </div>
          </div>

          {/* Right: Currency switcher, verification badge, and quick storefront shortcut */}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Currency Pill */}
            <div className="flex items-center bg-cream border border-cream-dark rounded-xl p-0.5 text-xs font-bold">
              <button
                onClick={() => setCurrency('LKR')}
                className={`px-2 py-1 rounded-lg transition ${
                  currency === 'LKR' ? 'bg-green text-white shadow-sm' : 'text-brandText hover:text-green'
                }`}
              >
                LKR
              </button>
              <button
                onClick={() => setCurrency('USD')}
                className={`px-2 py-1 rounded-lg transition ${
                  currency === 'USD' ? 'bg-green text-white shadow-sm' : 'text-brandText hover:text-green'
                }`}
              >
                USD
              </button>
            </div>

            {/* Direct Fair-trade Verification Badge */}
            <div className="hidden md:flex items-center gap-1.5 px-3 py-1 rounded-full bg-cream border border-cream-dark text-[11px] font-bold text-green">
              <ShieldCheck className="w-3.5 h-3.5 text-gold shrink-0" />
              <span>{role === 'admin' ? 'Platform Escrow Active' : 'Direct Remittance Active'}</span>
            </div>

            {/* Public Profile / Storefront Link */}
            <Link
              to={
                role === 'admin'
                  ? '/'
                  : user?.artisanProfileId
                  ? `/artisan/${user.artisanProfileId}`
                  : '/artisans'
              }
              className="inline-flex items-center gap-1.5 text-xs font-bold text-brandText hover:text-terracotta px-3 py-1.5 rounded-xl border border-cream-dark hover:bg-cream transition"
              title={role === 'admin' ? 'View Storefront' : 'View Public Studio Profile'}
            >
              <Store className="w-3.5 h-3.5 text-terracotta" />
              <span className="hidden sm:inline">{role === 'admin' ? 'Storefront' : 'View Studio'}</span>
              <ExternalLink className="w-3 h-3 text-brandText-light" />
            </Link>
          </div>
        </header>

        {/* CONTENT VIEWPORT */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
