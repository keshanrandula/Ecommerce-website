import React, { useState } from 'react';
import { useCurrency } from '../../context/CurrencyContext';
import {
  ShoppingCart,
  CheckCircle,
  Truck,
  Search,
  Filter,
  DollarSign,
  ShieldCheck,
  ChevronDown,
  AlertCircle,
  User,
  Package,
} from 'lucide-react';

/**
 * ManageOrders Component
 * Platform-wide order oversight, escrow settlement, and dispute resolution console.
 */
export default function ManageOrders() {
  const { format } = useCurrency();

  // All Platform Orders
  const [orders, setOrders] = useState([
    {
      id: 'LK-849204',
      date: 'Nov 29, 2026',
      buyer: 'Dilshan Fernando',
      buyerEmail: 'dilshan@example.lk',
      buyerLocation: 'Colombo, Sri Lanka',
      artisan: 'Rohini Jayawardena',
      studio: 'Dumbara Heritage Looms (Kandy)',
      item: 'Handwoven Dumbara Cushion Cover (x2)',
      totalLKR: 37000,
      escrowStatus: 'Held in Escrow',
      status: 'In Production',
    },
    {
      id: 'LK-781920',
      date: 'Nov 28, 2026',
      buyer: 'Amelia Vance',
      buyerEmail: 'amelia@ukarts.org',
      buyerLocation: 'London, United Kingdom',
      artisan: 'Somapala Gunasekara',
      studio: 'Ruhunu Mask Carving Guild (Ambalangoda)',
      item: 'Traditional Kaduru Raksha Mask (Gurulu)',
      totalLKR: 24500,
      escrowStatus: 'Held in Escrow',
      status: 'Dispatched',
    },
    {
      id: 'LK-730194',
      date: 'Nov 26, 2026',
      buyer: 'Nirmal Gunawardena',
      buyerEmail: 'nirmal@ceylontea.lk',
      buyerLocation: 'Kandy, Sri Lanka',
      artisan: 'Bandara Wijesinghe',
      studio: 'Dumbara Master Weavers',
      item: 'Golden Ceylon Silver Tips Tea (x2)',
      totalLKR: 15600,
      escrowStatus: 'Released to Artisan',
      status: 'Delivered',
    },
    {
      id: 'LK-672911',
      date: 'Nov 24, 2026',
      buyer: 'Tariq Al-Mansoor',
      buyerEmail: 'tariq@emirates.ae',
      buyerLocation: 'Dubai, UAE',
      artisan: 'Sunil Fernando',
      studio: 'Kalutara Pottery Works',
      item: 'Hand-Carved Coconut Shell Teapot & Cups',
      totalLKR: 14200,
      escrowStatus: 'Released to Artisan',
      status: 'Delivered',
    },
    {
      id: 'LK-592019',
      date: 'Nov 22, 2026',
      buyer: 'Claire Dupont',
      buyerEmail: 'claire@paris.fr',
      buyerLocation: 'Paris, France',
      artisan: 'Rohini Jayawardena',
      studio: 'Dumbara Heritage Looms (Kandy)',
      item: 'Ancestral Dumbara Table Tapestry',
      totalLKR: 32000,
      escrowStatus: 'Held in Escrow',
      status: 'Pending',
    },
  ]);

  const [activeTab, setActiveTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMessage, setToastMessage] = useState(null);

  const statusOptions = ['Pending', 'In Production', 'Dispatched', 'Delivered', 'Cancelled'];

  // Filter logic
  const filteredOrders = orders.filter((ord) => {
    const matchesSearch =
      ord.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ord.buyer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ord.artisan.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ord.item.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTab = activeTab === 'All' || ord.status.toLowerCase() === activeTab.toLowerCase();
    return matchesSearch && matchesTab;
  });

  // Action: Status Override
  const handleStatusOverride = (orderId, newStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
    );
    setToastMessage(`Order ${orderId} status changed to "${newStatus}".`);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Action: Escrow Release
  const handleReleaseEscrow = (orderId) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, escrowStatus: 'Released to Artisan' } : o))
    );
    setToastMessage(`Escrow funds released to artisan bank account for Order ${orderId}.`);
    setTimeout(() => setToastMessage(null), 3000);
  };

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
            Platform Commerce
          </span>
          <h1 className="text-2xl sm:text-3xl font-serif font-black text-green tracking-tight">
            All Platform Orders & Escrow
          </h1>
          <p className="text-xs text-brandText-muted mt-0.5">
            Monitor orders across all village cooperatives, override fulfillment statuses, and release artisan remittances
          </p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-cream-dark shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-brandText-light absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Order ID, buyer, or artisan..."
            className="w-full pl-10 pr-4 py-2 bg-cream border border-cream-dark rounded-xl text-xs text-brandText placeholder:text-brandText-light focus:outline-none focus:ring-1 focus:ring-terracotta"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto">
          {['All', 'Pending', 'In Production', 'Dispatched', 'Delivered'].map((tab) => {
            const count =
              tab === 'All'
                ? orders.length
                : orders.filter((o) => o.status.toLowerCase() === tab.toLowerCase()).length;
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap ${
                  activeTab === tab
                    ? 'bg-green text-white shadow-sm'
                    : 'bg-cream text-brandText hover:bg-cream-dark border border-cream-dark'
                }`}
              >
                {tab} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* ORDERS TABLE */}
      <div className="bg-white rounded-3xl border border-cream-dark shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-cream/60 text-brandText-muted uppercase tracking-wider font-bold text-[10px] border-b border-cream">
              <tr>
                <th className="py-4 px-5">Order ID & Date</th>
                <th className="py-4 px-4">Collector (Buyer)</th>
                <th className="py-4 px-4">Artisan Studio</th>
                <th className="py-4 px-4">Total Amount</th>
                <th className="py-4 px-4">Escrow Status</th>
                <th className="py-4 px-4">Fulfillment Status</th>
                <th className="py-4 px-5 text-right">Admin Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-cream">
              {filteredOrders.map((ord) => (
                <tr key={ord.id} className="hover:bg-cream/30 transition group">
                  {/* Order ID & Date */}
                  <td className="py-4 px-5">
                    <span className="font-mono font-bold text-xs text-brandText block">
                      {ord.id}
                    </span>
                    <span className="text-[10px] text-brandText-muted">{ord.date}</span>
                  </td>

                  {/* Buyer */}
                  <td className="py-4 px-4">
                    <p className="font-bold text-brandText">{ord.buyer}</p>
                    <p className="text-[10px] text-brandText-muted">{ord.buyerLocation}</p>
                  </td>

                  {/* Artisan */}
                  <td className="py-4 px-4">
                    <p className="font-semibold text-brandText">{ord.artisan}</p>
                    <p className="text-[10px] text-brandText-muted">{ord.studio}</p>
                  </td>

                  {/* Total */}
                  <td className="py-4 px-4 font-serif font-black text-sm text-green">
                    {format(ord.totalLKR)}
                  </td>

                  {/* Escrow Status */}
                  <td className="py-4 px-4">
                    <span
                      className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                        ord.escrowStatus === 'Released to Artisan'
                          ? 'bg-green/10 text-green border-green/30'
                          : 'bg-amber-100 text-amber-800 border-amber-300'
                      }`}
                    >
                      {ord.escrowStatus}
                    </span>
                  </td>

                  {/* Status Dropdown */}
                  <td className="py-4 px-4">
                    <div className="relative inline-block">
                      <select
                        value={ord.status}
                        onChange={(e) => handleStatusOverride(ord.id, e.target.value)}
                        className="text-[11px] font-bold border border-cream-dark rounded-xl pl-2.5 pr-6 py-1 bg-white text-brandText appearance-none cursor-pointer focus:outline-none focus:ring-1 focus:ring-terracotta"
                      >
                        {statusOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="w-3 h-3 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none opacity-60" />
                    </div>
                  </td>

                  {/* Escrow Release Button */}
                  <td className="py-4 px-5 text-right">
                    {ord.escrowStatus === 'Held in Escrow' ? (
                      <button
                        onClick={() => handleReleaseEscrow(ord.id)}
                        className="px-2.5 py-1 bg-green hover:bg-green-dark text-white text-[10px] font-bold uppercase rounded-lg transition"
                        title="Release payment to artisan"
                      >
                        Release Escrow
                      </button>
                    ) : (
                      <span className="text-[10px] font-bold text-green flex items-center justify-end gap-1">
                        <CheckCircle className="w-3 h-3" />
                        <span>Settled</span>
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
