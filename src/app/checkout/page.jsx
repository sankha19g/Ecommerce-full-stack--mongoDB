"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
    ArrowLeft,
    Trash2,
    Plus,
    Minus,
    ShoppingBag,
    CreditCard,
    Truck,
    CheckCircle2,
    MapPin,
    BadgePercent,
    Lock,
    Wallet
} from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function CheckoutPage() {
    const {
        cart,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
        clearCart
    } = useCart();
    const [mounted, setMounted] = useState(false);
    const [coupon, setCoupon] = useState('');
    const [appliedDiscount, setAppliedDiscount] = useState({ code: '', percentage: 0 });
    const [couponError, setCouponError] = useState('');
    const [couponSuccess, setCouponSuccess] = useState('');
    const [address, setAddress] = useState({
        name: '',
        phone: '',
        street: '',
        city: '',
        state: '',
        zip: '',
    });
    const [paymentMethod, setPaymentMethod] = useState('cod'); // 'cod' | 'card' | 'upi'
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [orderPlaced, setOrderPlaced] = useState(false);
    const [orderDetails, setOrderDetails] = useState(null);
    const [formErrors, setFormErrors] = useState({});

    // Set mounted on client load
    useEffect(() => {
        setMounted(true);
    }, []);

    const handleApplyCoupon = (e) => {
        e.preventDefault();
        setCouponError('');
        setCouponSuccess('');

        const cleanCode = coupon.trim().toUpperCase();
        if (!cleanCode) {
            setCouponError('Please enter a coupon code.');
            return;
        }

        if (cleanCode === 'WELCOME10') {
            setAppliedDiscount({ code: 'WELCOME10', percentage: 10 });
            setCouponSuccess('10% discount applied successfully!');
        } else if (cleanCode === 'ZONE20') {
            setAppliedDiscount({ code: 'ZONE20', percentage: 20 });
            setCouponSuccess('20% discount applied successfully!');
        } else {
            setCouponError('Invalid coupon. Try WELCOME10 or ZONE20.');
        }
    };

    const handleAddressChange = (e) => {
        const { name, value } = e.target;
        setAddress(prev => ({ ...prev, [name]: value }));
        if (formErrors[name]) {
            setFormErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const validateForm = () => {
        const errors = {};
        if (!address.name.trim()) errors.name = 'Full name is required';
        if (!address.phone.trim()) {
            errors.phone = 'Phone number is required';
        } else if (!/^\d{10}$/.test(address.phone.replace(/[\s-+]/g, ''))) {
            errors.phone = 'Enter a valid 10-digit phone number';
        }
        if (!address.street.trim()) errors.street = 'Street address is required';
        if (!address.city.trim()) errors.city = 'City is required';
        if (!address.state.trim()) errors.state = 'State/Province is required';
        if (!address.zip.trim()) {
            errors.zip = 'ZIP/Postal code is required';
        } else if (!/^\d{5,6}$/.test(address.zip.trim())) {
            errors.zip = 'Enter a valid ZIP/Postal code';
        }
        setFormErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handlePlaceOrder = () => {
        if (cart.length === 0) return;
        if (!validateForm()) {
            return;
        }

        setIsSubmitting(true);

        setTimeout(() => {
            const orderId = 'SZ-' + Math.floor(100000 + Math.random() * 900000);
            const deliveryDate = new Date();
            deliveryDate.setDate(deliveryDate.getDate() + 4);
            const formattedDate = deliveryDate.toLocaleDateString('en-IN', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });

            setOrderDetails({
                orderId,
                deliveryDate: formattedDate,
                items: [...cart],
                total: grandTotal,
                shippingAddress: { ...address },
                paymentMethod: paymentMethod === 'cod' ? 'Cash on Delivery' : paymentMethod === 'card' ? 'Credit/Debit Card' : 'UPI / NetBanking'
            });

            // Clear cart in state and local storage
            clearCart();

            setIsSubmitting(false);
            setOrderPlaced(true);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 1500);
    };

    // Computations
    const subtotal = cart.reduce((acc, item) => acc + (Number(item.price) || 0) * (item.quantity || 1), 0);
    const discountAmount = Math.round(subtotal * (appliedDiscount.percentage / 100));
    const taxableAmount = subtotal - discountAmount;
    const taxAmount = Math.round(taxableAmount * 0.18); // 18% GST
    const shippingFee = subtotal > 1000 || subtotal === 0 ? 0 : 99;
    const grandTotal = taxableAmount + taxAmount + shippingFee;

    if (!mounted) {
        return (
            <div className="pt-32 pb-20 flex items-center justify-center min-h-screen bg-slate-50">
                <div className="flex flex-col items-center gap-3">
                    <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
                    <p className="text-slate-500 font-medium">Loading your checkout...</p>
                </div>
            </div>
        );
    }

    if (orderPlaced && orderDetails) {
        return (
            <div className="pt-32 pb-20 px-4 max-w-3xl mx-auto w-full min-h-screen bg-slate-50 text-slate-800">
                <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8 text-center flex flex-col items-center">
                    <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mb-6 border-2 border-green-400/30">
                        <CheckCircle2 className="w-12 h-12 text-green-500 animate-bounce" />
                    </div>
                    <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">Order Confirmed!</h1>
                    <p className="text-slate-500 text-lg mb-6">Thank you for shopping with us. Your order has been successfully placed.</p>

                    <div className="w-full bg-slate-50 rounded-xl p-6 mb-8 text-left border border-slate-100 space-y-4">
                        <div className="flex justify-between border-b border-slate-200 pb-3">
                            <span className="text-slate-500 font-medium">Order ID</span>
                            <span className="font-bold text-slate-800 font-mono">{orderDetails.orderId}</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-200 pb-3">
                            <span className="text-slate-500 font-medium">Expected Delivery</span>
                            <span className="font-semibold text-green-700">{orderDetails.deliveryDate}</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-200 pb-3">
                            <span className="text-slate-500 font-medium">Payment Method</span>
                            <span className="font-semibold text-slate-700">{orderDetails.paymentMethod}</span>
                        </div>
                        <div className="pt-2">
                            <span className="text-slate-500 font-medium block mb-2">Shipping to:</span>
                            <div className="text-slate-700 font-medium bg-white p-3 rounded-lg border border-slate-200/60 shadow-xs">
                                <p className="font-bold">{orderDetails.shippingAddress.name}</p>
                                <p>{orderDetails.shippingAddress.street}</p>
                                <p>{orderDetails.shippingAddress.city}, {orderDetails.shippingAddress.state} - {orderDetails.shippingAddress.zip}</p>
                                <p className="text-sm text-slate-500 mt-1">Phone: {orderDetails.shippingAddress.phone}</p>
                            </div>
                        </div>
                    </div>

                    <div className="w-full border-t border-slate-100 pt-6 flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/products" className="px-6 py-3 bg-amber-500 hover:bg-amber-600 active:scale-98 text-slate-900 font-bold rounded-xl transition-all shadow-md shadow-amber-500/10 flex items-center justify-center gap-2">
                            Continue Shopping
                            <ArrowLeft className="w-4 h-4 rotate-180" />
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    if (cart.length === 0) {
        return (
            <div className="pt-32 pb-20 px-4 max-w-4xl mx-auto w-full min-h-screen bg-slate-50 text-slate-800 flex flex-col justify-center items-center">
                <div className="text-center bg-white rounded-2xl shadow-lg border border-slate-100 p-12 max-w-lg w-full flex flex-col items-center">
                    <div className="w-20 h-20 bg-amber-50 rounded-full flex items-center justify-center mb-6">
                        <ShoppingBag className="w-10 h-10 text-amber-500" />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-950 mb-2">Your cart is empty</h2>
                    <p className="text-slate-500 mb-8 max-w-xs">Looks like you haven&apos;t added any products to your cart yet. Let&apos;s find something amazing!</p>
                    <Link href="/products" className="px-8 py-3 bg-amber-500 hover:bg-amber-600 active:scale-98 text-slate-900 font-bold rounded-xl shadow-md shadow-amber-500/10 transition-all">
                        Explore Products
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="pt-32 pb-20 px-4 max-w-7xl mx-auto w-full min-h-screen bg-slate-50 text-slate-800">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                <div>
                    <Link href="/products" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-amber-600 transition-colors mb-2">
                        <ArrowLeft size={16} />
                        Back to products
                    </Link>
                    <h1 className="text-3xl font-extrabold text-slate-950 tracking-tight">Shopping Zone Checkout</h1>
                </div>
                <div className="flex items-center gap-2 text-xs md:text-sm text-slate-500 font-medium bg-slate-200/50 px-3 py-1.5 rounded-lg">
                    <Lock size={14} className="text-emerald-600" />
                    <span>Secure Checkout</span>
                </div>
            </div>

            {/* Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left Side: Items & Forms */}
                <div className="lg:col-span-8 space-y-8">
                    {/* Cart Items List */}
                    <div className="bg-white rounded-2xl shadow-sm border border-slate-200/70 overflow-hidden">
                        <div className="px-6 py-4 bg-slate-50/50 border-b border-slate-100 flex items-center justify-between">
                            <h2 className="text-lg font-bold text-slate-950 flex items-center gap-2">
                                <ShoppingBag className="w-5 h-5 text-amber-500" />
                                Review Cart Items ({cart.length})
                            </h2>
                        </div>
                        <div className="divide-y divide-slate-100">
                            {cart.map((item) => (
                                <div key={item._id} className="p-6 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                                    <div className="flex items-center gap-4 w-full sm:w-auto">
                                        <div className="w-20 h-20 bg-slate-100 rounded-lg overflow-hidden shrink-0 border border-slate-200/60 flex items-center justify-center">
                                            {item.image ? (
                                                <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                                            ) : (
                                                <ShoppingBag className="text-slate-400 w-8 h-8" />
                                            )}
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <h3 className="font-semibold text-slate-950 truncate max-w-[250px] md:max-w-[320px]">{item.title || "Product"}</h3>
                                            <p className="text-amber-600 font-bold mt-1 text-base">₹{item.price}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto pt-4 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                                        {/* Quantity Selector */}
                                        <div className="flex items-center border border-slate-300 rounded-lg bg-slate-50 overflow-hidden h-9">
                                            <button
                                                onClick={() => decreaseQuantity(item._id)}
                                                className="px-3 hover:bg-slate-200 transition-colors h-full flex items-center justify-center text-slate-600"
                                                aria-label="Decrease quantity"
                                            >
                                                <Minus size={14} />
                                            </button>
                                            <span className="px-4 font-bold text-slate-800 text-sm select-none">{item.quantity || 1}</span>
                                            <button
                                                onClick={() => increaseQuantity(item._id)}
                                                className="px-3 hover:bg-slate-200 transition-colors h-full flex items-center justify-center text-slate-600"
                                                aria-label="Increase quantity"
                                            >
                                                <Plus size={14} />
                                            </button>
                                        </div>

                                        {/* Remove Button */}
                                        <button
                                            onClick={() => removeFromCart(item._id)}
                                            className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all"
                                            aria-label="Remove item"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Delivery Address Form */}
                    <div className="bg-white rounded-2xl shadow-sm border border-slate-200/70 p-6 space-y-6">
                        <h2 className="text-lg font-bold text-slate-950 flex items-center gap-2 border-b border-slate-100 pb-3">
                            <MapPin className="w-5 h-5 text-amber-500" />
                            Delivery Details
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Full Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    id="name"
                                    value={address.name}
                                    onChange={handleAddressChange}
                                    className={`w-full px-4 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 transition-all ${formErrors.name ? 'border-rose-500 focus:ring-rose-500/20 bg-rose-50/20' : 'border-slate-300 focus:border-amber-500 focus:ring-amber-500/20'}`}
                                    placeholder="e.g. Rahul Sharma"
                                />
                                {formErrors.name && <p className="text-xs text-rose-600 mt-1 font-medium">{formErrors.name}</p>}
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Phone Number</label>
                                <input
                                    type="text"
                                    name="phone"
                                    id="phone"
                                    value={address.phone}
                                    onChange={handleAddressChange}
                                    className={`w-full px-4 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 transition-all ${formErrors.phone ? 'border-rose-500 focus:ring-rose-500/20 bg-rose-50/20' : 'border-slate-300 focus:border-amber-500 focus:ring-amber-500/20'}`}
                                    placeholder="10-digit mobile number"
                                />
                                {formErrors.phone && <p className="text-xs text-rose-600 mt-1 font-medium">{formErrors.phone}</p>}
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Street Address</label>
                                <input
                                    type="text"
                                    name="street"
                                    id="street"
                                    value={address.street}
                                    onChange={handleAddressChange}
                                    className={`w-full px-4 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 transition-all ${formErrors.street ? 'border-rose-500 focus:ring-rose-500/20 bg-rose-50/20' : 'border-slate-300 focus:border-amber-500 focus:ring-amber-500/20'}`}
                                    placeholder="Flat, House no., Building, Company, Apartment, Sector"
                                />
                                {formErrors.street && <p className="text-xs text-rose-600 mt-1 font-medium">{formErrors.street}</p>}
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">City</label>
                                <input
                                    type="text"
                                    name="city"
                                    id="city"
                                    value={address.city}
                                    onChange={handleAddressChange}
                                    className={`w-full px-4 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 transition-all ${formErrors.city ? 'border-rose-500 focus:ring-rose-500/20 bg-rose-50/20' : 'border-slate-300 focus:border-amber-500 focus:ring-amber-500/20'}`}
                                    placeholder="e.g. Mumbai"
                                />
                                {formErrors.city && <p className="text-xs text-rose-600 mt-1 font-medium">{formErrors.city}</p>}
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">State</label>
                                    <input
                                        type="text"
                                        name="state"
                                        id="state"
                                        value={address.state}
                                        onChange={handleAddressChange}
                                        className={`w-full px-4 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 transition-all ${formErrors.state ? 'border-rose-500 focus:ring-rose-500/20 bg-rose-50/20' : 'border-slate-300 focus:border-amber-500 focus:ring-amber-500/20'}`}
                                        placeholder="e.g. Maharashtra"
                                    />
                                    {formErrors.state && <p className="text-xs text-rose-600 mt-1 font-medium">{formErrors.state}</p>}
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">ZIP Code</label>
                                    <input
                                        type="text"
                                        name="zip"
                                        id="zip"
                                        value={address.zip}
                                        onChange={handleAddressChange}
                                        className={`w-full px-4 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 transition-all ${formErrors.zip ? 'border-rose-500 focus:ring-rose-500/20 bg-rose-50/20' : 'border-slate-300 focus:border-amber-500 focus:ring-amber-500/20'}`}
                                        placeholder="6-digit ZIP code"
                                    />
                                    {formErrors.zip && <p className="text-xs text-rose-600 mt-1 font-medium">{formErrors.zip}</p>}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Payment Options */}
                    <div className="bg-white rounded-2xl shadow-sm border border-slate-200/70 p-6 space-y-6">
                        <h2 className="text-lg font-bold text-slate-950 flex items-center gap-2 border-b border-slate-100 pb-3">
                            <CreditCard className="w-5 h-5 text-amber-500" />
                            Select Payment Method
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {/* COD Option */}
                            <label className={`cursor-pointer rounded-xl border-2 p-4 flex items-center gap-4 transition-all hover:bg-slate-50 ${paymentMethod === 'cod' ? 'border-amber-500 bg-amber-50/10' : 'border-slate-200'}`}>
                                <input
                                    type="radio"
                                    name="payment"
                                    value="cod"
                                    checked={paymentMethod === 'cod'}
                                    onChange={() => setPaymentMethod('cod')}
                                    className="sr-only"
                                />
                                <Wallet className={`w-6 h-6 ${paymentMethod === 'cod' ? 'text-amber-600' : 'text-slate-400'}`} />
                                <div className="text-left">
                                    <p className="font-bold text-sm text-slate-900">Cash on Delivery</p>
                                    <p className="text-xs text-slate-500 mt-0.5">Pay at your doorstep</p>
                                </div>
                            </label>

                            {/* Card Option */}
                            <label className={`cursor-pointer rounded-xl border-2 p-4 flex items-center gap-4 transition-all hover:bg-slate-50 ${paymentMethod === 'card' ? 'border-amber-500 bg-amber-50/10' : 'border-slate-200'}`}>
                                <input
                                    type="radio"
                                    name="payment"
                                    value="card"
                                    checked={paymentMethod === 'card'}
                                    onChange={() => setPaymentMethod('card')}
                                    className="sr-only"
                                />
                                <CreditCard className={`w-6 h-6 ${paymentMethod === 'card' ? 'text-amber-600' : 'text-slate-400'}`} />
                                <div className="text-left">
                                    <p className="font-bold text-sm text-slate-900">Credit/Debit Card</p>
                                    <p className="text-xs text-slate-500 mt-0.5">Visa, Mastercard, RuPay</p>
                                </div>
                            </label>

                            {/* UPI Option */}
                            <label className={`cursor-pointer rounded-xl border-2 p-4 flex items-center gap-4 transition-all hover:bg-slate-50 ${paymentMethod === 'upi' ? 'border-amber-500 bg-amber-50/10' : 'border-slate-200'}`}>
                                <input
                                    type="radio"
                                    name="payment"
                                    value="upi"
                                    checked={paymentMethod === 'upi'}
                                    onChange={() => setPaymentMethod('upi')}
                                    className="sr-only"
                                />
                                <BadgePercent className={`w-6 h-6 ${paymentMethod === 'upi' ? 'text-amber-600' : 'text-slate-400'}`} />
                                <div className="text-left">
                                    <p className="font-bold text-sm text-slate-900">UPI / NetBanking</p>
                                    <p className="text-xs text-slate-500 mt-0.5">GooglePay, PhonePe, Paytm</p>
                                </div>
                            </label>
                        </div>
                    </div>
                </div>

                {/* Right Side: Order Summary */}
                <div className="lg:col-span-4 space-y-6">
                    {/* Summary Card */}
                    <div className="bg-white rounded-2xl shadow-md border border-slate-200/80 p-6 space-y-6">
                        <h2 className="text-lg font-bold text-slate-950 border-b border-slate-100 pb-3">Price Summary</h2>

                        <div className="space-y-3.5 text-sm font-medium text-slate-600">
                            <div className="flex justify-between">
                                <span>Cart Subtotal ({cart.reduce((a, c) => a + (c.quantity || 1), 0)} items)</span>
                                <span className="text-slate-950">₹{subtotal}</span>
                            </div>

                            {appliedDiscount.percentage > 0 && (
                                <div className="flex justify-between text-green-600 font-semibold">
                                    <span className="flex items-center gap-1">
                                        Discount ({appliedDiscount.code})
                                    </span>
                                    <span>-₹{discountAmount}</span>
                                </div>
                            )}

                            <div className="flex justify-between">
                                <span>GST (18%)</span>
                                <span className="text-slate-950">₹{taxAmount}</span>
                            </div>

                            <div className="flex justify-between border-b border-slate-100 pb-3.5">
                                <span>Delivery Charges</span>
                                <span className={shippingFee === 0 ? "text-green-600 font-bold" : "text-slate-950"}>
                                    {shippingFee === 0 ? "FREE" : `₹${shippingFee}`}
                                </span>
                            </div>

                            <div className="flex justify-between text-lg font-extrabold text-slate-950 pt-1.5">
                                <span>Total Amount</span>
                                <span className="text-amber-600">₹{grandTotal}</span>
                            </div>
                        </div>

                        {/* Free Shipping Alert */}
                        {shippingFee > 0 && (
                            <div className="bg-amber-50 rounded-xl p-3 border border-amber-200/50 flex gap-2.5 items-start">
                                <Truck className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                                <p className="text-xs text-amber-800 leading-relaxed font-medium">
                                    Add <span className="font-bold">₹{1001 - subtotal}</span> more to get <span className="font-bold">FREE Delivery</span>!
                                </p>
                            </div>
                        )}

                        {/* Promo Code Input */}
                        <form onSubmit={handleApplyCoupon} className="space-y-2">
                            <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider">Have a coupon code?</label>
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    placeholder="Try WELCOME10"
                                    value={coupon}
                                    onChange={(e) => setCoupon(e.target.value)}
                                    className="flex-1 px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20"
                                />
                                <button
                                    type="submit"
                                    className="px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-bold hover:bg-slate-800 transition-colors cursor-pointer"
                                >
                                    Apply
                                </button>
                            </div>
                            {couponError && <p className="text-xs text-rose-600 font-medium">{couponError}</p>}
                            {couponSuccess && <p className="text-xs text-green-600 font-medium">{couponSuccess}</p>}
                        </form>

                        {/* Place Order Button */}
                        <button
                            onClick={handlePlaceOrder}
                            disabled={isSubmitting}
                            className={`w-full py-4 rounded-xl text-slate-900 font-extrabold text-lg flex items-center justify-center gap-2 cursor-pointer shadow-md transition-all ${isSubmitting ? 'bg-amber-300 cursor-not-allowed' : 'bg-amber-500 hover:bg-amber-600 active:scale-98 shadow-amber-500/10'}`}
                        >
                            {isSubmitting ? (
                                <>
                                    <div className="w-5 h-5 border-2 border-slate-900 border-t-transparent rounded-full animate-spin"></div>
                                    Placing Order...
                                </>
                            ) : (
                                <>
                                    Place Order
                                    <ArrowLeft className="w-5 h-5 rotate-180" />
                                </>
                            )}
                        </button>
                    </div>

                    {/* Trust badges */}
                    <div className="bg-slate-100/60 rounded-2xl p-4 border border-slate-200/50 space-y-3">
                        <div className="flex gap-3 items-center text-xs font-semibold text-slate-600">
                            <Lock className="w-4 h-4 text-slate-500" />
                            <span>100% Payment Protection Guarantee</span>
                        </div>
                        <div className="flex gap-3 items-center text-xs font-semibold text-slate-600">
                            <Truck className="w-4 h-4 text-slate-500" />
                            <span>Easy 7-day replacements & returns</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
