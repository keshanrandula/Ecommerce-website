import React from 'react';
import { Link } from 'react-router-dom';
import { useCurrency } from '../../context/CurrencyContext';
import {
  DollarSign,
  Users,
  PackageCheck,
  ShieldAlert,
  ArrowRight,
  CheckCircle,
  Clock,
  TrendingUp,
  Award,
  Layers,
  Sparkles,
} from 'lucide-react';

/**
 * AdminDashboard Component
 * Governance, island sales volume, artisan compliance vetting, and platform operations.
 */
export default function AdminDashboard() {
  const { format } = useCurrency();

  // Platform Level High-Level Metrics
  const metrics = [
    {
      title: 'Gross Platform Volume',
      valueLKR: 3840000, // LKR 3.84M
      isCurrency: true,
      change: '+22.4% vs last month',
      icon: DollarSign,
      bg: 'bg-green/10 text-green',
    },
    {
      title: 'Registered Master Artisans',
      value: '48 Masters',
      isCurrency: false,
      change: '3 applications pending',
      icon: Users,
      bg: 'bg-terracotta/10 text-terracotta',
    },
    {
      title: 'Catalogue Works Listed',
      value: '286 Pieces',
      isCurrency: false,
      change: '100% authenticity verified',
      icon: PackageCheck,
      bg: 'bg-gold/10 text-brandText',
    },
    {
      title: 'Escrow Dispute Rate',
      value: '0.12%',
      isCurrency: false,
      change: 'Zero fraudulent claims',
      icon: ShieldAlert,
      bg: 'bg-cream-dark text-green',
    },
  ];

  // Pending Artisan Applications requiring admin vetting
  const pendingArtisans = [
    {
      id: 'app-101',
      name: 'Chandana Wickramasinghe',
      studio: 'Moratuwa Teak & Kolam Masks',
      district: 'Western Province (Moratuwa)',
      craft: 'Traditional Wood Carving & Kolam Masks',
      submittedDate: '2 hours ago',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 'app-102',
      name: 'Menaka Alahakoon',
      studio: 'Galle Heritage Beeralu Lace',
      district: 'Southern Province (Galle Fort)',
      craft: 'Handwoven Bobbin Lace (Beeralu)',
      submittedDate: 'Yesterday',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 'app-103',
      name: 'Sithara Dissanayake',
      studio: 'Uva High Mountain Spice Garden',
      district: 'Uva Province (Bandarawela)',
      craft: 'Organic Ceylon Cardamom & Cloves',
      submittedDate: 'Nov 27, 2026',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    },
  ];

  // Recent Platform-wide Orders
  const recentPlatformOrders = [
    {
      id: 'LK-849204',
      buyer: 'Dilshan Fernando (Colombo)',
      artisan: 'Rohini Jayawardena (Dumbara)',
      amountLKR: 37000,
      status: 'In Production',
      statusClass: 'bg-blue-100 text-blue-800',
    },
    {
      id: 'LK-781920',
      buyer: 'Amelia Vance (London, UK)',
      artisan: 'Somapala Gunasekara (Ambalangoda)',
      amountLKR: 24500,
      status: 'Dispatched',
      statusClass: 'bg-purple-100 text-purple-800',
    },
    {
      id: 'LK-672911',
      buyer: 'Tariq Al-Mansoor (Dubai, UAE)',
      artisan: 'Sunil Fernando (Kalutara)',
      amountLKR: 14200,
      status: 'Delivered',
      statusClass: 'bg-green/10 text-green',
    },
  ];

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Admin Header */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-cream-dark shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-terracotta">
              Platform Governance
            </span>
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-green" />
            <span className="text-[10px] font-bold text-green">Island Systems Healthy</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-black text-green tracking-tight">
            LankaCraft Moderation Console
          </h1>
          <p className="text-xs text-brandText-muted mt-1 max-w-xl">
            Oversee village artisan compliance, approve master makers, moderate catalogue crafts, and monitor secure escrow payments.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/admin/manage-artisans"
            className="inline-flex items-center gap-2 bg-green hover:bg-green-dark text-white text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-xl shadow-sm transition active:scale-95"
          >
            <Users className="w-4 h-4 text-gold" />
            <span>Vet Artisans</span>
          </Link>

          <Link
            to="/admin/manage-products"
            className="inline-flex items-center gap-2 bg-cream hover:bg-cream-dark text-brandText border border-cream-dark text-xs font-bold uppercase tracking-wider px-4 py-3 rounded-xl transition"
          >
            <Layers className="w-4 h-4 text-terracotta" />
            <span>Moderate Crafts</span>
          </Link>
        </div>
      </div>

      {/* METRICS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {metrics.map((m, idx) => {
          const Icon = m.icon;
          return (
            <div
              key={idx}
              className="bg-white p-6 rounded-3xl border border-cream-dark shadow-sm hover:border-gold/40 transition group"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] font-bold uppercase tracking-wider text-brandText-muted">
                  {m.title}
                </span>
                <div className={`w-9 h-9 rounded-2xl flex items-center justify-center font-bold ${m.bg}`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <p className="text-2xl font-serif font-black text-brandText">
                {m.isCurrency ? format(m.valueLKR) : m.value}
              </p>
              <p className="text-[11px] text-green font-semibold mt-1 flex items-center gap-1">
                <span>{m.change}</span>
              </p>
            </div>
          );
        })}
      </div>

      {/* 2-COLUMN SECTION: PENDING ARTISAN APPLICATIONS & RECENT PLATFORM ORDERS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Pending Artisan Applications (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-7 border border-cream-dark shadow-sm space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-cream">
            <div>
              <h2 className="text-lg font-serif font-bold text-green flex items-center gap-2">
                <span>Pending Artisan Applications</span>
                <span className="text-[11px] font-sans font-bold bg-terracotta text-white px-2 py-0.5 rounded-full">
                  {pendingArtisans.length}
                </span>
              </h2>
              <p className="text-xs text-brandText-muted">
                Review workshop credentials and heritage lineage documents
              </p>
            </div>
            <Link
              to="/admin/manage-artisans"
              className="text-xs font-bold text-terracotta hover:underline inline-flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="divide-y divide-cream">
            {pendingArtisans.map((artisan) => (
              <div key={artisan.id} className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <img
                    src={artisan.avatar}
                    alt={artisan.name}
                    className="w-12 h-12 rounded-2xl object-cover border border-cream-dark bg-cream shrink-0"
                  />
                  <div>
                    <h3 className="font-bold text-brandText text-sm">
                      {artisan.name}
                    </h3>
                    <p className="text-xs text-brandText-muted font-medium">
                      {artisan.studio}
                    </p>
                    <span className="text-[10px] text-terracotta font-semibold">
                      {artisan.craft} • {artisan.district}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 sm:shrink-0">
                  <Link
                    to="/admin/manage-artisans"
                    className="px-3 py-1.5 bg-green hover:bg-green-dark text-white text-[11px] font-bold rounded-xl transition"
                  >
                    Review & Approve
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Recent Orders & Escrow Watch (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-7 border border-cream-dark shadow-sm space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-cream">
            <div>
              <h2 className="text-lg font-serif font-bold text-green">
                Platform Escrow Live Stream
              </h2>
              <p className="text-xs text-brandText-muted">Direct remittances across cooperatives</p>
            </div>
            <Link
              to="/admin/manage-orders"
              className="text-xs font-bold text-terracotta hover:underline"
            >
              All Orders
            </Link>
          </div>

          <div className="space-y-3">
            {recentPlatformOrders.map((ord) => (
              <div key={ord.id} className="p-3.5 bg-cream/60 rounded-2xl border border-cream-dark space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-xs text-brandText">{ord.id}</span>
                  <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ${ord.statusClass}`}>
                    {ord.status}
                  </span>
                </div>
                <p className="text-xs text-brandText-muted line-clamp-1">
                  <strong className="text-brandText">Buyer:</strong> {ord.buyer}
                </p>
                <div className="flex items-center justify-between pt-1 border-t border-cream">
                  <span className="text-[11px] text-brandText-muted">To: {ord.artisan}</span>
                  <span className="font-serif font-black text-xs text-green">{format(ord.amountLKR)}</span>
                </div>
              </div>
            ))}
          </div>

          {/* UNESCO Compliance Card */}
          <div className="p-4 rounded-2xl bg-cream border border-cream-dark text-xs text-brandText-muted space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-green">
              <Award className="w-4 h-4 text-gold" />
              <span>UNESCO Intangible Cultural Heritage Compliance</span>
            </div>
            <p className="text-[11px] leading-relaxed">
              All 286 active craft listings have passed the Sri Lankan Traditional Knowledge & Fair Trade Guild charter inspection.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
