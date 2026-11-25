import React from 'react';
import { artisans } from '../../data/artisans';
import { Check, ShieldAlert } from 'lucide-react';

export default function ManageArtisans() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-gray-900 tracking-tight">Artisan Studio Vetting & Guild</h1>
        <p className="text-xs text-gray-500 mt-1">Review credentials, fair trade badges, and platform statuses</p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200/80 shadow-sm overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead className="bg-stone-50 text-gray-500 uppercase font-semibold border-b">
            <tr>
              <th className="py-3.5 px-4">Artisan & Brand</th>
              <th className="py-3.5 px-4">Craft Discipline</th>
              <th className="py-3.5 px-4">Location</th>
              <th className="py-3.5 px-4">Reviews</th>
              <th className="py-3.5 px-4">Status</th>
              <th className="py-3.5 px-4 text-right">Moderation</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {artisans.map((a) => (
              <tr key={a.id} className="hover:bg-stone-50/50">
                <td className="py-3 px-4 flex items-center gap-3">
                  <img src={a.avatar} alt={a.name} className="w-9 h-9 rounded-xl object-cover" />
                  <div>
                    <p className="font-bold text-gray-900">{a.brandName}</p>
                    <p className="text-[10px] text-gray-400">{a.name}</p>
                  </div>
                </td>
                <td className="py-3 px-4 font-medium text-gray-700">{a.craft}</td>
                <td className="py-3 px-4 text-gray-500">{a.location}</td>
                <td className="py-3 px-4 font-bold text-gray-900">★ {a.rating} ({a.reviewsCount})</td>
                <td className="py-3 px-4">
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-800">
                    Verified Master
                  </span>
                </td>
                <td className="py-3 px-4 text-right space-x-2">
                  <button className="px-2.5 py-1 text-[11px] font-bold rounded-lg bg-stone-100 text-stone-700 hover:bg-stone-200">
                    Audit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
