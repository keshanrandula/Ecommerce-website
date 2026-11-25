import React from 'react';
import { Link } from 'react-router-dom';
import { Package, DollarSign, ShoppingCart, TrendingUp, Plus } from 'lucide-react';
import Button from '../../components/common/Button';

export default function Dashboard() {
  const stats = [
    { label: 'Total Earnings', value: '$4,820.00', icon: DollarSign, change: '+12.5%' },
    { label: 'Studio Orders', value: '38', icon: ShoppingCart, change: '+4 this week' },
    { label: 'Active Pieces Listed', value: '14', icon: Package, change: '2 low stock' },
    { label: 'Artisan Rating', value: '4.95 ★', icon: TrendingUp, change: '148 reviews' },
  ];

  const recentOrders = [
    { id: 'ORD-7821', item: 'Minimalist Stoneware Teapot', customer: 'Sarah Jenkins', amount: '$84.00', status: 'Processing' },
    { id: 'ORD-7819', item: 'Speckled Pasta Bowls (Set of 2)', customer: 'Michael Chang', amount: '$58.00', status: 'Shipped' },
    { id: 'ORD-7804', item: 'Terra Cotta Espresso Mug', customer: 'Emma Watson', amount: '$32.00', status: 'Delivered' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900 tracking-tight">Artisan Studio Dashboard</h1>
          <p className="text-xs text-gray-500 mt-1">Manage handcrafted listings, orders, and studio revenue</p>
        </div>
        <Link to="/artisan/add-product">
          <Button size="sm" className="flex items-center gap-1.5">
            <Plus className="w-4 h-4" />
            <span>List New Craft</span>
          </Button>
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s, idx) => {
          const Icon = s.icon;
          return (
            <div key={idx} className="bg-white p-6 rounded-2xl border border-gray-200/80 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-gray-500">{s.label}</span>
                <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <p className="text-2xl font-black text-gray-900">{s.value}</p>
              <p className="text-[11px] text-emerald-700 font-bold mt-1">{s.change}</p>
            </div>
          );
        })}
      </div>

      {/* Recent Studio Orders Table */}
      <div className="bg-white rounded-2xl border border-gray-200/80 shadow-sm p-6 space-y-4">
        <div className="flex items-center justify-between border-b pb-3">
          <h3 className="font-bold text-gray-900 text-sm">Recent Orders</h3>
          <Link to="/artisan/orders" className="text-xs text-emerald-700 font-bold hover:underline">
            View All Orders &rarr;
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="text-gray-400 uppercase font-semibold border-b">
                <th className="pb-3">Order ID</th>
                <th className="pb-3">Handcrafted Item</th>
                <th className="pb-3">Collector</th>
                <th className="pb-3">Amount</th>
                <th className="pb-3">Fulfillment</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {recentOrders.map((ord) => (
                <tr key={ord.id} className="text-gray-700">
                  <td className="py-3 font-bold text-gray-900">{ord.id}</td>
                  <td className="py-3">{ord.item}</td>
                  <td className="py-3">{ord.customer}</td>
                  <td className="py-3 font-semibold text-gray-900">{ord.amount}</td>
                  <td className="py-3">
                    <span className={`px-2 py-0.5 rounded-full font-bold text-[10px] ${
                      ord.status === 'Delivered'
                        ? 'bg-emerald-50 text-emerald-700'
                        : ord.status === 'Shipped'
                        ? 'bg-blue-50 text-blue-700'
                        : 'bg-amber-50 text-amber-700'
                    }`}>
                      {ord.status}
                    </span>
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
