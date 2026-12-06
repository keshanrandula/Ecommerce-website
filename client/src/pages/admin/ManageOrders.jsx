import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { useCurrency } from '../../context/CurrencyContext';
import { getOrderStatusBadge } from '../../utils/statusStyles';
import orderService from '../../services/orderService';
import { exportSingleSheet } from '../../utils/exportExcel';
import { CheckCircle, Search, ChevronDown, FileSpreadsheet } from 'lucide-react';

/**
 * ManageOrders Component
 * Platform-wide order oversight connected to GET /api/orders,
 * PATCH /api/orders/:id/status, and PATCH /api/orders/:id/escrow.
 */
export default function ManageOrders() {
  const { format } = useCurrency();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function loadOrders() {
      try {
        setLoading(true);
        const data = await orderService.getAllOrders();
        if (isMounted) {
          setOrders(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        if (isMounted) {
          toast.error(err.message || 'Failed to load platform orders.');
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    loadOrders();
    return () => {
      isMounted = false;
    };
  }, []);

  const statusOptions = ['Pending', 'In Production', 'Dispatched', 'Delivered', 'Cancelled'];
  const getId = (o) => o._id || o.id;

  const handleExportOrders = () => {
    const rows = filteredOrders.map((o) => ({
      OrderNumber: o.orderNumber || getId(o),
      Date: o.createdAt ? new Date(o.createdAt).toLocaleDateString('en-LK') : '',
      Buyer: o.shippingAddress?.fullName || o.user?.name || '',
      City: o.shippingAddress?.city || '',
      Country: o.shippingAddress?.country || '',
      Items: o.orderItems?.length || 0,
      TotalLKR: o.totalPrice || 0,
      EscrowStatus: o.escrowStatus || 'Held in Escrow',
      FulfillmentStatus: o.status || 'Pending',
    }));
    exportSingleSheet(rows, 'Orders', `LankaCraft-Orders-${new Date().toISOString().slice(0, 10)}.xlsx`);
    toast.success(`Exported ${rows.length} order(s) to Excel!`);
  };

  const filteredOrders = orders.filter((ord) => {
    const orderNum = ord.orderNumber || getId(ord) || '';
    const buyer = ord.shippingAddress?.fullName || ord.user?.name || '';
    const matchesSearch =
      orderNum.toLowerCase().includes(searchQuery.toLowerCase()) ||
      buyer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTab = activeTab === 'All' || ord.status?.toLowerCase() === activeTab.toLowerCase();
    return matchesSearch && matchesTab;
  });

  const handleStatusOverride = async (orderId, newStatus) => {
    try {
      await orderService.updateOrderStatus(orderId, newStatus);
      setOrders((prev) =>
        prev.map((o) => (getId(o) === orderId ? { ...o, status: newStatus } : o))
      );
      toast.success(`Order status changed to "${newStatus}".`);
    } catch (err) {
      toast.error(err.message || 'Failed to update order status.');
    }
  };

  const handleReleaseEscrow = async (orderId) => {
    try {
      await orderService.releaseEscrow(orderId);
      setOrders((prev) =>
        prev.map((o) => (getId(o) === orderId ? { ...o, escrowStatus: 'Released to Artisan' } : o))
      );
      toast.success('Escrow funds released to artisan.');
    } catch (err) {
      toast.error(err.message || 'Failed to release escrow.');
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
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

        <button
          type="button"
          onClick={handleExportOrders}
          className="self-start sm:self-auto inline-flex items-center gap-2 bg-green hover:bg-green-dark text-white text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-xl shadow-sm transition active:scale-95"
        >
          <FileSpreadsheet className="w-4 h-4 text-gold" />
          <span>Export Excel</span>
        </button>
      </div>

      <div className="bg-white p-4 rounded-2xl border border-cream-dark shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-brandText-light absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Order ID or buyer..."
            className="w-full pl-10 pr-4 py-2 bg-cream border border-cream-dark rounded-xl text-xs text-brandText placeholder:text-brandText-light focus:outline-none focus:ring-1 focus:ring-terracotta"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto">
          {['All', 'Pending', 'In Production', 'Dispatched', 'Delivered'].map((tab) => {
            const count =
              tab === 'All'
                ? orders.length
                : orders.filter((o) => o.status?.toLowerCase() === tab.toLowerCase()).length;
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

      <div className="bg-white rounded-3xl border border-cream-dark shadow-sm overflow-hidden">
        {loading ? (
          <div className="py-16 text-center">
            <div className="w-8 h-8 border-4 border-green/20 border-t-green rounded-full animate-spin mx-auto mb-3" />
            <p className="text-xs text-brandText-muted">Loading platform orders...</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-cream/60 text-brandText-muted uppercase tracking-wider font-bold text-[10px] border-b border-cream">
                <tr>
                  <th className="py-4 px-5">Order ID & Date</th>
                  <th className="py-4 px-4">Collector (Buyer)</th>
                  <th className="py-4 px-4">Items</th>
                  <th className="py-4 px-4">Total Amount</th>
                  <th className="py-4 px-4">Escrow Status</th>
                  <th className="py-4 px-4">Fulfillment Status</th>
                  <th className="py-4 px-5 text-right">Admin Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-cream">
                {filteredOrders.map((ord) => {
                  const oid = getId(ord);
                  const orderDate = ord.createdAt
                    ? new Date(ord.createdAt).toLocaleDateString('en-LK', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })
                    : '';
                  return (
                    <tr key={oid} className="hover:bg-cream/30 transition group">
                      <td className="py-4 px-5">
                        <span className="font-mono font-bold text-xs text-brandText block">
                          {ord.orderNumber || oid}
                        </span>
                        <span className="text-[10px] text-brandText-muted">{orderDate}</span>
                      </td>

                      <td className="py-4 px-4">
                        <p className="font-bold text-brandText">
                          {ord.shippingAddress?.fullName || ord.user?.name || 'Collector'}
                        </p>
                        <p className="text-[10px] text-brandText-muted">
                          {ord.shippingAddress?.city || ''}, {ord.shippingAddress?.country || 'Sri Lanka'}
                        </p>
                      </td>

                      <td className="py-4 px-4 text-brandText-muted">
                        {ord.orderItems?.length || 0} item(s)
                      </td>

                      <td className="py-4 px-4 font-serif font-black text-sm text-green">
                        {format(ord.totalPrice || 0)}
                      </td>

                      <td className="py-4 px-4">
                        <span
                          className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                            ord.escrowStatus === 'Released to Artisan'
                              ? 'bg-green/10 text-green border-green/30'
                              : 'bg-amber-100 text-amber-800 border-amber-300'
                          }`}
                        >
                          {ord.escrowStatus || 'Held in Escrow'}
                        </span>
                      </td>

                      <td className="py-4 px-4">
                        <div className="relative inline-block">
                          <select
                            value={ord.status}
                            onChange={(e) => handleStatusOverride(oid, e.target.value)}
                            className={`text-[11px] font-bold border rounded-xl pl-2.5 pr-6 py-1 appearance-none cursor-pointer focus:outline-none focus:ring-1 focus:ring-terracotta ${getOrderStatusBadge(
                              ord.status
                            )}`}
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

                      <td className="py-4 px-5 text-right">
                        {ord.escrowStatus !== 'Released to Artisan' ? (
                          <button
                            onClick={() => handleReleaseEscrow(oid)}
                            className="px-2.5 py-1 bg-green hover:bg-green-dark text-white text-[10px] font-bold uppercase rounded-lg transition"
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
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
