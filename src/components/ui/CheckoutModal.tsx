'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CreditCard, ShieldCheck, Truck, Check } from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: {
    name: string;
    price: number;
  } | null;
}

export default function CheckoutModal({ isOpen, onClose, product }: CheckoutModalProps) {
  const [step, setStep] = useState(1); // 1: Shipping, 2: Payment, 3: Success
  const [loading, setLoading] = useState(false);
  const [orderId, setOrderId] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvc: ''
  });

  if (!product) return null;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.address) {
      setStep(2);
    }
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.cardNumber && formData.cardExpiry && formData.cardCvc) {
      setLoading(true);
      // Simulate premium payment processing
      setTimeout(() => {
        setLoading(false);
        setOrderId(Math.floor(100000 + Math.random() * 900000));
        setStep(3);
      }, 2000);
    }
  };

  const formattedPrice = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(product.price);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 w-full h-full z-50 flex items-center justify-center p-4">

          {/* Dark luxury backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/85 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Modal Container */}
          <motion.div
            className="w-full max-w-2xl luxury-glass border border-white/10 text-white relative z-10 flex flex-col md:flex-row overflow-hidden shadow-2xl rounded-none"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 text-titanium hover:text-white transition-colors cursor-pointer z-20"
            >
              <X size={18} />
            </button>

            {/* Left Side: Order Summary */}
            <div className="w-full md:w-5/12 bg-black/40 p-6 md:p-8 border-b md:border-b-0 md:border-r border-white/5 flex flex-col justify-between">
              <div>
                <span className="text-[9px] tracking-widest text-gold font-bold uppercase mb-6 block">Order Summary</span>
                <h3 className="font-syne text-xl font-bold tracking-wider text-white mb-2">{product.name}</h3>
                <span className="text-[10px] tracking-widest text-titanium uppercase block mb-1">Swiss automatic calibre</span>
                <span className="text-[10px] tracking-widest text-gold uppercase block">Limited Edition build</span>

                <div className="w-full h-[1px] bg-white/5 my-6" />

                <div className="space-y-3 text-[11px] tracking-wide text-titanium/80 font-light">
                  <div className="flex justify-between">
                    <span>Base Build</span>
                    <span>{formattedPrice}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Insured Shipping</span>
                    <span className="text-gold uppercase tracking-widest font-semibold text-[10px]">Complimentary</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Swiss Customs Duty</span>
                    <span className="text-gold uppercase tracking-widest font-semibold text-[10px]">Included</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-white/5 pt-6">
                <div className="flex justify-between items-baseline mb-4">
                  <span className="text-[10px] tracking-widest text-titanium uppercase">Total Value</span>
                  <span className="text-2xl font-syne text-white font-bold">{formattedPrice}</span>
                </div>
                <div className="flex items-center space-x-2 text-[9px] text-titanium/50">
                  <ShieldCheck size={12} className="text-gold" />
                  <span>Fully insured express delivery</span>
                </div>
              </div>
            </div>

            {/* Right Side: Dynamic Form Content */}
            <div className="w-full md:w-7/12 p-6 md:p-8 flex flex-col justify-center min-h-[400px]">

              {/* STEP 1: SHIPPING DETAILS */}
              {step === 1 && (
                <form onSubmit={handleShippingSubmit} className="space-y-4">
                  <h4 className="font-syne text-lg font-bold tracking-wider text-white mb-4">01. Secure Shipping</h4>

                  <div>
                    <label className="text-[9px] tracking-widest text-titanium uppercase block mb-2 font-semibold">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full bg-white/5 border border-white/10 focus:border-gold px-4 py-2.5 text-xs text-white outline-none transition-all rounded-none"
                      placeholder="Alexander Mercer"
                    />
                  </div>

                  <div>
                    <label className="text-[9px] tracking-widest text-titanium uppercase block mb-2 font-semibold">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full bg-white/5 border border-white/10 focus:border-gold px-4 py-2.5 text-xs text-white outline-none transition-all rounded-none"
                      placeholder="alex@mercer.com"
                    />
                  </div>

                  <div>
                    <label className="text-[9px] tracking-widest text-titanium uppercase block mb-2 font-semibold">Delivery Address</label>
                    <input
                      type="text"
                      name="address"
                      required
                      value={formData.address}
                      onChange={handleInputChange}
                      className="w-full bg-white/5 border border-white/10 focus:border-gold px-4 py-2.5 text-xs text-white outline-none transition-all rounded-none"
                      placeholder="Suite 405, 5th Avenue, New York, NY"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-white text-black py-3 text-[10px] tracking-widest font-bold uppercase hover:bg-gold hover:text-black transition-all duration-300 mt-6 cursor-pointer"
                  >
                    Proceed To Payment
                  </button>
                </form>
              )}

              {/* STEP 2: SECURE PAYMENT */}
              {step === 2 && (
                <form onSubmit={handlePaymentSubmit} className="space-y-4 relative">
                  {loading && (
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm z-10 flex flex-col items-center justify-center space-y-4">
                      <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
                      <span className="text-[10px] tracking-widest text-gold uppercase font-bold">Verifying Swiss vault credentials...</span>
                    </div>
                  )}

                  <h4 className="font-syne text-lg font-bold tracking-wider text-white mb-4">02. Encrypted Payment</h4>

                  <div>
                    <label className="text-[9px] tracking-widest text-titanium uppercase block mb-2 font-semibold">Card Number</label>
                    <div className="relative">
                      <input
                        type="text"
                        name="cardNumber"
                        required
                        maxLength={19}
                        value={formData.cardNumber}
                        onChange={handleInputChange}
                        className="w-full bg-white/5 border border-white/10 focus:border-gold pl-10 pr-4 py-2.5 text-xs text-white outline-none transition-all rounded-none"
                        placeholder="4111 2222 3333 4444"
                      />
                      <CreditCard size={14} className="absolute left-3.5 top-3.5 text-titanium/50" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-[9px] tracking-widest text-titanium uppercase block mb-2 font-semibold">Expiration Date</label>
                      <input
                        type="text"
                        name="cardExpiry"
                        required
                        maxLength={5}
                        value={formData.cardExpiry}
                        onChange={handleInputChange}
                        className="w-full bg-white/5 border border-white/10 focus:border-gold px-4 py-2.5 text-xs text-white outline-none transition-all rounded-none"
                        placeholder="MM/YY"
                      />
                    </div>
                    <div>
                      <label className="text-[9px] tracking-widest text-titanium uppercase block mb-2 font-semibold">Security Code (CVC)</label>
                      <input
                        type="password"
                        name="cardCvc"
                        required
                        maxLength={4}
                        value={formData.cardCvc}
                        onChange={handleInputChange}
                        className="w-full bg-white/5 border border-white/10 focus:border-gold px-4 py-2.5 text-xs text-white outline-none transition-all rounded-none"
                        placeholder="123"
                      />
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 text-[10px] text-titanium/60 bg-white/5 p-3 border border-white/5 mt-4">
                    <ShieldCheck size={14} className="text-gold flex-shrink-0" />
                    <span>Secure 256-bit SSL transaction verified by Geneva Trust.</span>
                  </div>

                  <div className="flex space-x-3 mt-6">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="w-1/3 border border-white/10 text-white py-3 text-[10px] tracking-widest font-bold uppercase hover:border-white transition-all cursor-pointer"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      className="w-2/3 bg-gold text-black py-3 text-[10px] tracking-widest font-bold uppercase hover:bg-white hover:text-black transition-all duration-300 cursor-pointer"
                    >
                      Authorize Payment
                    </button>
                  </div>
                </form>
              )}

              {/* STEP 3: SUCCESS CONFIRMATION */}
              {step === 3 && (
                <motion.div
                  className="flex flex-col items-center text-center py-6"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="w-16 h-16 rounded-full border border-gold flex items-center justify-center mb-6 relative">
                    <motion.div
                      className="absolute inset-0 rounded-full border border-gold opacity-30"
                      animate={{ scale: [1, 1.4, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                    <Check size={28} className="text-gold" />
                  </div>

                  <h4 className="font-syne text-xl font-bold tracking-wider text-white mb-2 uppercase">Order Confirmed</h4>
                  <span className="text-xs text-gold tracking-widest font-light uppercase mb-6">Build ID: #CHX-{orderId}</span>

                  <div className="w-full h-[1px] bg-white/5 my-4" />

                  <p className="text-[11px] text-titanium/80 leading-relaxed font-light mb-6 max-w-sm tracking-wide">
                    Thank you, <span className="font-bold text-white">{formData.name}</span>. Your Chrono X order has been processed successfully. Swiss master horologists will begin hand-crafting and caliber testing your custom timepiece in Geneva.
                  </p>

                  <div className="w-full bg-white/5 p-4 border border-white/5 space-y-3 text-left text-[11px] tracking-wide text-titanium">
                    <div className="flex items-center space-x-3">
                      <Truck size={14} className="text-gold" />
                      <span>Complimentary insured shipping to <span className="text-white font-medium">{formData.address}</span></span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <ShieldCheck size={14} className="text-gold" />
                      <span>Swiss authenticity certification included</span>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      onClose();
                      // Reset modal steps
                      setStep(1);
                      setFormData({
                        name: '',
                        email: '',
                        address: '',
                        cardNumber: '',
                        cardExpiry: '',
                        cardCvc: ''
                      });
                    }}
                    className="w-full bg-white text-black py-3 text-[10px] tracking-widest font-bold uppercase hover:bg-gold transition-all duration-300 mt-6 cursor-pointer"
                  >
                    Return To Experience
                  </button>
                </motion.div>
              )}

            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
