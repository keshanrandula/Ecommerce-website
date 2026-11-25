import React from 'react';
import { DollarSign, Users, PackageCheck, AlertCircle } from 'lucide-react';

export default function AdminDashboard() {
  const metrics = [
    { title: 'Platform Volume (GMV)', value: '$124,500', change: '+18% this month', icon: DollarSign },
    { title: 'Registered Artisans', value: '412', change: '8 pending vetting', icon: Users },
    { title: 'Active Craft Listings', value: '1,890', change: '99.4% in compliance', icon: PackageCheck },
    { title: 'Dispute / Return Rate', value: '0.4%', change: 'Well below target', icon: AlertCircle },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-black text-gray-900 tracking-tight">CraftVibe Governance & Operations</h1>
        <p className="text-xs text-gray-500 mt-1">Platform metrics, artisan compliance, and catalogue moderation</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((m, i) => {
          const Icon = m.icon;
          return (
            <div key={i} className="bg-white p-6 rounded-2xl border border-gray-200/80 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-gray-500">{m.title}</span>
                <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <p className="text-2xl font-black text-gray-900">{m.value}</p>
              <p className="text-[11px] text-emerald-700 font-bold mt-1">{m.change}</p>
            </div>
          );
        })}
      </div>

      <div className="bg-white p-6 rounded-2xl border border-gray-200/80 shadow-sm">
        <h3 className="font-bold text-gray-900 text-sm mb-3">Pending Artisan Applications</h3>
        <p className="text-xs text-gray-500">
          8 independent makers have submitted workshop photos and material documentation for marketplace vetting.
        </p>
      </div>
    </div>
  );
}
