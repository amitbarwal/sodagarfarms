"use client";

import React, { useState } from "react";
import Image from "next/image";
import { X, Trash2, Plus, Minus, ShoppingBag, ShieldCheck, ArrowRight, Truck } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useStoreSettings } from "@/context/StoreSettingsContext";

export default function CartDrawer() {
  const { settings, cleanPhone } = useStoreSettings();
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    clearCart,
    cartTotal,
    cartCount,
  } = useCart();

  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [orderId, setOrderId] = useState("");

  if (!isCartOpen) return null;

  const freeShippingThreshold = Number(settings.freeShippingMin) || 999;
  const progressToFreeShipping = Math.min((cartTotal / freeShippingThreshold) * 100, 100);
  const amountRemainingForFreeShipping = Math.max(0, freeShippingThreshold - cartTotal);

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (!customerName || !customerPhone || !customerAddress) {
      alert("Please fill in your delivery details.");
      return;
    }
    const newId = `SF-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderId(newId);
    setOrderSuccess(true);

    try {
      const summaryItems = cart.map((i) => `${i.name} (${i.variantWeight}) x${i.quantity}`).join(", ");
      await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: customerName.trim(),
          phone: customerPhone.trim(),
          productName: summaryItems || "Honey Cart Order",
          variantWeight: "Mixed",
          price: cartTotal + (amountRemainingForFreeShipping === 0 ? 0 : 79),
          notes: `Address: ${customerAddress.trim()} | OrderID: ${newId}`,
          type: "order",
          source: "Website Cart Checkout",
        }),
      });
    } catch (err) {
      console.error("Cart order capture error:", err);
    }

    setTimeout(() => {
      clearCart();
      setOrderSuccess(false);
      setCheckoutModalOpen(false);
      setIsCartOpen(false);
    }, 2800);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#FAF8F5] border-l border-[#063A23]/10 text-[#063A23] flex flex-col shadow-2xl">
          
          {/* Header */}
          <div className="p-6 border-b border-[#063A23]/10 flex items-center justify-between bg-white/70 backdrop-blur-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#FAF8F5] text-[#8B6407] border border-[#C69214]/30 flex items-center justify-center shadow-xs">
                <ShoppingBag className="w-5 h-5 text-[#8B6407]" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-lg text-[#063A23]">
                  Your Honey Pot
                </h3>
                <p className="text-xs text-[#4E6558]">
                  {cartCount} {cartCount === 1 ? "jar" : "jars"} selected
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsCartOpen(false)}
              className="p-2 rounded-xl text-[#4E6558] hover:text-[#063A23] hover:bg-[#063A23]/5 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Indicator */}
          {settings.enableFreeShippingNudge !== false && (
            <div className="px-6 py-3.5 bg-[#FAF3DE]/70 border-b border-[#C69214]/20 text-xs">
              <div className="flex items-center justify-between mb-1.5 font-medium">
                <span className="flex items-center gap-1.5 text-[#063A23]">
                  <Truck className="w-4 h-4 text-[#8B6407]" />
                  {amountRemainingForFreeShipping === 0 ? (
                    <span className="text-[#146338] font-bold">🎉 You have unlocked FREE Delivery!</span>
                  ) : (
                    <span>Add ₹{amountRemainingForFreeShipping} more for FREE shipping</span>
                  )}
                </span>
                <span className="text-[#8B6407] font-bold">{Math.round(progressToFreeShipping)}%</span>
              </div>
              <div className="w-full h-1.5 bg-black/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#C69214] transition-all duration-300"
                  style={{ width: `${progressToFreeShipping}%` }}
                />
              </div>
            </div>
          )}

          {/* Cart Item List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4 text-[#4E6558]">
                <div className="w-16 h-16 rounded-3xl bg-white border border-[#063A23]/10 flex items-center justify-center text-3xl shadow-sm">
                  🍯
                </div>
                <div className="space-y-1">
                  <p className="font-serif font-bold text-[#063A23] text-lg">Your honey pot is empty</p>
                  <p className="text-xs text-[#4E6558] max-w-xs">
                    Explore our single-origin raw honeys and find your favorite botanical nectar.
                  </p>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="px-6 py-2.5 rounded-xl btn-gold text-xs uppercase tracking-wider transition-colors shadow-sm"
                >
                  Browse Harvest
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={`${item.productId}-${item.variantWeight}`}
                  className="bg-white p-4 rounded-2xl border border-[#063A23]/10 flex gap-4 items-center shadow-xs hover:border-[#C69214]/30 transition-colors"
                >
                  {/* Thumbnail */}
                  <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-[#FAF8F5] border border-[#063A23]/10">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-semibold text-[#063A23] truncate">
                      {item.name}
                    </h4>
                    <p className="text-xs text-[#8B6407] font-medium mt-0.5">
                      Net Wt: {item.variantWeight}
                    </p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-sm font-bold text-[#063A23] font-serif">
                        ₹{item.price * item.quantity}
                      </span>

                      {/* Quantity Stepper */}
                      <div className="flex items-center gap-2 bg-[#FAF8F5] border border-[#063A23]/10 rounded-lg px-2 py-1 shadow-xs">
                        <button
                          onClick={() => updateQuantity(item.productId, item.variantWeight, -1)}
                          className="text-[#4E6558] hover:text-[#063A23]"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold w-4 text-center text-[#063A23]">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.productId, item.variantWeight, 1)}
                          className="text-[#4E6558] hover:text-[#063A23]"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Delete Button */}
                  <button
                    onClick={() => removeFromCart(item.productId, item.variantWeight)}
                    className="p-1.5 text-[#4E6558] hover:text-red-500 transition-colors"
                    title="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Footer Subtotal & Checkout Button */}
          {cart.length > 0 && (
            <div className="p-6 border-t border-[#063A23]/10 bg-white space-y-4 shadow-lg">
              <div className="space-y-1.5 text-xs">
                <div className="flex items-center justify-between text-[#4E6558]">
                  <span>Subtotal</span>
                  <span className="font-semibold text-[#063A23]">₹{cartTotal}</span>
                </div>
                <div className="flex items-center justify-between text-[#4E6558]">
                  <span>Estimated Shipping</span>
                  <span className="font-semibold text-[#146338]">
                    {amountRemainingForFreeShipping === 0 ? "FREE" : "₹79"}
                  </span>
                </div>
                <div className="flex items-center justify-between text-base font-bold text-[#063A23] pt-2 border-t border-[#063A23]/10 font-serif">
                  <span>Total Amount</span>
                  <span className="text-[#8B6407]">
                    ₹{cartTotal + (amountRemainingForFreeShipping === 0 ? 0 : 79)}
                  </span>
                </div>
              </div>

              <button
                onClick={() => setCheckoutModalOpen(true)}
                className="w-full py-4 rounded-xl btn-gold text-sm tracking-wide shadow-md flex items-center justify-center gap-2 transition-transform active:scale-[0.99]"
              >
                <span>Proceed to Secure Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center gap-2 text-[11px] text-[#4E6558]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#146338]" />
                <span>100% Raw Guarantee • Safe Transit Glass Packaging</span>
              </div>
            </div>
          )}

        </div>
      </div>

      {/* Checkout Modal */}
      {checkoutModalOpen && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-[#FAF8F5] border border-[#063A23]/15 rounded-3xl max-w-md w-full p-7 text-[#063A23] space-y-5 shadow-2xl relative">
            <button
              onClick={() => setCheckoutModalOpen(false)}
              className="absolute top-5 right-5 text-[#4E6558] hover:text-[#063A23] p-1 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>

            {orderSuccess ? (
              <div className="text-center py-8 space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#146338]/10 border border-[#146338] text-[#146338] flex items-center justify-center mx-auto text-3xl">
                  🍯
                </div>
                <h4 className="text-2xl font-serif font-bold text-[#063A23]">
                  Order Placed Successfully!
                </h4>
                <p className="text-xs text-[#4E6558] max-w-xs mx-auto leading-relaxed">
                  Thank you for supporting ethical nomadic beekeeping at {settings.farmName || "Sodagar Farms"}! Your order will be hand-packaged from batch #SF-2026.
                </p>
                <div className="inline-block bg-white px-4 py-2 rounded-xl border border-[#063A23]/10 text-xs font-mono text-[#8B6407] font-bold shadow-xs">
                  Order ID: {orderId || "SF-849201"}
                </div>
              </div>
            ) : (
              <form onSubmit={handlePlaceOrder} className="space-y-4">
                <div>
                  <span className="text-[11px] text-[#8B6407] font-bold tracking-widest uppercase">
                    Delivery Details
                  </span>
                  <h4 className="text-xl font-serif font-bold text-[#063A23]">
                    Complete Your Honey Order
                  </h4>
                  <p className="text-xs text-[#4E6558] mt-0.5">
                    Total: ₹{cartTotal + (amountRemainingForFreeShipping === 0 ? 0 : 79)} (Cash On Delivery)
                  </p>
                </div>

                <div className="space-y-3.5 text-xs">
                  <div>
                    <label className="block text-[#063A23] font-medium mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Amit Kumar"
                      className="w-full bg-white border border-[#063A23]/15 focus:border-[#C69214] rounded-xl px-4 py-2.5 text-[#063A23] outline-none shadow-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-[#063A23] font-medium mb-1">Phone Number (For Delivery SMS)</label>
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full bg-white border border-[#063A23]/15 focus:border-[#C69214] rounded-xl px-4 py-2.5 text-[#063A23] outline-none shadow-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-[#063A23] font-medium mb-1">Delivery Address &amp; Pincode</label>
                    <textarea
                      required
                      rows={3}
                      value={customerAddress}
                      onChange={(e) => setCustomerAddress(e.target.value)}
                      placeholder="House/Flat number, Street name, City, State & Pincode"
                      className="w-full bg-white border border-[#063A23]/15 focus:border-[#C69214] rounded-xl px-4 py-2.5 text-[#063A23] outline-none resize-none shadow-xs"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl btn-gold text-xs font-bold uppercase tracking-wider transition-all shadow-md mt-2"
                >
                  Confirm &amp; Place Order (COD)
                </button>
              </form>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
