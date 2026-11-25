import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, PlusCircle, Package, ShoppingCart, Users, ArrowLeft, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

/**
 * DashboardLayout Component
 * Accessible sidebar layout for Artisan Studios and Admin Consoles
 */
export default function DashboardLayout({ role = 'artisan' }) {
  const { user, logout } = useAuth();
  const location = useLocation();

  const artisanNav = [
    { name: 'Studio Dashboard', path: '/artisan/dashboard', icon: LayoutDashboard },
    { name: 'List New Craft', path: '/artisan/add-product', icon: PlusCircle },
    { name: 'My Creations', path: '/artisan/my-products', icon: Package },
    { name: 'Village Orders', path: '/artisan/orders', icon: ShoppingCart },
  ];

  const adminNav = [
    { name: 'Admin Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Manage Artisans', path: '/admin/manage-artisans', icon: Users },
    { name: 'Catalogue Moderation', path: '/admin/manage-products', icon: Package },
  ];

  const navItems = role === 'admin' ? adminNav : artisanNav;

  return (
    <div className="min-h-screen flex bg-cream">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-cream-dark flex flex-col justify-between shrink-0 shadow-sm" aria-label="Dashboard Navigation">
        <div>
          {/* Header */}
          <div className="p-6 border-b border-cream flex items-center justify-between">
            <Link to="/" className="text-xl font-serif font-black text-green">
              Lanka<span className="text-terracotta">Craft</span>
            </Link>
            <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-green/10 text-green">
              {role}
            </span>
          </div>

          <div className="p-4">
            <Link
              to="/"
              className="flex items-center gap-2 text-xs font-semibold text-brandText-muted hover:text-green mb-6 px-3 focus-visible:ring-1 focus-visible:ring-green rounded-lg"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Storefront</span>
            </Link>

            <nav className="space-y-1" aria-label="Dashboard sections">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition focus-visible:ring-2 focus-visible:ring-terracotta ${
                      isActive
                        ? 'bg-green text-white shadow-sm'
                        : 'text-brandText hover:bg-cream hover:text-green'
                    }`}
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                    <span>{item.name}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>

        {/* User Footer */}
        <div className="p-4 border-t border-cream">
          <div className="flex items-center gap-3 px-3 py-2 mb-2">
            <div className="w-8 h-8 rounded-full bg-green text-gold flex items-center justify-center font-bold text-xs uppercase">
              {user?.name?.charAt(0) || 'U'}
            </div>
            <div className="overflow-hidden">
              <p className="text-xs font-bold text-brandText truncate">{user?.name || 'Studio Owner'}</p>
              <p className="text-[10px] text-brandText-muted truncate">{user?.email}</p>
            </div>
          </div>
          <button
            onClick={logout}
            className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 rounded-xl transition focus-visible:ring-2 focus-visible:ring-rose-500"
          >
            <LogOut className="w-4 h-4" aria-hidden="true" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto p-6 md:p-10">
        <Outlet />
      </main>
    </div>
  );
}
