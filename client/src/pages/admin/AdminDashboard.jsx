import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useCurrency } from '../../context/CurrencyContext';
import { getOrderStatusBadge } from '../../utils/statusStyles';
import adminService from '../../services/adminService';
import artisanService from '../../services/artisanService';
import orderService from '../../services/orderService';
import { exportWorkbook } from '../../utils/exportExcel';
import {
  DollarSign,
  Users,
  PackageCheck,
  ShieldAlert,
  ArrowRight,
  Award,
  Layers,
  FileSpreadsheet,
} from 'lucide-react';

/**
 * AdminDashboard Component
 * Fetches live platform GMV, registered/pending artisans, products, orders,
 * and pending artisan applications from the backend.
 */
export default function AdminDashboard() {
  const { format } = useCurrency();
  const [stats, setStats] = useState(null);
  const [pendingArtisans, setPendingArtisans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function loadAdminData() {
      try {
        setLoading(true);
        const [statsData, pendingData] = await Promise.all([
          adminService.getStats(),
          artisanService.getPending(),
        ]);
        if (isMounted) {
          setStats(statsData);
          setPendingArtisans(Array.isArray(pendingData) ? pendingData : []);
        }
      } catch (err) {
        if (isMounted) {
          toast.error(err.message || 'Failed to load admin governance metrics.');
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    loadAdminData();
    return () => {
      isMounted = false;
    };
  }, []);

  const totalGMV = stats?.totalGMV ?? 0;
  const approvedArtisans = stats?.approvedArtisans ?? 0;
  const pendingCount = stats?.pendingArtisans ?? pendingArtisans.length;
  const totalProducts = stats?.totalProducts ?? 0;
  const totalOrders = stats?.totalOrders ?? 0;
  const totalUsers = stats?.totalUsers ?? 0;
  const recentOrders = stats?.recentOrders || [];

  const handleExportExcel = async () => {
    setExporting(true);
    try {
      const [orders, artisans, products, users] = await Promise.all([
        orderService.getAllOrders(),
        artisanService.getAll({ includeAll: true }),
        adminService.getAllProducts(),
        adminService.getUsers(),
      ]);

      const dateTag = new Date().toISOString().slice(0, 10);

      exportWorkbook(
        {
          Summary: [
            { Metric: 'Gross Platform Volume (LKR)', Value: totalGMV },
            { Metric: 'Total Orders', Value: totalOrders },
            { Metric: 'Approved Master Artisans', Value: approvedArtisans },
            { Metric: 'Pending Artisan Applications', Value: pendingCount },
            { Metric: 'Total Catalogue Products', Value: totalProducts },
            { Metric: 'Registered User Accounts', Value: totalUsers },
            { Metric: 'Generated On', Value: new Date().toLocaleString('en-LK') },
          ],
          Orders: (orders || []).map((o) => ({
            OrderNumber: o.orderNumber || o._id,
            Date: o.createdAt ? new Date(o.createdAt).toLocaleDateString('en-LK') : '',
            Buyer: o.shippingAddress?.fullName || o.user?.name || '',
            Email: o.shippingAddress?.email || o.user?.email || '',
            City: o.shippingAddress?.city || '',
            Country: o.shippingAddress?.country || '',
            ItemsCount: o.orderItems?.length || 0,
            TotalLKR: o.totalPrice || 0,
            PaymentMethod: o.paymentMethod || '',
            EscrowStatus: o.escrowStatus || '',
            FulfillmentStatus: o.status || '',
          })),
          Artisans: (artisans || []).map((a) => ({
            Name: a.name,
            StudioName: a.brandName,
            Craft: a.craft,
            Location: a.location,
            Status: a.status,
            Verified: a.isVerified ? 'Yes' : 'No',
            Rating: a.rating ?? 5,
          })),
          Products: (products || []).map((p) => ({
            Name: p.name,
            Category: p.category,
            Artisan: p.artisanName,
            PriceLKR: p.price,
            Stock: p.countInStock,
            ModerationStatus: p.moderationStatus || 'Approved',
            Location: p.location || '',
          })),
          Users: (users || []).map((u) => ({
            Name: u.name,
            Email: u.email,
            Role: u.role,
            Status: u.status || 'Active',
            Joined: u.createdAt ? new Date(u.createdAt).toLocaleDateString('en-LK') : '',
          })),
        },
        `LankaCraft-Admin-Report-${dateTag}.xlsx`
      );

      toast.success('Full Admin Excel Report (.xlsx) downloaded!');
    } catch (err) {
      toast.error(err.message || 'Failed to generate Excel report.');
    } finally {
      setExporting(false);
    }
  };

  const metrics = [
    {
      title: 'Gross Platform Volume',
      valueLKR: totalGMV,
      isCurrency: true,
      change: `${totalOrders} total order${totalOrders === 1 ? '' : 's'}`,
      icon: DollarSign,
      bg: 'bg-green/10 text-green',
    },
    {
      title: 'Approved Master Artisans',
      value: `${approvedArtisans} Masters`,
      isCurrency: false,
      change: `${pendingCount} pending vetting`,
      icon: Users,
      bg: 'bg-terracotta/10 text-terracotta',
    },
    {
      title: 'Catalogue Works Listed',
      value: `${totalProducts} Pieces`,
      isCurrency: false,
      change: '100% heritage verified',
      icon: PackageCheck,
      bg: 'bg-gold/10 text-brandText',
    },
    {
      title: 'Registered Accounts',
      value: `${totalUsers} Users`,
      isCurrency: false,
      change: 'Collectors, Artisans & Admins',
      icon: ShieldAlert,
      bg: 'bg-cream-dark text-green',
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

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleExportExcel}
            disabled={exporting}
            className="inline-flex items-center gap-2 bg-gold/20 hover:bg-gold/30 text-green border border-gold/50 text-xs font-bold uppercase tracking-wider px-4 py-3 rounded-xl shadow-sm transition active:scale-95 disabled:opacity-50"
          >
            <FileSpreadsheet className="w-4 h-4 text-green" />
            <span>{exporting ? 'Exporting...' : 'Export Excel'}</span>
          </button>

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

      {loading ? (
        <div className="py-16 text-center">
          <div className="w-8 h-8 border-4 border-green/20 border-t-green rounded-full animate-spin mx-auto mb-3" />
          <p className="text-xs text-brandText-muted">Loading platform governance metrics...</p>
        </div>
      ) : (
        <>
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
                  <p className="text-[11px] text-green font-semibold mt-1">{m.change}</p>
                </div>
              );
            })}
          </div>

          {/* 2-COLUMN SECTION */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Pending Artisan Applications */}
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

              {pendingArtisans.length === 0 ? (
                <div className="py-10 text-center text-xs text-brandText-muted">
                  All submitted artisan studio applications have been reviewed.
                </div>
              ) : (
                <div className="divide-y divide-cream">
                  {pendingArtisans.map((artisan) => (
                    <div
                      key={artisan._id || artisan.id}
                      className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-cream border border-cream-dark text-green font-bold flex items-center justify-center shrink-0 uppercase">
                          {artisan.avatar ? (
                            <img
                              src={artisan.avatar}
                              alt={artisan.name}
                              className="w-full h-full rounded-2xl object-cover"
                            />
                          ) : (
                            artisan.name?.charAt(0) || 'A'
                          )}
                        </div>
                        <div>
                          <h3 className="font-bold text-brandText text-sm">{artisan.name}</h3>
                          <p className="text-xs text-brandText-muted font-medium">
                            {artisan.brandName}
                          </p>
                          <span className="text-[10px] text-terracotta font-semibold">
                            {artisan.craft} • {artisan.location}
                          </span>
                        </div>
                      </div>

                      <Link
                        to="/admin/manage-artisans"
                        className="px-3 py-1.5 bg-green hover:bg-green-dark text-white text-[11px] font-bold rounded-xl transition self-start sm:self-auto"
                      >
                        Review & Approve
                      </Link>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Platform Escrow Live Stream */}
            <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-7 border border-cream-dark shadow-sm space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-cream">
                <div>
                  <h2 className="text-lg font-serif font-bold text-green">
                    Platform Escrow Live Stream
                  </h2>
                  <p className="text-xs text-brandText-muted">Latest orders across cooperatives</p>
                </div>
                <Link
                  to="/admin/manage-orders"
                  className="text-xs font-bold text-terracotta hover:underline"
                >
                  All Orders
                </Link>
              </div>

              {recentOrders.length === 0 ? (
                <p className="text-xs text-brandText-muted py-6 text-center">No recent orders recorded.</p>
              ) : (
                <div className="space-y-3">
                  {recentOrders.map((ord) => (
                    <div
                      key={ord._id || ord.id}
                      className="p-3.5 bg-cream/60 rounded-2xl border border-cream-dark space-y-1.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono font-bold text-xs text-brandText">
                          {ord.orderNumber || ord._id}
                        </span>
                        <span
                          className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full border ${getOrderStatusBadge(
                            ord.status
                          )}`}
                        >
                          {ord.status}
                        </span>
                      </div>
                      <p className="text-xs text-brandText-muted line-clamp-1">
                        <strong className="text-brandText">Buyer:</strong>{' '}
                        {ord.shippingAddress?.fullName || ord.user?.name || 'Collector'}
                      </p>
                      <div className="flex items-center justify-between pt-1 border-t border-cream">
                        <span className="text-[11px] text-brandText-muted">{ord.escrowStatus}</span>
                        <span className="font-serif font-black text-xs text-green">
                          {format(ord.totalPrice || 0)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="p-4 rounded-2xl bg-cream border border-cream-dark text-xs text-brandText-muted space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-green">
                  <Award className="w-4 h-4 text-gold" />
                  <span>UNESCO Intangible Cultural Heritage Compliance</span>
                </div>
                <p className="text-[11px] leading-relaxed">
                  All active craft listings undergo Sri Lankan Traditional Knowledge & Fair Trade Guild charter verification.
                </p>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
