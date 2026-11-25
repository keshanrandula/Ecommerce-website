import React from 'react';
import { ShieldCheck, HeartHandshake, Leaf, PackageCheck } from 'lucide-react';

export default function Features() {
  const items = [
    {
      icon: HeartHandshake,
      title: "Direct Artisan Connection",
      desc: "Every purchase directly supports independent makers with 85%+ net earnings retained by artisans."
    },
    {
      icon: Leaf,
      title: "Ethically Sourced Materials",
      desc: "No synthetic shortcuts. Pure local clays, botanical indigo dyes, FSC certified woods, and recycled silver."
    },
    {
      icon: ShieldCheck,
      title: "Verified Authenticity",
      desc: "Every artisan studio is individually vetted for genuine handmade craftsmanship and ethical practices."
    },
    {
      icon: PackageCheck,
      title: "Zero-Plastic Packaging",
      desc: "Ships in biodegradable, compostable cushioning and recycled cardboard custom-packed by makers."
    }
  ];

  return (
    <section className="py-16 bg-stone-100/60 border-y border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">The Artisan Difference</h2>
          <p className="text-gray-600 text-sm mt-2">Why buying directly from makers transforms everyday objects into cherished heirlooms.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-stone-200 flex flex-col items-start">
                <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-gray-900 text-base mb-2">{item.title}</h3>
                <p className="text-xs text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
