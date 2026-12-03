import React, { useState, useEffect } from 'react';
import { useCurrency } from '../../context/CurrencyContext';
import orderService from '../../services/orderService';
import {
  ShoppingCart,
  CheckCircle,
  MapPin,
  User,
  Package,
  Phone,
  Printer,
  ChevronDown,
} from 'lucide-react';

/**
 * Artisan Orders Component
 * Fetches live orders placed for the logged-in artisan's creations via GET /api/orders/artisan
 * and persists status updates via PATCH /api/orders/:id/status.
 */
export default function Orders() {
  const { format } = useCurrency();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('All');
  const [toastMessage, setToastMessage] = useState(null);

  useEffect(() => {
    let isMounted = true;

    async function fetchOrders() {
      try {
        setLoading(true);
        const data = await orderService.getArtisanOrders();
        if (isMounted) {
          setOrders(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        if (isMounted) {
          setToastMessage(err.message || 'Could not load studio orders.');
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    fetchOrders();
    return () => {
      isMounted = false;
    };
  }, []);

  const statusOptions = [
    'Pending',
    'In Production',
    'Dispatched',
    'Delivered',
    'Cancelled',
  ];

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Pending':
        return 'bg-amber-100 text-amber-800 border-amber-300';
      case 'In Production':
      case 'Processing':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'Dispatched':
      case 'Shipped':
        return 'bg-purple-100 text-purple-800 border-purple-300';
      case 'Delivered':
        return 'bg-green/10 text-green border-green/30';
      case 'Cancelled':
        return 'bg-rose-100 text-rose-800 border-rose-300';
      default:
        return 'bg-cream text-brandText border-cream-dark';
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await orderService.updateOrderStatus(orderId, newStatus);
      setOrders((prev) =>
        prev.map((ord) => ((ord._id || ord.id) === orderId ? { ...ord, status: newStatus } : ord))
      );
      setToastMessage(`Order status updated to "${newStatus}".`);
      setTimeout(() => setToastMessage(null), 3000);
    } catch (err) {
      setToastMessage(err.message || 'Failed to update order status.');
    }
  };

  const filteredOrders = orders.filter((ord) => {
    if (activeTab === 'All') return true;
    return ord.status?.toLowerCase() === activeTab.toLowerCase();
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {toastMessage && (
        <div className="p-3 bg-green text-white text-xs font-bold rounded-2xl shadow-md flex items-center justify-between animate-fade-in">
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-gold" />
            <span>{toastMessage}</span>
          </div>
          <button onClick={() => setToastMessage(null)} className="text-white hover:text-gold text-xs">
            ✕
          </button>
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-terracotta block mb-1">
            Studio Fulfillment
          </span>
          <h1 className="text-2xl sm:text-3xl font-serif font-black text-green tracking-tight">
            Orders & Shipments
          </h1>
          <p className="text-xs text-brandText-muted mt-0.5">
            Track customer requests, prepare village parcels, and manage fulfillment dispatch statuses
          </p>
        </div>

        <button
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 bg-white hover:bg-cream border border-cream-dark text-brandText text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-xl shadow-sm transition self-start sm:self-auto"
        >
          <Printer className="w-4 h-4 text-brandText-muted" />
          <span>Print Manifest</span>
        </button>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto pb-1 border-b border-cream">
        {['All', 'Pending', 'In Production', 'Dispatched', 'Delivered'].map((tab) => {
          const count =
            tab === 'All'
              ? orders.length
              : orders.filter((o) => o.status?.toLowerCase() === tab.toLowerCase()).length;
          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${
                activeTab === tab
                  ? 'bg-green text-white shadow-sm'
                  : 'bg-white hover:bg-cream text-brandText border border-cream-dark'
              }`}
            >
              {tab} ({count})
            </button>
          );
        })}
      </div>

      <div className="space-y-5">
        {loading ? (
          <div className="bg-white rounded-3xl p-16 text-center border border-cream-dark shadow-sm">
            <div className="w-8 h-8 border-4 border-green/20 border-t-green rounded-full animate-spin mx-auto mb-3" />
            <p className="text-xs text-brandText-muted">Loading studio fulfillment orders...</p>
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="bg-white rounded-3xl p-16 text-center border border-cream-dark shadow-sm">
            <ShoppingCart className="w-10 h-10 text-brandText-light mx-auto mb-2" />
            <h3 className="font-serif font-bold text-brandText text-base">No Orders In This Category</h3>
            <p className="text-xs text-brandText-muted max-w-sm mx-auto mt-1">
              There are currently no orders marked as &quot;{activeTab}&quot;.
            </p>
          </div>
        ) : (
          filteredOrders.map((ord) => {
            const oid = ord._id || ord.id;
            const orderDate = ord.createdAt
              ? new Date(ord.createdAt).toLocaleDateString('en-LK', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })
              : ord.date;
            const customerName = ord.shippingAddress?.fullName || ord.user?.name || 'Collector';
            const customerAddress = ord.shippingAddress
              ? `${ord.shippingAddress.address}, ${ord.shippingAddress.city}, ${ord.shippingAddress.country}`
              : '';
            const customerPhone = ord.shippingAddress?.phone || ord.user?.phone || 'N/A';
            const items = ord.orderItems || [];

            return (
              <article
                key={oid}
                className="bg-white rounded-3xl p-6 sm:p-7 border border-cream-dark shadow-sm space-y-5 hover:border-gold/30 transition"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-cream">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-cream text-terracotta flex items-center justify-center font-bold">
                      <Package className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-brandText text-sm sm:text-base">
                          {ord.orderNumber || oid}
                        </span>
                        <span className="text-xs text-brandText-muted">• {orderDate}</span>
                      </div>
                      <span className="text-[11px] text-brandText-light block">
                        Direct Island Craft Escrow Protected
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-brandText-muted">Fulfillment Status:</span>
                    <div className="relative inline-block">
                      <select
                        value={ord.status}
                        onChange={(e) => handleStatusChange(oid, e.target.value)}
                        className={`text-xs font-bold border rounded-xl pl-3 pr-8 py-1.5 appearance-none cursor-pointer focus:outline-none focus:ring-1 focus:ring-terracotta ${getStatusBadge(
                          ord.status
                        )}`}
                      >
                        {statusOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="w-3.5 h-3.5 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none opacity-60" />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 text-xs items-start">
                  <div className="md:col-span-4 p-4 bg-cream/50 rounded-2xl border border-cream-dark space-y-1.5">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-brandText-light block">
                      Collector Information
                    </span>
                    <p className="font-bold text-brandText text-sm flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-green" />
                      <span>{customerName}</span>
                    </p>
                    <p className="text-brandText-muted flex items-start gap-1.5 pt-0.5">
                      <MapPin className="w-3.5 h-3.5 text-terracotta shrink-0 mt-0.5" />
                      <span>{customerAddress}</span>
                    </p>
                    <p className="text-brandText-muted flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-brandText-light" />
                      <span>{customerPhone}</span>
                    </p>
                  </div>

                  <div className="md:col-span-5 space-y-2.5">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-brandText-light block">
                      Ordered Handcrafted Works
                    </span>
                    <div className="space-y-2">
                      {items.map((it, idx) => (
                        <div key={idx} className="flex items-center gap-3">
                          <img
                            src={it.image}
                            alt={it.name}
                            className="w-12 h-12 rounded-xl object-cover border border-cream-dark bg-cream shrink-0"
                          />
                          <div>
                            <p className="font-bold text-brandText">{it.name}</p>
                            <p className="text-[11px] text-brandText-muted">
                              Quantity: {it.qty} × {format(it.price)}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {ord.shippingAddress?.specialNotes && (
                      <div className="p-2.5 bg-cream/70 rounded-xl border border-cream-dark text-[11px] text-brandText-muted">
                        <strong className="text-brandText">Collector Note:</strong>{' '}
                        {ord.shippingAddress.specialNotes}
                      </div>
                    )}
                  </div>

                  <div className="md:col-span-3 p-4 bg-cream/60 rounded-2xl border border-cream-dark text-right space-y-1">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-brandText-light block">
                      Artisan Remittance Payout
                    </span>
                    <p className="text-xl font-serif font-black text-green">
                      {format(ord.totalPrice || 0)}
                    </p>
                    <span className="text-[10px] text-brandText-muted block">
                      Includes 85%+ fair-trade craft share
                    </span>
                    <span className="inline-block mt-2 px-2 py-0.5 rounded-full bg-green text-gold text-[9px] font-bold uppercase">
                      {ord.escrowStatus || 'Escrow Secured'}
                    </span>
                  </div>
                </div>
              </article>
            );
          })
        )}
      </div>
    </div>
  );
}
