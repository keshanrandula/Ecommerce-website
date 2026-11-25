import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import { ShieldCheck, CheckCircle2, ArrowLeft } from 'lucide-react';

export default function Checkout() {
  const { cart, cartTotal, clearCart } = useCart();
  const { format } = useCurrency();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    address: '',
    city: '',
    postalCode: '',
    country: 'United States',
    paymentMethod: 'card',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');

  if (cart.length === 0 && !isSubmitted) {
    navigate('/cart');
    return null;
  }

  const shipping = cartTotal > 150 ? 0 : 15;
  const total = cartTotal + shipping;

  const handleSubmit = (e) => {
    e.preventDefault();
    const mockOrderNum = `CV-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderNumber(mockOrderNum);
    setIsSubmitted(true);
    clearCart();
  };

  if (isSubmitted) {
    return (
      <div className="max-w-xl mx-auto py-20 px-4 text-center">
        <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <span className="text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
          Order Confirmed
        </span>
        <h2 className="text-3xl font-black text-gray-900 mt-3 mb-2">Thank You for Supporting Artisans!</h2>
        <p className="text-xs text-gray-500 mb-2">
          Your order confirmation number is <strong className="text-gray-900">{orderNumber}</strong>
        </p>
        <p className="text-xs text-gray-500 max-w-sm mx-auto mb-8">
          The makers have received your order details and are preparing your pieces with studio care.
        </p>
        <Link to="/shop">
          <Button size="md">Continue Exploring Crafts</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <Link to="/cart" className="inline-flex items-center gap-2 text-xs font-bold text-gray-500 hover:text-emerald-700 mb-6">
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Return to Cart</span>
      </Link>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Shipping & Payment Fields */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200/80 shadow-sm space-y-4">
            <h2 className="text-lg font-bold text-gray-900 border-b border-stone-100 pb-3">Delivery Information</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Full Name"
                required
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                placeholder="Eleanor Wright"
              />
              <Input
                label="Email Address"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="eleanor@example.com"
              />
            </div>

            <Input
              label="Street Address"
              required
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              placeholder="742 Evergreen Terrace"
            />

            <div className="grid grid-cols-3 gap-4">
              <Input
                label="City"
                required
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                placeholder="Portland"
              />
              <Input
                label="Postal Code"
                required
                value={form.postalCode}
                onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
                placeholder="97201"
              />
              <Input
                label="Country"
                required
                value={form.country}
                onChange={(e) => setForm({ ...form, country: e.target.value })}
                placeholder="United States"
              />
            </div>
          </div>

          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200/80 shadow-sm space-y-4">
            <h2 className="text-lg font-bold text-gray-900 border-b border-stone-100 pb-3">Payment Method</h2>
            <div className="space-y-3">
              {[
                { id: 'card', title: 'Credit / Debit Card (Stripe Encrypted)' },
                { id: 'paypal', title: 'PayPal Express' },
                { id: 'cod', title: 'Cash on Studio Delivery / Pickup' }
              ].map((p) => (
                <label
                  key={p.id}
                  className={`flex items-center gap-3 p-3.5 rounded-2xl border cursor-pointer transition ${
                    form.paymentMethod === p.id
                      ? 'border-emerald-600 bg-emerald-50/50'
                      : 'border-stone-200 hover:bg-stone-50'
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={form.paymentMethod === p.id}
                    onChange={() => setForm({ ...form, paymentMethod: p.id })}
                    className="accent-emerald-600"
                  />
                  <span className="text-xs font-semibold text-gray-800">{p.title}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Order review side card */}
        <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-3xl border border-stone-200/80 shadow-sm space-y-4">
          <h2 className="text-lg font-bold text-gray-900 border-b border-stone-100 pb-3">Review Items ({cart.length})</h2>

          <div className="max-h-60 overflow-y-auto space-y-3 pr-2 divide-y divide-stone-100">
            {cart.map((item) => (
              <div key={item.id} className="pt-3 first:pt-0 flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  <img src={item.image} alt={item.name} className="w-12 h-12 rounded-xl object-cover border" />
                  <div>
                    <p className="font-bold text-gray-900 line-clamp-1">{item.name}</p>
                    <p className="text-gray-400">Qty: {item.quantity}</p>
                  </div>
                </div>
                <span className="font-semibold text-gray-900">{format(item.price * item.quantity)}</span>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-stone-100 space-y-2 text-xs text-gray-600">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="font-semibold text-gray-900">{format(cartTotal)}</span>
            </div>
            <div className="flex justify-between">
              <span>Studio Shipping</span>
              <span className="font-semibold text-gray-900">{shipping === 0 ? 'FREE' : format(shipping)}</span>
            </div>
            <div className="flex justify-between text-sm font-black text-gray-900 pt-2 border-t">
              <span>Total Payment</span>
              <span className="text-emerald-700 text-base">{format(total)}</span>
            </div>
          </div>

          <Button type="submit" size="lg" className="w-full mt-4">
            Place Order ({format(total)})
          </Button>

          <div className="flex items-center justify-center gap-2 text-[11px] text-gray-400 pt-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>256-Bit Bank Level Encryption</span>
          </div>
        </div>
      </form>
    </div>
  );
}
