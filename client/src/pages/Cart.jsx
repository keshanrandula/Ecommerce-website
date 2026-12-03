import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';
import { Trash2, ArrowLeft, ShoppingBag, ShieldCheck, Tag, ArrowRight } from 'lucide-react';

/**
 * Cart Page Component
 * Features:
 * - Detailed item list with piece image, category, title, and artisan brand
 * - Accessible quantity controls (+ / - buttons) with stock bounds
 * - Item removal and full basket clearance
 * - Promo code support (e.g., LANKA10 for 10% off)
 * - Dynamic shipping estimation and order summary calculations
 * - Responsive desktop sidebar & mobile sticky checkout bar
 */
export default function Cart() {
  const { cart, removeFromCart, updateQuantity, clearCart, cartTotal } = useCart();
  const { format, currency } = useCurrency();
  const navigate = useNavigate();

  // Promo code state
  const [promoCode, setPromoCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [promoMessage, setPromoMessage] = useState(null);

  // If cart is empty, render warm boutique empty state
  if (cart.length === 0) {
    return (
      <div className="max-w-2xl mx-auto py-24 px-4 text-center">
        <div className="w-20 h-20 rounded-3xl bg-cream-card text-terracotta flex items-center justify-center mx-auto mb-5 border border-cream-dark">
          <ShoppingBag className="w-10 h-10" aria-hidden="true" />
        </div>
        <h1 className="text-3xl font-serif font-black text-green mb-3">Your Craft Basket is Empty</h1>
        <p className="text-xs text-brandText-muted mb-8 max-w-sm mx-auto leading-relaxed">
          Support verified Sri Lankan ceramicists, Dumbara weavers, and brass sculptors by discovering their unique handmade pieces.
        </p>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 bg-terracotta hover:bg-terracotta-hover text-white text-xs font-bold uppercase tracking-wider px-7 py-3.5 rounded-full transition shadow-sm focus-visible:ring-2 focus-visible:ring-terracotta"
        >
          <span>Explore Heritage Crafts</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    );
  }

  // Free shipping over LKR 25,000 (approx. $80)
  const shippingThresholdLKR = 25000;
  const shippingRateLKR = cartTotal >= shippingThresholdLKR ? 0 : 1500;
  const discountAmountLKR = (cartTotal * discountPercent) / 100;
  const grandTotalLKR = cartTotal - discountAmountLKR + shippingRateLKR;

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const cleanCode = promoCode.trim().toUpperCase();

    if (cleanCode === 'LANKA10') {
      setDiscountPercent(10);
      setPromoMessage({ type: 'success', text: '10% Heritage Guild discount applied!' });
      toast.success('10% Heritage Guild discount applied!');
    } else if (cleanCode === 'AYUBOWAN') {
      setDiscountPercent(15);
      setPromoMessage({ type: 'success', text: '15% Welcome discount applied!' });
      toast.success('15% Welcome discount applied!');
    } else {
      setDiscountPercent(0);
      setPromoMessage({ type: 'error', text: 'Invalid promo code. Try LANKA10 or AYUBOWAN.' });
      toast.error('Invalid promo code. Try LANKA10 or AYUBOWAN.');
    }
  };

  return (
    <div className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Page Header */}
      <div className="mb-8 pb-4 border-b border-cream-dark flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-terracotta block mb-1">
            Review Selection
          </span>
          <h1 className="text-3xl sm:text-4xl font-serif font-black text-green tracking-tight">
            Your Artisan Basket
          </h1>
        </div>
        <p className="text-xs text-brandText-muted">
          {cart.reduce((total, it) => total + it.quantity, 0)} handcrafted item(s) selected
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Column: Cart Items List */}
        <div className="lg:col-span-8 space-y-4">
          <div className="bg-white rounded-3xl p-6 border border-cream-dark shadow-sm divide-y divide-cream">
            {cart.map((item) => (
              <article
                key={item.id}
                className="py-6 first:pt-0 last:pb-0 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                {/* Item Details */}
                <div className="flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 rounded-2xl object-cover bg-cream border border-cream-dark shrink-0"
                  />
                  <div>
                    <span className="text-[10px] font-bold uppercase text-terracotta bg-cream px-2 py-0.5 rounded border border-cream-dark">
                      {item.category || item.brandName}
                    </span>
                    <Link to={`/product/${item.id}`} className="block">
                      <h2 className="font-serif font-bold text-brandText text-sm sm:text-base mt-1 hover:text-green transition line-clamp-1">
                        {item.name}
                      </h2>
                    </Link>
                    <p className="text-xs text-brandText-muted mt-0.5">
                      {format(item.price)} each
                    </p>
                  </div>
                </div>

                {/* Quantity Controls & Line Total */}
                <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-6 pt-2 sm:pt-0">
                  {/* Quantity Counter */}
                  <div className="flex items-center border border-cream-dark rounded-xl overflow-hidden bg-cream" aria-label={`Quantity for ${item.name}`}>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="px-2.5 py-1 text-brandText hover:bg-cream-dark font-bold text-xs transition focus-visible:ring-1 focus-visible:ring-terracotta"
                      aria-label="Decrease quantity"
                    >
                      -
                    </button>
                    <span className="px-3 py-1 text-xs font-bold text-brandText min-w-6 text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="px-2.5 py-1 text-brandText hover:bg-cream-dark font-bold text-xs transition focus-visible:ring-1 focus-visible:ring-terracotta"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>

                  {/* Line Total */}
                  <span className="font-serif font-black text-sm text-brandText min-w-24 text-right">
                    {format(item.price * item.quantity)}
                  </span>

                  {/* Delete Item Button */}
                  <button
                    onClick={() => {
                      removeFromCart(item.id);
                      toast.info(`Removed "${item.name}" from basket`);
                    }}
                    className="p-2 text-brandText-muted hover:text-rose-600 rounded-lg hover:bg-rose-50 transition focus-visible:ring-2 focus-visible:ring-rose-500"
                    aria-label={`Remove ${item.name} from basket`}
                    title="Remove item"
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Action Row below items */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3 px-2">
            <Link
              to="/shop"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-terracotta hover:underline"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Continue Exploring Crafts</span>
            </Link>

            <button
              onClick={() => {
                clearCart();
                toast.info('Your basket has been cleared.');
              }}
              className="text-xs font-semibold text-brandText-light hover:text-rose-600 transition"
            >
              Clear Entire Basket
            </button>
          </div>
        </div>

        {/* Right Column: Order Summary */}
        <aside className="lg:col-span-4 bg-white rounded-3xl p-6 sm:p-7 border border-cream-dark shadow-sm space-y-5" aria-labelledby="order-summary-heading">
          <h2 id="order-summary-heading" className="text-lg font-serif font-bold text-green border-b border-cream pb-3">
            Order Summary
          </h2>

          {/* Pricing Row Breakdown */}
          <div className="space-y-3 text-xs text-brandText">
            <div className="flex justify-between">
              <span className="text-brandText-muted">Craft Items Subtotal</span>
              <span className="font-semibold text-brandText">{format(cartTotal)}</span>
            </div>

            {discountPercent > 0 && (
              <div className="flex justify-between text-green font-semibold">
                <span>Guild Discount ({discountPercent}%)</span>
                <span>-{format(discountAmountLKR)}</span>
              </div>
            )}

            <div className="flex justify-between">
              <span className="text-brandText-muted">Eco-Secure Courier Dispatch</span>
              <span className="font-semibold text-brandText">
                {shippingRateLKR === 0 ? (
                  <span className="text-green font-bold">FREE (Over LKR 25,000)</span>
                ) : (
                  format(shippingRateLKR)
                )}
              </span>
            </div>

            {/* Total */}
            <div className="flex justify-between pt-3 border-t border-cream text-base font-serif font-black text-brandText">
              <span>Estimated Total</span>
              <span className="text-terracotta text-lg">{format(grandTotalLKR)}</span>
            </div>
          </div>

          {/* Promo Code Input Form */}
          <form onSubmit={handleApplyPromo} className="pt-2 border-t border-cream space-y-2">
            <label htmlFor="promo-input" className="block text-[11px] font-bold uppercase tracking-wider text-brandText-muted">
              Have a Guild Voucher?
            </label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Tag className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-brandText-light" aria-hidden="true" />
                <input
                  id="promo-input"
                  type="text"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  placeholder="e.g. LANKA10"
                  className="w-full pl-8 pr-3 py-2 bg-cream border border-cream-dark rounded-xl text-xs text-brandText placeholder:text-brandText-light uppercase font-semibold focus:outline-none focus:ring-1 focus:ring-terracotta"
                />
              </div>
              <button
                type="submit"
                className="px-4 py-2 bg-green hover:bg-green-dark text-white text-xs font-bold rounded-xl transition"
              >
                Apply
              </button>
            </div>

            {promoMessage && (
              <p
                className={`text-[11px] font-semibold mt-1 ${
                  promoMessage.type === 'success' ? 'text-green' : 'text-rose-600'
                }`}
              >
                {promoMessage.text}
              </p>
            )}
          </form>

          {/* Checkout CTA Button */}
          <button
            onClick={() => navigate('/checkout')}
            className="w-full py-3.5 px-6 rounded-2xl bg-terracotta hover:bg-terracotta-hover text-white text-xs font-bold uppercase tracking-wider transition shadow-sm active:scale-95 flex items-center justify-center gap-2 focus-visible:ring-2 focus-visible:ring-terracotta"
          >
            <span>Proceed to Secure Checkout</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>

          {/* Trust note */}
          <div className="pt-3 border-t border-cream flex items-center justify-center gap-2 text-[11px] text-brandText-muted text-center">
            <ShieldCheck className="w-4 h-4 text-green shrink-0" aria-hidden="true" />
            <span>85%+ proceeds directly remittance to village artisans</span>
          </div>
        </aside>
      </div>
    </div>
  );
}
