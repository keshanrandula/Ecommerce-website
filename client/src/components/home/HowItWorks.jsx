import React from 'react';
import { Search, Compass, ShoppingBag } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      step: "01",
      icon: Search,
      title: "Discover Unique Crafts",
      description: "Browse masterfully handmade ceramics, woven textiles, joinery, and metals from independent studios across the globe."
    },
    {
      step: "02",
      icon: Compass,
      title: "Meet the Maker",
      description: "Read artisan stories, inspect material provenance, and understand the cultural heritage and craftsmanship behind each piece."
    },
    {
      step: "03",
      icon: ShoppingBag,
      title: "Support Directly",
      description: "Order securely in your local currency. The maker carefully boxes and dispatches your piece directly from their studio."
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
            Simple & Transparent
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight mt-3">How CraftVibe Works</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {steps.map((s, index) => {
            const Icon = s.icon;
            return (
              <div key={index} className="relative p-8 rounded-3xl bg-stone-50 border border-stone-200/80">
                <span className="text-5xl font-black text-stone-200/70 absolute top-6 right-6">
                  {s.step}
                </span>
                <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center mb-6 shadow-md">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{s.title}</h3>
                <p className="text-xs text-gray-600 leading-relaxed">{s.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
