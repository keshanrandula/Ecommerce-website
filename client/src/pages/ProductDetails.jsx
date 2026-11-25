import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import { artisans } from '../data/artisans';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';
import Rating from '../components/common/Rating';
import Button from '../components/common/Button';
import ReviewList from '../components/product/ReviewList';
import { ShieldCheck, Truck, Sparkles, Check, ArrowLeft } from 'lucide-react';

export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { format } = useCurrency();
  const [selectedQty, setSelectedQty] = useState(1);
  const [activeTab, setActiveTab] = useState('details');

  const product = products.find((p) => p.id === id) || products[0];
  const artisan = artisans.find((a) => a.id === product.artisanId) || artisans[0];
  const [currentImage, setCurrentImage] = useState(product.image);

  return (
    <div className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <Link to="/shop" className="inline-flex items-center gap-2 text-xs font-bold text-gray-500 hover:text-emerald-700 mb-6">
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Crafts</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white rounded-3xl p-6 md:p-10 border border-stone-200/80 shadow-sm">
        {/* Images Gallery */}
        <div className="space-y-4">
          <div className="aspect-square rounded-2xl overflow-hidden bg-stone-100 border border-stone-200">
            <img src={currentImage} alt={product.name} className="w-full h-full object-cover" />
          </div>

          {product.images && product.images.length > 1 && (
            <div className="flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentImage(img)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition ${
                    currentImage === img ? 'border-emerald-600' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info & Purchase Action */}
        <div className="flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
                {product.category}
              </span>
              <Rating value={product.rating} count={product.numReviews} />
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight mb-2">
              {product.name}
            </h1>

            {/* Artisan Link Card */}
            <Link
              to={`/artisan/${artisan.id}`}
              className="inline-flex items-center gap-3 p-2.5 rounded-2xl bg-stone-50 border border-stone-200 hover:border-emerald-500 transition mb-6"
            >
              <img src={artisan.avatar} alt={artisan.name} className="w-9 h-9 rounded-xl object-cover" />
              <div>
                <p className="text-xs font-bold text-gray-900">{artisan.brandName}</p>
                <p className="text-[11px] text-gray-500">By {artisan.name} • {artisan.location}</p>
              </div>
            </Link>

            <div className="text-3xl font-black text-gray-900 mb-6">
              {format(product.price)}
            </div>

            <p className="text-sm text-gray-600 leading-relaxed mb-6">
              {product.description}
            </p>

            {/* Materials pill list */}
            {product.materials && (
              <div className="mb-6">
                <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Craft Materials</p>
                <div className="flex flex-wrap gap-2">
                  {product.materials.map((mat, i) => (
                    <span key={i} className="text-xs font-medium bg-stone-100 text-stone-700 px-3 py-1 rounded-lg">
                      {mat}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="space-y-4 pt-6 border-t border-stone-100">
            <div className="flex items-center gap-4">
              <div className="flex items-center border border-stone-300 rounded-xl overflow-hidden">
                <button
                  onClick={() => setSelectedQty(Math.max(1, selectedQty - 1))}
                  className="px-3 py-2 text-gray-600 hover:bg-stone-100 font-bold"
                >
                  -
                </button>
                <span className="px-4 py-2 text-xs font-bold text-gray-800">{selectedQty}</span>
                <button
                  onClick={() => setSelectedQty(selectedQty + 1)}
                  className="px-3 py-2 text-gray-600 hover:bg-stone-100 font-bold"
                >
                  +
                </button>
              </div>

              <Button
                onClick={() => addToCart(product, selectedQty)}
                size="lg"
                className="flex-1"
              >
                Add to Cart ({format(product.price * selectedQty)})
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs text-gray-500 pt-3">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-emerald-600" />
                <span>Ships worldwide from {artisan.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Fair trade & artisan guaranteed</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs: Specifications & Customer Reviews */}
      <div className="mt-12 bg-white rounded-3xl p-6 md:p-10 border border-stone-200/80 shadow-sm">
        <div className="flex gap-6 border-b border-stone-200 pb-4 mb-6">
          <button
            onClick={() => setActiveTab('details')}
            className={`text-sm font-bold pb-2 transition ${
              activeTab === 'details'
                ? 'border-b-2 border-emerald-600 text-emerald-700'
                : 'text-gray-400 hover:text-gray-700'
            }`}
          >
            Artisan Story & Dimensions
          </button>
          <button
            onClick={() => setActiveTab('reviews')}
            className={`text-sm font-bold pb-2 transition ${
              activeTab === 'reviews'
                ? 'border-b-2 border-emerald-600 text-emerald-700'
                : 'text-gray-400 hover:text-gray-700'
            }`}
          >
            Collector Reviews ({product.numReviews})
          </button>
        </div>

        {activeTab === 'details' ? (
          <div className="space-y-4 max-w-2xl text-xs sm:text-sm text-gray-600 leading-relaxed">
            <p>{artisan.story}</p>
            {product.dimensions && (
              <div className="pt-2">
                <span className="font-bold text-gray-800">Dimensions: </span>
                <span>{product.dimensions}</span>
              </div>
            )}
          </div>
        ) : (
          <ReviewList productId={product.id} />
        )}
      </div>
    </div>
  );
}
