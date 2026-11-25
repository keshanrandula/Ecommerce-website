import React from 'react';
import { products } from '../../data/products';

export default function ManageProducts() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-gray-900 tracking-tight">Marketplace Catalog Moderation</h1>
        <p className="text-xs text-gray-500 mt-1">Review listed works for handmade integrity and compliance</p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200/80 shadow-sm overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead className="bg-stone-50 text-gray-500 uppercase font-semibold border-b">
            <tr>
              <th className="py-3.5 px-4">Item</th>
              <th className="py-3.5 px-4">Artisan</th>
              <th className="py-3.5 px-4">Discipline</th>
              <th className="py-3.5 px-4">Price</th>
              <th className="py-3.5 px-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {products.map((p) => (
              <tr key={p.id} className="hover:bg-stone-50/50">
                <td className="py-3 px-4 flex items-center gap-3">
                  <img src={p.image} alt={p.name} className="w-9 h-9 rounded-xl object-cover" />
                  <span className="font-bold text-gray-900 line-clamp-1">{p.name}</span>
                </td>
                <td className="py-3 px-4 text-gray-600 font-medium">{p.artisanName}</td>
                <td className="py-3 px-4 font-semibold text-emerald-800">{p.category}</td>
                <td className="py-3 px-4 font-black text-gray-900">${p.price.toFixed(2)}</td>
                <td className="py-3 px-4 text-right">
                  <button className="px-2.5 py-1 text-[11px] font-bold rounded-lg bg-rose-50 text-rose-700 hover:bg-rose-100">
                    Flag Listing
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
