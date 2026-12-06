import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Store, Compass, ShoppingBag, User } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';

/**
 * MobileBottomNav Component
 * Sticky thumb-friendly bottom navigation bar visible on mobile viewports (< md).
 */
export default function MobileBottomNav() {
  const location = useLocation();
  const { cartCount } = useCart();
  const { user, isAuthenticated } = useAuth();

  const accountPath = !isAuthenticated
    ? '/login'
    : user?.role === 'artisan'
    ? '/artisan/dashboard'
    : user?.role === 'admin'
    ? '/admin/dashboard'
    : '/shop';

  const items = [
    { label: 'Home', to: '/', icon: Home, match: (p) => p === '/' },
    { label: 'Shop', to: '/shop', icon: Store, match: (p) => p.startsWith('/shop') || p.startsWith('/product') },
    { label: 'Map', to: '/craft-map', icon: Compass, match: (p) => p.startsWith('/craft-map') },
    { label: 'Cart', to: '/cart', icon: ShoppingBag, badge: cartCount, match: (p) => p.startsWith('/cart') || p.startsWith('/checkout') },
    { label: isAuthenticated ? 'Account' : 'Sign In', to: accountPath, icon: User, match: (p) => p.startsWith('/login') || p.startsWith('/register') },
  ];

  return (
    <nav
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-cream-dark shadow-[0_-4px_20px_rgba(0,0,0,0.06)]"
      aria-label="Mobile Bottom Navigation"
    >
      <div className="grid grid-cols-5 h-16">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = item.match(location.pathname);
          return (
            <Link
              key={item.label}
              to={item.to}
              className={`relative flex flex-col items-center justify-center gap-0.5 text-[10px] font-bold transition ${
                isActive ? 'text-terracotta' : 'text-brandText-muted hover:text-green'
              }`}
            >
              <div className="relative">
                <Icon className="w-5 h-5" aria-hidden="true" />
                {item.badge > 0 && (
                  <span className="absolute -top-1.5 -right-2 bg-terracotta text-white text-[9px] font-bold min-w-[16px] h-4 px-1 rounded-full flex items-center justify-center">
                    {item.badge}
                  </span>
                )}
              </div>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
