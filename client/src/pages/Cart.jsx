import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';
import Button from '../components/common/Button';
import { Trash2, ArrowLeft, ShoppingBag, ShieldCheck } from 'lucide-react';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, clearCart, cartTotal } = useCart();
  const { format } = useCurrency();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="max-w-2xl mx-auto py-24 px-4 text-center">
        <div className="w-16 h-16 rounded-3xl bg-[#f4efe4] text-lanka-rust flex items-center justify-center mx-auto mb-4">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h2 className="text-3xl font-serif font-black text-lanka-dark mb-2">Your Craft Basket is Empty</h2>
        <p className="text-xs text-gray-500 mb-6 max-w-sm mx-auto">
          Support verified Sri Lankan ceramicists, Dumbara weavers, and brass sculptors by discovering their unique handmade pieces.
        </p>
        <Link to="/shop">
          <Button size="md" className="bg-lanka-rust hover:bg-lanka-rustHover">
            Explore Heritage Crafts
          </Button>
        </Link>
      </div>
    );
  }

  // Free delivery over LKR 25,000
  const shippingEstimate = cartTotal > 25000 ? 0 : 1500;
  const grandTotal = cartTotal + shippingEstimate;

  return (
    <div className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl sm:text-4xl font-serif font-black text-lanka-dark tracking-tight mb-8">
        Your Artisan Basket
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Cart items list */}
        <div className="lg:col-span-8 space-y-4">
          <div className="bg-white rounded-3xl p-6 border border-[#ded8cb] shadow-sm divide-y divide-stone-100">
            {cart.map((item) => (
              <div
                key={item.id}
                className="py-6 first:pt-0 last:pb-0 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 rounded-2xl object-cover bg-stone-100 border border-stone-200 shrink-0"
                  />
                  <div>
                    <span className="text-[10px] font-bold uppercase text-lanka-rust bg-[#fbf5f2] px-2 py-0.5 rounded">
                      {item.brandName || 'Artisan Direct'}
                    </span>
                    <h3 className="font-serif font-bold text-gray-900 text-sm mt-1">{item.name}</h3>
                    <p className="text-xs text-gray-500">{format(item.price)} each</p>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-6">
                  {/* Quantity controls */}
                  <div className="flex items-center border border-stone-300 rounded-xl overflow-hidden">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="px-2.5 py-1 text-gray-600 hover:bg-stone-100 font-bold text-xs"
                    >
                      -
                    </button>
                    <span className="px-3 py-1 text-xs font-bold text-gray-800">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="px-2.5 py-1 text-gray-600 hover:bg-stone-100 font-bold text-xs"
                    >
                      +
                    </button>
                  </div>

                  <span className="font-serif font-black text-sm text-gray-900 min-w-24 text-right">
                    {format(item.price * item.quantity)}
                  </span>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="p-1.5 text-gray-400 hover:text-rose-600 transition"
                    title="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-between items-center px-2">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 text-xs font-bold text-lanka-rust hover:underline"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Continue Exploring Crafts</span>
            </Link>
            <button
              onClick={clearCart}
              className="text-xs font-semibold text-gray-400 hover:text-rose-600 transition"
            >
              Clear Basket
            </button>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-4 bg-white rounded-3xl p-6 border border-[#ded8cb] shadow-sm space-y-4">
          <h2 className="text-lg font-serif font-bold text-lanka-dark border-b border-stone-100 pb-3">
            Order Summary
          </h2>

          <div className="space-y-2.5 text-xs text-gray-600">
            <div className="flex justify-between">
              <span>Items Subtotal</span>
              <span className="font-semibold text-gray-900">{format(cartTotal)}</span>
            </div>
            <div className="flex justify-between">
              <span>Eco-Secure Packaging & Courier</span>
              <span className="font-semibold text-gray-900">
                {shippingEstimate === 0 ? 'FREE (Over LKR 25,000)' : format(shippingEstimate)}
              </span>
            </div>
            <div className="flex justify-between pt-3 border-t border-stone-100 text-sm font-black text-gray-900">
              <span className="font-serif">Estimated Total</span>
              <span className="text-lanka-rust font-serif text-base">{format(grandTotal)}</span>
            </div>
          </div>

          <Button
            onClick={() => navigate('/checkout')}
            size="lg"
            className="w-full mt-4 bg-lanka-rust hover:bg-lanka-rustHover text-white"
          >
            Proceed to Secure Checkout
          </Button>

          <div className="pt-4 border-t border-stone-100 flex items-center gap-2 text-[11px] text-gray-400 justify-center">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>85%+ proceeds directly to island craft makers</span>
          </div>
        </div>
      </div>
    </div>
  );
}
