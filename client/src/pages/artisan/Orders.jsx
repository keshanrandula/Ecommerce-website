import React, { useState } from 'react';

export default function Orders() {
  const [orders, setOrders] = useState([
    {
      id: 'ORD-7821',
      date: '2026-11-18',
      customer: 'Sarah Jenkins',
      address: '742 Evergreen Terr, Portland OR',
      items: [{ name: 'Minimalist Stoneware Teapot', qty: 1, price: 84.0 }],
      total: 84.0,
      status: 'Processing',
    },
    {
      id: 'ORD-7819',
      date: '2026-11-16',
      customer: 'Michael Chang',
      address: '124 Main St, Seattle WA',
      items: [{ name: 'Speckled Pasta Bowls (Set of 2)', qty: 1, price: 58.0 }],
      total: 58.0,
      status: 'Shipped',
    },
    {
      id: 'ORD-7804',
      date: '2026-11-12',
      customer: 'Emma Watson',
      address: '45 King St, Boston MA',
      items: [{ name: 'Terra Cotta Espresso Mug', qty: 1, price: 32.0 }],
      total: 32.0,
      status: 'Delivered',
    },
  ]);

  const updateStatus = (id, newStatus) => {
    setOrders(orders.map((o) => (o.id === id ? { ...o, status: newStatus } : o)));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-gray-900 tracking-tight">Studio Fulfillment Orders</h1>
        <p className="text-xs text-gray-500 mt-1">Review orders placed for your craft creations and update dispatch statuses</p>
      </div>

      <div className="space-y-4">
        {orders.map((ord) => (
          <div key={ord.id} className="bg-white p-6 rounded-2xl border border-gray-200/80 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b pb-3 gap-2">
              <div>
                <span className="font-bold text-gray-900 text-sm">{ord.id}</span>
                <span className="text-gray-400 text-xs ml-3">Placed on {ord.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-gray-500">Status:</span>
                <select
                  value={ord.status}
                  onChange={(e) => updateStatus(ord.id, e.target.value)}
                  className="text-xs font-bold border rounded-lg px-2.5 py-1 bg-stone-50 text-gray-800 cursor-pointer"
                >
                  <option value="Processing">Processing</option>
                  <option value="Shipped">Shipped</option>
                  <option value="Delivered">Delivered</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div>
                <p className="font-bold text-gray-700 uppercase tracking-wider text-[10px]">Collector</p>
                <p className="font-semibold text-gray-900 mt-0.5">{ord.customer}</p>
                <p className="text-gray-500">{ord.address}</p>
              </div>

              <div>
                <p className="font-bold text-gray-700 uppercase tracking-wider text-[10px]">Purchased Work</p>
                {ord.items.map((it, i) => (
                  <p key={i} className="text-gray-800 font-medium mt-0.5">
                    {it.name} (x{it.qty})
                  </p>
                ))}
              </div>

              <div>
                <p className="font-bold text-gray-700 uppercase tracking-wider text-[10px]">Net Payout</p>
                <p className="text-lg font-black text-emerald-700 mt-0.5">${ord.total.toFixed(2)}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
