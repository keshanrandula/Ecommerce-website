import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';
import { useAuth } from '../context/AuthContext';
import orderService from '../services/orderService';
import {
  validateEmail,
  validateRequired,
  validatePhone,
  validatePostalCode,
  validateCardNumber,
  validateCardExpiry,
  validateCardCVC,
} from '../utils/validators';
import {
  ShieldCheck,
  CheckCircle2,
  ArrowLeft,
  CreditCard,
  Building,
  Truck,
  PackageCheck,
  Lock,
  ArrowRight,
} from 'lucide-react';

/**
 * Checkout Page Component
 * Multi-step checkout experience:
 * Step 1: Shipping Address & Contact Details
 * Step 2: Payment Method Selection & Credentials
 * Step 3: Order Review & Placement
 * Includes field validation and an authentic Sri Lankan success confirmation screen.
 */
export default function Checkout() {
  const { cart, cartTotal, clearCart } = useCart();
  const { format } = useCurrency();
  const { user } = useAuth();
  const navigate = useNavigate();

  // Multi-step Wizard Step (1 | 2 | 3)
  const [currentStep, setCurrentStep] = useState(1);

  // Form Fields State
  const [shippingData, setShippingData] = useState({
    fullName: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    streetAddress: '',
    city: '',
    postalCode: '',
    country: 'Sri Lanka',
    specialNotes: '',
  });

  const [paymentData, setPaymentData] = useState({
    method: 'card', // 'card' | 'bank' | 'cod'
    cardNumber: '',
    cardName: '',
    cardExpiry: '',
    cardCVC: '',
    bankReference: '',
  });

  // Validation Errors
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Success State
  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const [placedOrderDetails, setPlacedOrderDetails] = useState(null);

  // Calculate pricing
  const shippingFeeLKR = cartTotal >= 25000 ? 0 : 1500;
  const grandTotalLKR = cartTotal + shippingFeeLKR;

  // Validation for Step 1: Shipping
  const validateStep1 = () => {
    const errs = {};
    if (!validateRequired(shippingData.fullName)) errs.fullName = 'Full name is required.';
    if (!validateEmail(shippingData.email)) errs.email = 'Please provide a valid email address.';
    if (!validatePhone(shippingData.phone)) errs.phone = 'Valid phone number is required (min 9 digits).';
    if (!validateRequired(shippingData.streetAddress)) errs.streetAddress = 'Street address is required.';
    if (!validateRequired(shippingData.city)) errs.city = 'City / Town is required.';
    if (!validatePostalCode(shippingData.postalCode)) errs.postalCode = 'Postal code is required.';

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  // Validation for Step 2: Payment
  const validateStep2 = () => {
    const errs = {};
    if (paymentData.method === 'card') {
      if (!validateCardNumber(paymentData.cardNumber)) errs.cardNumber = 'Valid card number is required.';
      if (!validateRequired(paymentData.cardName)) errs.cardName = 'Name on card is required.';
      if (!validateCardExpiry(paymentData.cardExpiry)) errs.cardExpiry = 'Expiry must be MM/YY.';
      if (!validateCardCVC(paymentData.cardCVC)) errs.cardCVC = 'Valid 3 or 4-digit CVC required.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  // Handle advancing through the steps
  const handleNextStep = () => {
    if (currentStep === 1) {
      if (validateStep1()) setCurrentStep(2);
      else toast.error('Please complete all required shipping fields.');
    } else if (currentStep === 2) {
      if (validateStep2()) setCurrentStep(3);
      else toast.error('Please enter valid payment details.');
    }
  };

  // Final Order Placement -> saves real order to MongoDB via POST /api/orders
  const handlePlaceOrder = async () => {
    setIsSubmitting(true);

    try {
      const createdOrder = await orderService.createOrder({
        orderItems: cart.map((it) => ({
          product: it._id || it.id,
          name: it.name,
          qty: it.quantity,
          price: it.price,
          image: it.image,
        })),
        shippingAddress: {
          fullName: shippingData.fullName.trim(),
          email: shippingData.email.trim(),
          phone: shippingData.phone.trim(),
          address: shippingData.streetAddress.trim(),
          city: shippingData.city.trim(),
          postalCode: shippingData.postalCode.trim(),
          country: shippingData.country || 'Sri Lanka',
          specialNotes: shippingData.specialNotes.trim(),
        },
        paymentMethod: paymentData.method,
      });

      const orderNo =
        createdOrder?.orderNumber ||
        createdOrder?._id ||
        `LK-${Math.floor(100000 + Math.random() * 900000)}`;

      setPlacedOrderDetails({
        orderNumber: orderNo,
        items: [...cart],
        shipping: { ...shippingData },
        paymentMethod: paymentData.method,
        totalLKR: createdOrder?.totalPrice ?? grandTotalLKR,
        date: new Date().toLocaleDateString('en-LK', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        }),
      });

      clearCart();
      setOrderConfirmed(true);
      toast.success(`Ayubowan! Order ${orderNo} confirmed.`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      toast.error(err.message || 'Could not place order. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Redirect to cart if empty and not confirmed
  if (cart.length === 0 && !orderConfirmed) {
    navigate('/cart');
    return null;
  }

  // --- SUCCESS CONFIRMATION VIEW ---
  if (orderConfirmed && placedOrderDetails) {
    return (
      <div className="py-16 max-w-3xl mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-cream-dark shadow-sm text-center space-y-6 animate-fade-in">
          {/* Celebratory Icon */}
          <div className="w-20 h-20 rounded-full bg-green/10 text-green flex items-center justify-center mx-auto border-4 border-cream shadow-inner">
            <CheckCircle2 className="w-10 h-10" aria-hidden="true" />
          </div>

          <div>
            <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-gold bg-green px-3.5 py-1 rounded-full">
              Ayubowan • Bohoma Sthuthi!
            </span>
            <h1 className="text-3xl sm:text-4xl font-serif font-black text-green tracking-tight mt-3">
              Your Order is Confirmed
            </h1>
            <p className="text-xs sm:text-sm text-brandText-muted mt-2 max-w-md mx-auto leading-relaxed">
              Order <strong className="text-brandText">{placedOrderDetails.orderNumber}</strong> has been transmitted directly to our village craft cooperatives.
            </p>
          </div>

          {/* Receipt Breakdown Box */}
          <div className="bg-cream/60 rounded-2xl p-6 border border-cream-dark text-left space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-4 border-b border-cream-dark">
              <div>
                <p className="font-bold uppercase tracking-wider text-[10px] text-brandText-light">
                  Delivery Destination
                </p>
                <p className="font-semibold text-brandText mt-0.5">{placedOrderDetails.shipping.fullName}</p>
                <p className="text-brandText-muted">{placedOrderDetails.shipping.streetAddress}</p>
                <p className="text-brandText-muted">
                  {placedOrderDetails.shipping.city}, {placedOrderDetails.shipping.postalCode}
                </p>
                <p className="text-brandText-muted">{placedOrderDetails.shipping.country}</p>
              </div>

              <div>
                <p className="font-bold uppercase tracking-wider text-[10px] text-brandText-light">
                  Payment Status
                </p>
                <p className="font-semibold text-brandText mt-0.5 capitalize">
                  {placedOrderDetails.paymentMethod === 'card'
                    ? 'Credit / Debit Card (Approved)'
                    : placedOrderDetails.paymentMethod === 'bank'
                    ? 'Bank Transfer (Awaiting Slip)'
                    : 'Cash on Studio Delivery'}
                </p>
                <p className="text-brandText-muted mt-2">
                  Dispatch Date: <span className="font-semibold text-brandText">Within 2–4 Business Days</span>
                </p>
              </div>
            </div>

            {/* Ordered Items Snapshot */}
            <div>
              <p className="font-bold uppercase tracking-wider text-[10px] text-brandText-light mb-2">
                Handcrafted Pieces
              </p>
              <div className="space-y-2.5">
                {placedOrderDetails.items.map((it) => (
                  <div key={it.id} className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-brandText">
                        {it.name} <span className="text-brandText-muted">× {it.quantity}</span>
                      </span>
                      <Link
                        to={`/certificate/${it.id}?order=${encodeURIComponent(placedOrderDetails.orderNumber)}`}
                        className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-green/10 text-green hover:bg-green hover:text-white transition"
                      >
                        QR Certificate
                      </Link>
                    </div>
                    <span className="font-semibold text-brandText font-serif">
                      {format(it.price * it.quantity)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Total */}
            <div className="pt-3 border-t border-cream-dark flex justify-between font-serif font-black text-sm text-brandText">
              <span>Total Remitted</span>
              <span className="text-terracotta text-base">{format(placedOrderDetails.totalLKR)}</span>
            </div>
          </div>

          <p className="text-xs text-brandText-muted max-w-sm mx-auto">
            A confirmation receipt and tracking code have been dispatched to <strong className="text-brandText">{placedOrderDetails.shipping.email}</strong>.
          </p>

          <Link
            to="/shop"
            className="inline-flex items-center gap-2 bg-terracotta hover:bg-terracotta-hover text-white text-xs font-bold uppercase tracking-wider px-8 py-4 rounded-full transition shadow-sm"
          >
            <span>Explore More Island Crafts</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    );
  }

  // --- MULTI-STEP CHECKOUT WIZARD ---
  return (
    <div className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Return to basket button */}
      <Link
        to="/cart"
        className="inline-flex items-center gap-2 text-xs font-bold text-brandText-muted hover:text-green mb-6 transition"
      >
        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Return to Artisan Basket</span>
      </Link>

      <div className="mb-10">
        <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-terracotta block mb-1">
          Secure Order Dispatch
        </span>
        <h1 className="text-3xl sm:text-4xl font-serif font-black text-green tracking-tight">
          Checkout & Dispatch
        </h1>

        {/* Progress Stepper */}
        <div className="flex items-center gap-3 sm:gap-6 mt-6 max-w-xl" aria-label="Checkout Progress">
          {[
            { step: 1, label: 'Shipping' },
            { step: 2, label: 'Payment' },
            { step: 3, label: 'Review & Confirm' },
          ].map((s) => (
            <div key={s.step} className="flex items-center gap-2">
              <span
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition ${
                  currentStep >= s.step
                    ? 'bg-green text-gold'
                    : 'bg-cream-dark text-brandText-light'
                }`}
              >
                {s.step}
              </span>
              <span
                className={`text-xs font-semibold ${
                  currentStep >= s.step ? 'text-brandText' : 'text-brandText-light'
                }`}
              >
                {s.label}
              </span>
              {s.step < 3 && <span className="text-cream-dark hidden sm:inline">&rarr;</span>}
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Columns: Step Wizard Form */}
        <div className="lg:col-span-8 space-y-6">
          {/* STEP 1: SHIPPING DETAILS */}
          {currentStep === 1 && (
            <section className="bg-white p-6 sm:p-8 rounded-3xl border border-cream-dark shadow-sm space-y-5 animate-fade-in" aria-labelledby="shipping-heading">
              <h2 id="shipping-heading" className="text-lg font-serif font-bold text-green border-b border-cream pb-3">
                1. Delivery & Contact Details
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="checkout-name" className="block text-[11px] font-bold uppercase tracking-wider text-brandText-muted mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    required
                    value={shippingData.fullName}
                    onChange={(e) => setShippingData({ ...shippingData, fullName: e.target.value })}
                    placeholder="e.g. Kasun Jayasuriya"
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-xs text-brandText placeholder:text-brandText-light focus:outline-none focus:ring-1 ${
                      errors.fullName ? 'border-rose-400 focus:ring-rose-400' : 'border-cream-dark focus:ring-terracotta'
                    }`}
                  />
                  {errors.fullName && <p className="text-[11px] text-rose-600 mt-1">{errors.fullName}</p>}
                </div>

                <div>
                  <label htmlFor="checkout-email" className="block text-[11px] font-bold uppercase tracking-wider text-brandText-muted mb-1.5">
                    Email Address *
                  </label>
                  <input
                    id="checkout-email"
                    type="email"
                    required
                    value={shippingData.email}
                    onChange={(e) => setShippingData({ ...shippingData, email: e.target.value })}
                    placeholder="kasun@example.com"
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-xs text-brandText placeholder:text-brandText-light focus:outline-none focus:ring-1 ${
                      errors.email ? 'border-rose-400 focus:ring-rose-400' : 'border-cream-dark focus:ring-terracotta'
                    }`}
                  />
                  {errors.email && <p className="text-[11px] text-rose-600 mt-1">{errors.email}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="checkout-phone" className="block text-[11px] font-bold uppercase tracking-wider text-brandText-muted mb-1.5">
                    Phone Number (for Courier updates) *
                  </label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    required
                    value={shippingData.phone}
                    onChange={(e) => setShippingData({ ...shippingData, phone: e.target.value })}
                    placeholder="+94 77 123 4567"
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-xs text-brandText placeholder:text-brandText-light focus:outline-none focus:ring-1 ${
                      errors.phone ? 'border-rose-400 focus:ring-rose-400' : 'border-cream-dark focus:ring-terracotta'
                    }`}
                  />
                  {errors.phone && <p className="text-[11px] text-rose-600 mt-1">{errors.phone}</p>}
                </div>

                <div>
                  <label htmlFor="checkout-country" className="block text-[11px] font-bold uppercase tracking-wider text-brandText-muted mb-1.5">
                    Destination Country
                  </label>
                  <select
                    id="checkout-country"
                    value={shippingData.country}
                    onChange={(e) => setShippingData({ ...shippingData, country: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-cream-dark bg-white text-xs text-brandText focus:outline-none focus:ring-1 focus:ring-terracotta cursor-pointer"
                  >
                    <option value="Sri Lanka">Sri Lanka</option>
                    <option value="United Kingdom">United Kingdom</option>
                    <option value="Australia">Australia</option>
                    <option value="United States">United States</option>
                    <option value="Germany">Germany</option>
                    <option value="Canada">Canada</option>
                    <option value="Singapore">Singapore</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="checkout-address" className="block text-[11px] font-bold uppercase tracking-wider text-brandText-muted mb-1.5">
                  Street Address *
                </label>
                <input
                  id="checkout-address"
                  type="text"
                  required
                  value={shippingData.streetAddress}
                  onChange={(e) => setShippingData({ ...shippingData, streetAddress: e.target.value })}
                  placeholder="No. 45, Temple Road"
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-xs text-brandText placeholder:text-brandText-light focus:outline-none focus:ring-1 ${
                    errors.streetAddress ? 'border-rose-400 focus:ring-rose-400' : 'border-cream-dark focus:ring-terracotta'
                  }`}
                />
                {errors.streetAddress && <p className="text-[11px] text-rose-600 mt-1">{errors.streetAddress}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="checkout-city" className="block text-[11px] font-bold uppercase tracking-wider text-brandText-muted mb-1.5">
                    City / Town *
                  </label>
                  <input
                    id="checkout-city"
                    type="text"
                    required
                    value={shippingData.city}
                    onChange={(e) => setShippingData({ ...shippingData, city: e.target.value })}
                    placeholder="Colombo"
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-xs text-brandText placeholder:text-brandText-light focus:outline-none focus:ring-1 ${
                      errors.city ? 'border-rose-400 focus:ring-rose-400' : 'border-cream-dark focus:ring-terracotta'
                    }`}
                  />
                  {errors.city && <p className="text-[11px] text-rose-600 mt-1">{errors.city}</p>}
                </div>

                <div>
                  <label htmlFor="checkout-postal" className="block text-[11px] font-bold uppercase tracking-wider text-brandText-muted mb-1.5">
                    Postal Code *
                  </label>
                  <input
                    id="checkout-postal"
                    type="text"
                    required
                    value={shippingData.postalCode}
                    onChange={(e) => setShippingData({ ...shippingData, postalCode: e.target.value })}
                    placeholder="00700"
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-xs text-brandText placeholder:text-brandText-light focus:outline-none focus:ring-1 ${
                      errors.postalCode ? 'border-rose-400 focus:ring-rose-400' : 'border-cream-dark focus:ring-terracotta'
                    }`}
                  />
                  {errors.postalCode && <p className="text-[11px] text-rose-600 mt-1">{errors.postalCode}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="checkout-notes" className="block text-[11px] font-bold uppercase tracking-wider text-brandText-muted mb-1.5">
                  Delivery Notes for Village Dispatch (Optional)
                </label>
                <textarea
                  id="checkout-notes"
                  rows="2"
                  value={shippingData.specialNotes}
                  onChange={(e) => setShippingData({ ...shippingData, specialNotes: e.target.value })}
                  placeholder="Special instructions for fragile handling or gift notes..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-cream-dark text-xs text-brandText placeholder:text-brandText-light focus:outline-none focus:ring-1 focus:ring-terracotta"
                />
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="inline-flex items-center gap-2 bg-green hover:bg-green-dark text-white text-xs font-bold uppercase tracking-wider px-7 py-3.5 rounded-xl shadow transition"
                >
                  <span>Continue to Payment</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </section>
          )}

          {/* STEP 2: PAYMENT METHOD SELECTION */}
          {currentStep === 2 && (
            <section className="bg-white p-6 sm:p-8 rounded-3xl border border-cream-dark shadow-sm space-y-6 animate-fade-in" aria-labelledby="payment-heading">
              <div className="flex items-center justify-between border-b border-cream pb-3">
                <h2 id="payment-heading" className="text-lg font-serif font-bold text-green">
                  2. Payment Method
                </h2>
                <button
                  type="button"
                  onClick={() => setCurrentStep(1)}
                  className="text-xs font-bold text-terracotta hover:underline"
                >
                  Edit Shipping
                </button>
              </div>

              {/* Payment Method Radio Options */}
              <div className="space-y-3" role="radiogroup" aria-label="Select Payment Method">
                {/* Method 1: Card */}
                <label
                  className={`flex items-start gap-3 p-4 rounded-2xl border cursor-pointer transition ${
                    paymentData.method === 'card'
                      ? 'border-green bg-cream/70 ring-1 ring-green/20'
                      : 'border-cream-dark hover:bg-cream/40'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentData.method === 'card'}
                    onChange={() => setPaymentData({ ...paymentData, method: 'card' })}
                    className="mt-1 accent-green"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <CreditCard className="w-4 h-4 text-green" />
                      <span className="font-serif font-bold text-sm text-brandText">
                        Credit / Debit Card (Visa, MasterCard, Amex)
                      </span>
                    </div>
                    <p className="text-[11px] text-brandText-muted mt-1">
                      Bank-grade 256-bit SSL encrypted transaction via Stripe / PayHere gateway.
                    </p>
                  </div>
                </label>

                {/* Method 2: Direct Bank Transfer */}
                <label
                  className={`flex items-start gap-3 p-4 rounded-2xl border cursor-pointer transition ${
                    paymentData.method === 'bank'
                      ? 'border-green bg-cream/70 ring-1 ring-green/20'
                      : 'border-cream-dark hover:bg-cream/40'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentData.method === 'bank'}
                    onChange={() => setPaymentData({ ...paymentData, method: 'bank' })}
                    className="mt-1 accent-green"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <Building className="w-4 h-4 text-green" />
                      <span className="font-serif font-bold text-sm text-brandText">
                        Direct Island Bank Deposit (Sampath / Commercial Bank)
                      </span>
                    </div>
                    <p className="text-[11px] text-brandText-muted mt-1">
                      Deposit directly to LankaCraft Craft Trust Account and submit reference receipt.
                    </p>
                  </div>
                </label>

                {/* Method 3: Cash on Delivery */}
                <label
                  className={`flex items-start gap-3 p-4 rounded-2xl border cursor-pointer transition ${
                    paymentData.method === 'cod'
                      ? 'border-green bg-cream/70 ring-1 ring-green/20'
                      : 'border-cream-dark hover:bg-cream/40'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentData.method === 'cod'}
                    onChange={() => setPaymentData({ ...paymentData, method: 'cod' })}
                    className="mt-1 accent-green"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <Truck className="w-4 h-4 text-green" />
                      <span className="font-serif font-bold text-sm text-brandText">
                        Cash on Studio Delivery (Sri Lanka Only)
                      </span>
                    </div>
                    <p className="text-[11px] text-brandText-muted mt-1">
                      Pay upon physical inspection when the courier delivers your piece.
                    </p>
                  </div>
                </label>
              </div>

              {/* Sub-form for Card Payment */}
              {paymentData.method === 'card' && (
                <div className="p-5 bg-cream/50 rounded-2xl border border-cream-dark space-y-4">
                  <div className="flex items-center gap-1.5 text-xs text-green font-bold">
                    <Lock className="w-3.5 h-3.5" />
                    <span>Encrypted Card Entry</span>
                  </div>

                  <div>
                    <label htmlFor="card-number" className="block text-[11px] font-bold uppercase tracking-wider text-brandText-muted mb-1.5">
                      Card Number *
                    </label>
                    <input
                      id="card-number"
                      type="text"
                      maxLength="19"
                      value={paymentData.cardNumber}
                      onChange={(e) => setPaymentData({ ...paymentData, cardNumber: e.target.value })}
                      placeholder="4532 •••• •••• 8821"
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-xs text-brandText font-mono focus:outline-none focus:ring-1 ${
                        errors.cardNumber ? 'border-rose-400 focus:ring-rose-400' : 'border-cream-dark focus:ring-terracotta'
                      }`}
                    />
                    {errors.cardNumber && <p className="text-[11px] text-rose-600 mt-1">{errors.cardNumber}</p>}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="sm:col-span-2">
                      <label htmlFor="card-name" className="block text-[11px] font-bold uppercase tracking-wider text-brandText-muted mb-1.5">
                        Cardholder Name *
                      </label>
                      <input
                        id="card-name"
                        type="text"
                        value={paymentData.cardName}
                        onChange={(e) => setPaymentData({ ...paymentData, cardName: e.target.value })}
                        placeholder="K. JAYASURIYA"
                        className={`w-full px-3.5 py-2.5 rounded-xl border text-xs text-brandText uppercase focus:outline-none focus:ring-1 ${
                          errors.cardName ? 'border-rose-400 focus:ring-rose-400' : 'border-cream-dark focus:ring-terracotta'
                        }`}
                      />
                      {errors.cardName && <p className="text-[11px] text-rose-600 mt-1">{errors.cardName}</p>}
                    </div>

                    <div>
                      <label htmlFor="card-expiry" className="block text-[11px] font-bold uppercase tracking-wider text-brandText-muted mb-1.5">
                        Expiry (MM/YY) *
                      </label>
                      <input
                        id="card-expiry"
                        type="text"
                        maxLength="5"
                        value={paymentData.cardExpiry}
                        onChange={(e) => setPaymentData({ ...paymentData, cardExpiry: e.target.value })}
                        placeholder="08/28"
                        className={`w-full px-3.5 py-2.5 rounded-xl border text-xs text-brandText font-mono focus:outline-none focus:ring-1 ${
                          errors.cardExpiry ? 'border-rose-400 focus:ring-rose-400' : 'border-cream-dark focus:ring-terracotta'
                        }`}
                      />
                      {errors.cardExpiry && <p className="text-[11px] text-rose-600 mt-1">{errors.cardExpiry}</p>}
                    </div>
                  </div>

                  <div className="max-w-xs">
                    <label htmlFor="card-cvc" className="block text-[11px] font-bold uppercase tracking-wider text-brandText-muted mb-1.5">
                      CVC / CVV *
                    </label>
                    <input
                      id="card-cvc"
                      type="password"
                      maxLength="4"
                      value={paymentData.cardCVC}
                      onChange={(e) => setPaymentData({ ...paymentData, cardCVC: e.target.value })}
                      placeholder="•••"
                      className={`w-28 px-3.5 py-2.5 rounded-xl border text-xs text-brandText font-mono focus:outline-none focus:ring-1 ${
                        errors.cardCVC ? 'border-rose-400 focus:ring-rose-400' : 'border-cream-dark focus:ring-terracotta'
                      }`}
                    />
                    {errors.cardCVC && <p className="text-[11px] text-rose-600 mt-1">{errors.cardCVC}</p>}
                  </div>
                </div>
              )}

              <div className="pt-4 flex justify-between">
                <button
                  type="button"
                  onClick={() => setCurrentStep(1)}
                  className="px-5 py-3 rounded-xl border border-cream-dark text-xs font-bold text-brandText hover:bg-cream"
                >
                  &larr; Back to Shipping
                </button>
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="inline-flex items-center gap-2 bg-green hover:bg-green-dark text-white text-xs font-bold uppercase tracking-wider px-7 py-3.5 rounded-xl shadow transition"
                >
                  <span>Review Order</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </section>
          )}

          {/* STEP 3: REVIEW ORDER & CONFIRM */}
          {currentStep === 3 && (
            <section className="bg-white p-6 sm:p-8 rounded-3xl border border-cream-dark shadow-sm space-y-6 animate-fade-in" aria-labelledby="review-heading">
              <h2 id="review-heading" className="text-lg font-serif font-bold text-green border-b border-cream pb-3">
                3. Final Review & Confirmation
              </h2>

              {/* Review Shipping & Payment summaries */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-4 bg-cream/60 rounded-2xl border border-cream-dark space-y-1.5">
                  <div className="flex justify-between items-center">
                    <span className="font-bold uppercase tracking-wider text-[10px] text-brandText-light">
                      Shipping Details
                    </span>
                    <button onClick={() => setCurrentStep(1)} className="text-[11px] text-terracotta font-bold hover:underline">
                      Edit
                    </button>
                  </div>
                  <p className="font-bold text-brandText">{shippingData.fullName}</p>
                  <p className="text-brandText-muted">{shippingData.streetAddress}, {shippingData.city}</p>
                  <p className="text-brandText-muted">{shippingData.postalCode}, {shippingData.country}</p>
                  <p className="text-brandText-muted mt-1">Phone: {shippingData.phone}</p>
                </div>

                <div className="p-4 bg-cream/60 rounded-2xl border border-cream-dark space-y-1.5">
                  <div className="flex justify-between items-center">
                    <span className="font-bold uppercase tracking-wider text-[10px] text-brandText-light">
                      Payment Method
                    </span>
                    <button onClick={() => setCurrentStep(2)} className="text-[11px] text-terracotta font-bold hover:underline">
                      Edit
                    </button>
                  </div>
                  <p className="font-bold text-brandText capitalize">
                    {paymentData.method === 'card'
                      ? 'Credit / Debit Card'
                      : paymentData.method === 'bank'
                      ? 'Direct Bank Deposit'
                      : 'Cash on Delivery'}
                  </p>
                  {paymentData.method === 'card' && (
                    <p className="text-brandText-muted font-mono">
                      Card ending in {paymentData.cardNumber.slice(-4) || '••••'}
                    </p>
                  )}
                  <p className="text-brandText-muted text-[11px]">85%+ directly remitted to master makers.</p>
                </div>
              </div>

              {/* Itemized Snapshot */}
              <div>
                <h3 className="font-bold text-xs uppercase tracking-wider text-brandText-muted mb-3">
                  Pieces in Order ({cart.length})
                </h3>
                <div className="divide-y divide-cream border-t border-b border-cream">
                  {cart.map((item) => (
                    <div key={item.id} className="py-3 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-3">
                        <img src={item.image} alt={item.name} className="w-12 h-12 rounded-xl object-cover border" />
                        <div>
                          <p className="font-bold text-brandText">{item.name}</p>
                          <p className="text-[11px] text-brandText-muted">Qty: {item.quantity} • By {item.artisanName || 'Artisan Direct'}</p>
                        </div>
                      </div>
                      <span className="font-serif font-black text-brandText">{format(item.price * item.quantity)}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setCurrentStep(2)}
                  className="px-5 py-3 rounded-xl border border-cream-dark text-xs font-bold text-brandText hover:bg-cream"
                >
                  &larr; Back to Payment
                </button>

                <button
                  type="button"
                  onClick={handlePlaceOrder}
                  disabled={isSubmitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-terracotta hover:bg-terracotta-hover text-white text-xs font-bold uppercase tracking-wider px-8 py-4 rounded-xl shadow-lg shadow-terracotta/20 transition disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Transmitting Order...</span>
                    </>
                  ) : (
                    <>
                      <PackageCheck className="w-4 h-4" aria-hidden="true" />
                      <span>Place Order • {format(grandTotalLKR)}</span>
                    </>
                  )}
                </button>
              </div>
            </section>
          )}
        </div>

        {/* Right Column: Order Summary Sidebar */}
        <aside className="lg:col-span-4 bg-white rounded-3xl p-6 sm:p-7 border border-cream-dark shadow-sm space-y-4" aria-labelledby="sidebar-summary-heading">
          <h2 id="sidebar-summary-heading" className="text-base font-serif font-bold text-green border-b border-cream pb-3">
            Cart Summary ({cart.length} items)
          </h2>

          <div className="space-y-3 text-xs text-brandText">
            <div className="flex justify-between">
              <span className="text-brandText-muted">Pieces Subtotal</span>
              <span className="font-semibold text-brandText">{format(cartTotal)}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-brandText-muted">Courier Dispatch</span>
              <span className="font-semibold text-brandText">
                {shippingFeeLKR === 0 ? (
                  <span className="text-green font-bold">FREE (Over LKR 25,000)</span>
                ) : (
                  format(shippingFeeLKR)
                )}
              </span>
            </div>

            <div className="flex justify-between pt-3 border-t border-cream text-base font-serif font-black text-brandText">
              <span>Grand Total</span>
              <span className="text-terracotta text-lg">{format(grandTotalLKR)}</span>
            </div>
          </div>

          <div className="pt-3 border-t border-cream flex items-center gap-2 text-[11px] text-brandText-muted justify-center">
            <ShieldCheck className="w-4 h-4 text-green shrink-0" aria-hidden="true" />
            <span>Guaranteed village craft authenticity</span>
          </div>
        </aside>
      </div>
    </div>
  );
}
