import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCurrency } from '../../context/CurrencyContext';
import {
  DollarSign,
  ShoppingCart,
  Package,
  TrendingUp,
  Plus,
  ArrowRight,
  Clock,
  CheckCircle,
  Truck,
  AlertTriangle,
  Store,
} from 'lucide-react';

/**
 * Artisan Dashboard Component
 * Displays studio earnings, order metrics, recent fulfillment requests, and craft alerts.
 */
export default function Dashboard() {
  const { user } = useAuth();
  const { format } = useCurrency();

  // Studio Metrics Data
  const stats = [
    {
      label: 'Studio Earnings',
      valueLKR: 348500, // LKR 348,500
      icon: DollarSign,
      change: '+14.8% this month',
      isCurrency: true,
      badgeBg: 'bg-green/10 text-green',
    },
    {
      label: 'Village Orders',
      value: '42 Pieces',
      icon: ShoppingCart,
      change: '3 awaiting dispatch',
      isCurrency: false,
      badgeBg: 'bg-terracotta/10 text-terracotta',
    },
    {
      label: 'Active Creations',
      value: '12 Listed',
      icon: Package,
      change: '2 low stock alerts',
      isCurrency: false,
      badgeBg: 'bg-gold/10 text-brandText',
    },
    {
      label: 'Artisan Rating',
      value: '4.98 ★',
      icon: TrendingUp,
      change: '142 verified reviews',
      isCurrency: false,
      badgeBg: 'bg-cream-dark text-green',
    },
  ];

  // Recent Village Orders
  const recentOrders = [
    {
      id: 'LK-849204',
      date: 'Today, 10:45 AM',
      customer: 'Dilshan Fernando',
      location: 'Colombo 07, Sri Lanka',
      item: 'Handwoven Dumbara Cushion Cover',
      qty: 2,
      amountLKR: 37000,
      status: 'Processing',
      statusClass: 'bg-amber-100 text-amber-800 border-amber-200',
    },
    {
      id: 'LK-781920',
      date: 'Yesterday',
      customer: 'Amelia Vance',
      location: 'Kensington, London, UK',
      item: 'Traditional Kaduru Raksha Mask (Gurulu)',
      qty: 1,
      amountLKR: 24500,
      status: 'Dispatched',
      statusClass: 'bg-blue-100 text-blue-800 border-blue-200',
    },
    {
      id: 'LK-672911',
      date: 'Nov 24, 2026',
      customer: 'Tariq Al-Mansoor',
      location: 'Dubai Marina, UAE',
      item: 'Hand-Carved Coconut Shell Teapot & Cups',
      qty: 1,
      amountLKR: 14200,
      status: 'Delivered',
      statusClass: 'bg-green/10 text-green border-green/20',
    },
    {
      id: 'LK-561029',
      date: 'Nov 21, 2026',
      customer: 'Sarah Jenkins',
      location: 'Melbourne, Australia',
      item: 'Pure Ceylon Cinnamon Quills (Alba Grade)',
      qty: 3,
      amountLKR: 10500,
      status: 'Delivered',
      statusClass: 'bg-green/10 text-green border-green/20',
    },
  ];

  // Low Stock Items requiring studio production
  const lowStockCreations = [
    {
      id: 'prod-1',
      name: 'Handwoven Dumbara Cushion Cover',
      category: 'Dumbara Weaving',
      stock: 2,
      threshold: 5,
    },
    {
      id: 'prod-5',
      name: 'Gurulu Raksha Traditional Mask',
      category: 'Wood Carving & Masks',
      stock: 1,
      threshold: 3,
    },
  ];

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
            <span className="text-[10px] font-bold text-green">Studio Open for Orders</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-black text-green tracking-tight">
            {user?.studioName || `${user?.name || 'Master Artisan'}'s Studio`}
          </h1>
          <p className="text-xs text-brandText-muted mt-1 max-w-xl">
            Direct village remittance tracking, creation inventory, and live orders across the island and overseas collectors.
          </p>
        </div>

        {/* Action Buttons */}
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
              <p className="text-[11px] text-green font-semibold mt-1 flex items-center gap-1">
                <span>{s.change}</span>
              </p>
            </div>
          );
        })}
      </div>

      {/* 2-COLUMN SECTION: RECENT ORDERS & STUDIO ALERTS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Recent Village Orders (8 cols) */}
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

          <div className="divide-y divide-cream">
            {recentOrders.map((ord) => (
              <div key={ord.id} className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-brandText text-xs font-mono">{ord.id}</span>
                    <span className="text-[10px] text-brandText-light">• {ord.date}</span>
                    <span
                      className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full border ${ord.statusClass}`}
                    >
                      {ord.status}
                    </span>
                  </div>
                  <h3 className="font-serif font-bold text-sm text-brandText mt-1">
                    {ord.item} <span className="text-brandText-muted font-sans font-normal text-xs">× {ord.qty}</span>
                  </h3>
                  <p className="text-xs text-brandText-muted mt-0.5">
                    For {ord.customer} ({ord.location})
                  </p>
                </div>

                <div className="text-right sm:shrink-0">
                  <p className="text-base font-serif font-black text-brandText">
                    {format(ord.amountLKR)}
                  </p>
                  <span className="text-[10px] text-green font-bold block">
                    85%+ Direct Artisan Remittance
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Low Stock Alerts & Craft Tips (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Low Stock Warning */}
          <div className="bg-white rounded-3xl p-6 border border-cream-dark shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-terracotta font-bold text-xs uppercase tracking-wider">
              <AlertTriangle className="w-4 h-4" />
              <span>Studio Low Stock Notice</span>
            </div>
            <p className="text-xs text-brandText-muted">
              These pieces are almost sold out. Update stock or prepare materials for your next batch:
            </p>

            <div className="space-y-3">
              {lowStockCreations.map((item) => (
                <div key={item.id} className="p-3 bg-cream/70 rounded-2xl border border-cream-dark flex items-center justify-between">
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

            <Link
              to="/artisan/my-products"
              className="block text-center text-xs font-bold text-green hover:underline pt-1"
            >
              Manage Full Inventory &rarr;
            </Link>
          </div>

          {/* Fair-Trade Remittance Box */}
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
    </div>
  );
}
