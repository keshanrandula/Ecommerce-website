import React from 'react';
import { Link } from 'react-router-dom';
import { products } from '../../data/products';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import Button from '../../components/common/Button';

export default function MyProducts() {
  const myArtisanProducts = products;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900 tracking-tight">Studio Inventory</h1>
          <p className="text-xs text-gray-500 mt-1">Manage active listings, stock availability, and prices</p>
        </div>
        <Link to="/artisan/add-product">
          <Button size="sm" className="flex items-center gap-1.5">
            <Plus className="w-4 h-4" />
            <span>Add New Craft</span>
          </Button>
        </Link>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200/80 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-stone-50 text-gray-500 uppercase font-semibold border-b">
              <tr>
                <th className="py-3.5 px-4">Work</th>
                <th className="py-3.5 px-4">Discipline</th>
                <th className="py-3.5 px-4">Price</th>
                <th className="py-3.5 px-4">Stock</th>
                <th className="py-3.5 px-4">Rating</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {myArtisanProducts.map((p) => (
                <tr key={p.id} className="hover:bg-stone-50/50 transition">
                  <td className="py-3 px-4 flex items-center gap-3">
                    <img src={p.image} alt={p.name} className="w-10 h-10 rounded-xl object-cover border" />
                    <div>
                      <p className="font-bold text-gray-900 line-clamp-1">{p.name}</p>
                      <p className="text-[10px] text-gray-400">ID: {p.id}</p>
                    </div>
                  </td>
                  <td className="py-3 px-4 font-semibold text-gray-600">{p.category}</td>
                  <td className="py-3 px-4 font-black text-gray-900">${p.price.toFixed(2)}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-0.5 rounded font-bold text-[10px] ${
                      p.countInStock > 3 ? 'bg-emerald-50 text-emerald-800' : 'bg-rose-50 text-rose-800'
                    }`}>
                      {p.countInStock} available
                    </span>
                  </td>
                  <td className="py-3 px-4 font-semibold text-gray-700">★ {p.rating}</td>
                  <td className="py-3 px-4 text-right space-x-2">
                    <button className="p-1.5 text-gray-500 hover:text-emerald-700 rounded-lg hover:bg-emerald-50">
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button className="p-1.5 text-gray-500 hover:text-rose-600 rounded-lg hover:bg-rose-50">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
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
