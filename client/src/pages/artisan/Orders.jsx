import React, { useState } from 'react';
import { useCurrency } from '../../context/CurrencyContext';
import {
  ShoppingCart,
  Truck,
  CheckCircle,
  Clock,
  MapPin,
  User,
  Package,
  Phone,
  Filter,
  Printer,
  ChevronDown,
} from 'lucide-react';

/**
 * Artisan Orders Component
 * Allows artisans to manage fulfillment, packaging, and update order dispatch status
 * with real-time feedback and currency formatting.
 */
export default function Orders() {
  const { format } = useCurrency();

  // Mock Artisan Orders Dataset
  const [orders, setOrders] = useState([
    {
      id: 'LK-849204',
      date: 'Nov 29, 2026',
      customer: 'Dilshan Fernando',
      email: 'dilshan@example.lk',
      phone: '+94 77 123 4567',
      address: 'No. 45, Alfred House Gardens, Colombo 03, Sri Lanka',
      items: [
        {
          name: 'Handwoven Dumbara Cushion Cover',
          qty: 2,
          price: 18500,
          image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=800&q=80',
        },
      ],
      totalLKR: 37000,
      status: 'In Production',
      notes: 'Please pack in eco-friendly banana fiber gift box if possible.',
    },
    {
      id: 'LK-781920',
      date: 'Nov 28, 2026',
      customer: 'Amelia Vance',
      email: 'amelia.vance@ukarts.org',
      phone: '+44 7911 123456',
      address: 'Flat 4B, 18 Kensington Church Street, London W8 4EP, United Kingdom',
      items: [
        {
          name: 'Traditional Kaduru Raksha Mask (Gurulu)',
          qty: 1,
          price: 24500,
          image: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80',
        },
      ],
      totalLKR: 24500,
      status: 'Dispatched',
      trackingCode: 'SLPOST-EMS-LK948201',
      notes: 'Fragile heritage timber mask. International priority air parcel.',
    },
    {
      id: 'LK-730194',
      date: 'Nov 26, 2026',
      customer: 'Nirmal Gunawardena',
      email: 'nirmal@ceylontea.lk',
      phone: '+94 71 889 2210',
      address: 'Hill Crest Estate, Hantana Road, Kandy, Sri Lanka',
      items: [
        {
          name: 'Golden Ceylon Silver Tips Tea (100g)',
          qty: 2,
          price: 7800,
          image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=800&q=80',
        },
      ],
      totalLKR: 15600,
      status: 'Pending',
      notes: 'Direct delivery to tea estate manager office.',
    },
    {
      id: 'LK-672911',
      date: 'Nov 24, 2026',
      customer: 'Tariq Al-Mansoor',
      email: 'tariq.mansoor@emirates.ae',
      phone: '+971 50 123 4567',
      address: 'Tower 2, Apt 1402, Dubai Marina, Dubai, UAE',
      items: [
        {
          name: 'Hand-Carved Coconut Shell Teapot & Cups',
          qty: 1,
          price: 14200,
          image: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=800&q=80',
        },
      ],
      totalLKR: 14200,
      status: 'Delivered',
      trackingCode: 'DHL-EXPRESS-9920194',
      notes: 'Customer left a 5-star review for polished craftsmanship!',
    },
  ]);

  const [activeTab, setActiveTab] = useState('All');
  const [toastMessage, setToastMessage] = useState(null);

  // Status configuration
  const statusOptions = [
    'Pending',
    'In Production',
    'Dispatched',
    'Delivered',
    'Cancelled',
  ];

  // Helper for styling status pills
  const getStatusBadge = (status) => {
    switch (status) {
      case 'Pending':
        return 'bg-amber-100 text-amber-800 border-amber-300';
      case 'In Production':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'Dispatched':
        return 'bg-purple-100 text-purple-800 border-purple-300';
      case 'Delivered':
        return 'bg-green/10 text-green border-green/30';
      case 'Cancelled':
        return 'bg-rose-100 text-rose-800 border-rose-300';
      default:
        return 'bg-cream text-brandText border-cream-dark';
    }
  };

  // Update order status
  const handleStatusChange = (orderId, newStatus) => {
    setOrders((prev) =>
      prev.map((ord) => (ord.id === orderId ? { ...ord, status: newStatus } : ord))
    );
    setToastMessage(`Order ${orderId} status updated to "${newStatus}".`);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Filter orders by active tab
  const filteredOrders = orders.filter((ord) => {
    if (activeTab === 'All') return true;
    return ord.status.toLowerCase() === activeTab.toLowerCase();
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Toast Notification */}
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

      {/* Page Header */}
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

      {/* FILTER TABS */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 border-b border-cream">
        {['All', 'Pending', 'In Production', 'Dispatched', 'Delivered'].map((tab) => {
          const count =
            tab === 'All'
              ? orders.length
              : orders.filter((o) => o.status.toLowerCase() === tab.toLowerCase()).length;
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

      {/* ORDERS LIST */}
      <div className="space-y-5">
        {filteredOrders.length === 0 ? (
          <div className="bg-white rounded-3xl p-16 text-center border border-cream-dark shadow-sm">
            <ShoppingCart className="w-10 h-10 text-brandText-light mx-auto mb-2" />
            <h3 className="font-serif font-bold text-brandText text-base">No Orders In This Category</h3>
            <p className="text-xs text-brandText-muted max-w-sm mx-auto mt-1">
              There are currently no orders marked as &quot;{activeTab}&quot;.
            </p>
          </div>
        ) : (
          filteredOrders.map((ord) => (
            <article
              key={ord.id}
              className="bg-white rounded-3xl p-6 sm:p-7 border border-cream-dark shadow-sm space-y-5 hover:border-gold/30 transition"
            >
              {/* Order Top Bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-cream">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-cream text-terracotta flex items-center justify-center font-bold">
                    <Package className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-brandText text-sm sm:text-base">
                        {ord.id}
                      </span>
                      <span className="text-xs text-brandText-muted">• {ord.date}</span>
                    </div>
                    <span className="text-[11px] text-brandText-light block">
                      Direct Island Craft Escrow Protected
                    </span>
                  </div>
                </div>

                {/* Status Dropdown */}
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-brandText-muted">Fulfillment Status:</span>
                  <div className="relative inline-block">
                    <select
                      value={ord.status}
                      onChange={(e) => handleStatusChange(ord.id, e.target.value)}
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

              {/* Order Body: Customer, Items, and Net Payout */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 text-xs items-start">
                {/* Customer Details (4 cols) */}
                <div className="md:col-span-4 p-4 bg-cream/50 rounded-2xl border border-cream-dark space-y-1.5">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-brandText-light block">
                    Collector Information
                  </span>
                  <p className="font-bold text-brandText text-sm flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-green" />
                    <span>{ord.customer}</span>
                  </p>
                  <p className="text-brandText-muted flex items-start gap-1.5 pt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-terracotta shrink-0 mt-0.5" />
                    <span>{ord.address}</span>
                  </p>
                  <p className="text-brandText-muted flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-brandText-light" />
                    <span>{ord.phone}</span>
                  </p>
                </div>

                {/* Items in Order (5 cols) */}
                <div className="md:col-span-5 space-y-2.5">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-brandText-light block">
                    Ordered Handcrafted Works
                  </span>
                  <div className="space-y-2">
                    {ord.items.map((it, idx) => (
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

                  {ord.notes && (
                    <div className="p-2.5 bg-cream/70 rounded-xl border border-cream-dark text-[11px] text-brandText-muted">
                      <strong className="text-brandText">Collector Note:</strong> {ord.notes}
                    </div>
                  )}

                  {ord.trackingCode && (
                    <div className="text-[11px] text-green font-semibold">
                      Courier Tracking: <span className="font-mono">{ord.trackingCode}</span>
                    </div>
                  )}
                </div>

                {/* Net Payout Summary (3 cols) */}
                <div className="md:col-span-3 p-4 bg-cream/60 rounded-2xl border border-cream-dark text-right space-y-1">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-brandText-light block">
                    Artisan Remittance Payout
                  </span>
                  <p className="text-xl font-serif font-black text-green">
                    {format(ord.totalLKR)}
                  </p>
                  <span className="text-[10px] text-brandText-muted block">
                    Includes 85%+ fair-trade craft share
                  </span>
                  <span className="inline-block mt-2 px-2 py-0.5 rounded-full bg-green text-gold text-[9px] font-bold uppercase">
                    Escrow Secured
                  </span>
                </div>
              </div>
            </article>
          ))
        )}
      </div>
    </div>
  );
}
