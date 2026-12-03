import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCurrency } from '../../context/CurrencyContext';
import artisanService from '../../services/artisanService';
import {
  DollarSign,
  ShoppingCart,
  Package,
  TrendingUp,
  Plus,
  ArrowRight,
  AlertTriangle,
} from 'lucide-react';

/**
 * Artisan Dashboard Component
 * Fetches live studio earnings, active creations, low stock alerts, and recent orders from the backend.
 */
export default function Dashboard() {
  const { user } = useAuth();
  const { format } = useCurrency();

  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function loadDashboard() {
      try {
        const data = await artisanService.getDashboardStats();
        if (isMounted && data) {
          setDashboard(data);
        }
      } catch {
        // Fallback handled below
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    loadDashboard();
    return () => {
      isMounted = false;
    };
  }, []);

  const totalEarningsLKR = dashboard?.totalEarningsLKR ?? 0;
  const ordersCount = dashboard?.ordersCount ?? 0;
  const pendingDispatchCount = dashboard?.pendingDispatchCount ?? 0;
  const activeProductsCount = dashboard?.activeProductsCount ?? 0;
  const lowStockCount = dashboard?.lowStockCount ?? 0;
  const rating = dashboard?.rating ?? 5.0;
  const reviewsCount = dashboard?.reviewsCount ?? 0;
  const recentOrders = dashboard?.recentOrders || [];
  const lowStockCreations = dashboard?.lowStockProducts || [];

  const stats = [
    {
      label: 'Studio Earnings',
      valueLKR: totalEarningsLKR,
      icon: DollarSign,
      change: '85%+ direct artisan share',
      isCurrency: true,
      badgeBg: 'bg-green/10 text-green',
    },
    {
      label: 'Village Orders',
      value: `${ordersCount} Order${ordersCount === 1 ? '' : 's'}`,
      icon: ShoppingCart,
      change: `${pendingDispatchCount} awaiting dispatch`,
      isCurrency: false,
      badgeBg: 'bg-terracotta/10 text-terracotta',
    },
    {
      label: 'Active Creations',
      value: `${activeProductsCount} Listed`,
      icon: Package,
      change: `${lowStockCount} low stock alert${lowStockCount === 1 ? '' : 's'}`,
      isCurrency: false,
      badgeBg: 'bg-gold/10 text-brandText',
    },
    {
      label: 'Artisan Rating',
      value: `${Number(rating).toFixed(2)} ★`,
      icon: TrendingUp,
      change: `${reviewsCount} verified reviews`,
      isCurrency: false,
      badgeBg: 'bg-cream-dark text-green',
    },
  ];

  const getStatusClass = (status) => {
    switch (status) {
      case 'Pending':
      case 'Processing':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'In Production':
      case 'Dispatched':
      case 'Shipped':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Delivered':
        return 'bg-green/10 text-green border-green/20';
      default:
        return 'bg-cream text-brandText border-cream-dark';
    }
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Studio Welcome Banner */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-cream-dark shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-terracotta">
              Ayubowan & Welcome
            </span>
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-green" />
            <span className="text-[10px] font-bold text-green">
              {dashboard?.status === 'Approved' ? 'Verified Studio Active' : 'Studio Open for Listings'}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-black text-green tracking-tight">
            {dashboard?.studioName || user?.studioName || `${user?.name || 'Master Artisan'}'s Studio`}
          </h1>
          <p className="text-xs text-brandText-muted mt-1 max-w-xl">
            Direct village remittance tracking, creation inventory, and live orders across the island and overseas collectors.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/artisan/add-product"
            className="inline-flex items-center gap-2 bg-terracotta hover:bg-terracotta-hover text-white text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-xl shadow-sm transition active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>List New Craft</span>
          </Link>

          <Link
            to="/artisan/orders"
            className="inline-flex items-center gap-2 bg-cream hover:bg-cream-dark text-brandText border border-cream-dark text-xs font-bold uppercase tracking-wider px-4 py-3 rounded-xl transition"
          >
            <ShoppingCart className="w-4 h-4 text-green" />
            <span>View Orders</span>
          </Link>
        </div>
      </div>

      {loading ? (
        <div className="py-16 text-center">
          <div className="w-8 h-8 border-4 border-green/20 border-t-green rounded-full animate-spin mx-auto mb-3" />
          <p className="text-xs text-brandText-muted">Loading studio metrics...</p>
        </div>
      ) : (
        <>
          {/* STAT CARDS GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {stats.map((s, idx) => {
              const Icon = s.icon;
              return (
                <div
                  key={idx}
                  className="bg-white p-6 rounded-3xl border border-cream-dark shadow-sm hover:border-gold/40 transition group"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-brandText-muted">
                      {s.label}
                    </span>
                    <div className={`w-9 h-9 rounded-2xl flex items-center justify-center font-bold ${s.badgeBg}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>
                  <p className="text-2xl font-serif font-black text-brandText">
                    {s.isCurrency ? format(s.valueLKR) : s.value}
                  </p>
                  <p className="text-[11px] text-green font-semibold mt-1">{s.change}</p>
                </div>
              );
            })}
          </div>

          {/* 2-COLUMN SECTION: RECENT ORDERS & STUDIO ALERTS */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Recent Village Orders */}
            <div className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-7 border border-cream-dark shadow-sm space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-cream">
                <div>
                  <h2 className="text-lg font-serif font-bold text-green">
                    Recent Orders for Your Creations
                  </h2>
                  <p className="text-xs text-brandText-muted">
                    Prepare packaging and confirm village courier dispatch
                  </p>
                </div>
                <Link
                  to="/artisan/orders"
                  className="text-xs font-bold text-terracotta hover:underline inline-flex items-center gap-1"
                >
                  <span>All Orders</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {recentOrders.length === 0 ? (
                <div className="py-10 text-center space-y-2">
                  <p className="text-xs font-semibold text-brandText">No orders placed for your creations yet.</p>
                  <p className="text-[11px] text-brandText-muted">
                    Publish handcrafted works in your studio so collectors can discover and order them.
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-cream">
                  {recentOrders.map((ord) => {
                    const firstItem = ord.orderItems?.[0];
                    const orderDate = ord.createdAt
                      ? new Date(ord.createdAt).toLocaleDateString('en-LK', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })
                      : 'Recent';
                    return (
                      <div
                        key={ord._id || ord.id}
                        className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-brandText text-xs font-mono">
                              {ord.orderNumber || ord._id}
                            </span>
                            <span className="text-[10px] text-brandText-light">• {orderDate}</span>
                            <span
                              className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full border ${getStatusClass(
                                ord.status
                              )}`}
                            >
                              {ord.status}
                            </span>
                          </div>
                          <h3 className="font-serif font-bold text-sm text-brandText mt-1">
                            {firstItem?.name || 'Handcrafted Order'}{' '}
                            <span className="text-brandText-muted font-sans font-normal text-xs">
                              × {firstItem?.qty || 1}
                            </span>
                          </h3>
                          <p className="text-xs text-brandText-muted mt-0.5">
                            For {ord.shippingAddress?.fullName || ord.user?.name || 'Collector'} (
                            {ord.shippingAddress?.city || 'Sri Lanka'})
                          </p>
                        </div>

                        <div className="text-right sm:shrink-0">
                          <p className="text-base font-serif font-black text-brandText">
                            {format(ord.totalPrice || 0)}
                          </p>
                          <span className="text-[10px] text-green font-bold block">
                            85%+ Direct Artisan Remittance
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Right: Low Stock Alerts & Craft Tips */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-white rounded-3xl p-6 border border-cream-dark shadow-sm space-y-4">
                <div className="flex items-center gap-2 text-terracotta font-bold text-xs uppercase tracking-wider">
                  <AlertTriangle className="w-4 h-4" />
                  <span>Studio Low Stock Notice</span>
                </div>
                <p className="text-xs text-brandText-muted">
                  Creations with 5 or fewer pieces remaining in your studio:
                </p>

                {lowStockCreations.length === 0 ? (
                  <p className="text-xs text-green font-semibold bg-cream/70 p-3 rounded-2xl border border-cream-dark">
                    All listed creations are well stocked.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {lowStockCreations.map((item) => (
                      <div
                        key={item.id}
                        className="p-3 bg-cream/70 rounded-2xl border border-cream-dark flex items-center justify-between"
                      >
                        <div>
                          <p className="text-xs font-bold text-brandText line-clamp-1">{item.name}</p>
                          <p className="text-[10px] text-brandText-muted">{item.category}</p>
                        </div>
                        <span className="px-2 py-1 rounded-xl bg-rose-50 text-rose-700 text-[11px] font-bold shrink-0">
                          {item.stock} left
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                <Link
                  to="/artisan/my-products"
                  className="block text-center text-xs font-bold text-green hover:underline pt-1"
                >
                  Manage Full Inventory &rarr;
                </Link>
              </div>

              <div className="bg-green text-white rounded-3xl p-6 space-y-3 shadow-md relative overflow-hidden">
                <div className="w-20 h-20 rounded-full bg-white/5 absolute -right-4 -bottom-4 pointer-events-none" />
                <h3 className="font-serif font-bold text-gold text-base">
                  The Heritage Trust Guarantee
                </h3>
                <p className="text-xs text-cream/90 leading-relaxed">
                  Every order placed through LankaCraft is protected by automated bank-grade escrow. Funds release directly to your registered bank account upon verified postal tracking confirmation.
                </p>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
