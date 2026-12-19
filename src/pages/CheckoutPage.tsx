import React, { useState } from "react";
import { useCart } from "@/utils/cartContext";
import CornerTicks from "@/components/kit/CornerTicks";

export default function CheckoutPage() {
  const { items, totalPrice, totalCount, clearCart } = useCart();
  const [formData, setFormData] = useState({
    name: "Rajesh Patidar",
    phone: "",
    district: "Khargone",
    tehsil: "Kasrawad",
    village: "Bhikangaon Road, Village Pitol",
    pincode: "451001",
    paymentMethod: "cod" // 'cod' | 'upi' | 'kcc'
  });

  const [orderPlaced, setOrderPlaced] = useState(false);
  const [placedOrderId, setPlacedOrderId] = useState("");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const orderId = "JBB-" + Math.floor(100000 + Math.random() * 900000);
    setPlacedOrderId(orderId);
    setOrderPlaced(true);
    clearCart();
  };

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-background text-foreground pt-28 pb-20">
        <div className="mx-auto w-[var(--container)] max-w-2xl">
          <div className="relative p-2">
            <CornerTicks show />
            <div className="kit-card rounded-[var(--radius-card)] p-8 sm:p-12 text-center space-y-6 border border-border shadow-lg">
              <div className="size-20 mx-auto rounded-full bg-accent/20 border border-accent flex items-center justify-center text-4xl text-accent-foreground font-bold animate-bounce">
                ✓
              </div>

              <div className="space-y-2">
                <span className="inline-block whitespace-nowrap rounded-[calc(var(--radius)*0.5)] bg-secondary px-3.5 py-1 font-mono text-xs font-bold text-secondary-foreground uppercase">
                  ORDER CONFIRMED
                </span>
                <h1 className="text-[length:var(--text-h2)] leading-[var(--heading-leading)] text-card-foreground">Thank You for Booking with JBB!</h1>
                <p className="text-sm text-muted-foreground font-mono">
                  Order ID: <strong className="text-primary font-bold">{placedOrderId}</strong>
                </p>
              </div>

              <div className="rounded-[var(--radius)] bg-muted border border-border p-6 text-left space-y-3 text-sm font-sans">
                <div className="flex justify-between border-b border-border pb-2">
                  <span className="text-muted-foreground">Delivery Address:</span>
                  <span className="font-medium text-foreground text-right">
                    {formData.village}, {formData.tehsil}, {formData.district} (MP) - {formData.pincode}
                  </span>
                </div>
                <div className="flex justify-between border-b border-border pb-2">
                  <span className="text-muted-foreground">Recipient Phone:</span>
                  <span className="font-mono text-foreground">{formData.phone}</span>
                </div>
                <div className="flex justify-between border-b border-border pb-2">
                  <span className="text-muted-foreground">Payment Mode:</span>
                  <span className="font-mono text-accent-foreground font-bold uppercase">{formData.paymentMethod}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Estimated Delivery:</span>
                  <span className="font-semibold text-primary">Within 48 Hours via JBB MP Express</span>
                </div>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/account"
                  className="btn-primary"
                >
                  <span className="btn-label">Track Order in Farmer Account</span>
                </a>
                <a
                  href="/shop"
                  className="btn-secondary"
                >
                  <span className="btn-label">Return to Seed Shop</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground pt-28 pb-20">
      <div className="mx-auto w-[var(--container)] space-y-8">
        <div>
          <h1 className="text-[length:var(--text-h1)] leading-[var(--heading-leading)] text-foreground">Seed Booking Checkout</h1>
          <p className="font-mono text-[length:var(--text-label)] uppercase text-muted-foreground mt-1">
            Direct Farmland Delivery • Khargone, Madhya Pradesh
          </p>
        </div>

        <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Address & Payment Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Step 1: Shipping Address */}
            <div className="relative flex">
              <CornerTicks show className="-m-2" />
              <div className="kit-card w-full rounded-[var(--radius-card)] border border-border p-6 space-y-4 shadow-sm">
                <h3 className="text-[length:var(--text-h3)] text-card-foreground flex items-center gap-2">
                  <span className="size-7 rounded-full bg-accent text-accent-foreground font-mono text-xs flex items-center justify-center font-bold">1</span>
                  Farmer Delivery Address (Madhya Pradesh)
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div className="space-y-1">
                    <label className="font-mono text-[length:var(--text-label)] uppercase text-muted-foreground">Farmer Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full h-11 rounded-[var(--radius)] bg-background border border-input px-3 text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-mono text-[length:var(--text-label)] uppercase text-muted-foreground">Mobile Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full h-11 rounded-[var(--radius)] bg-background border border-input px-3 text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-mono text-[length:var(--text-label)] uppercase text-muted-foreground">District *</label>
                    <select
                      name="district"
                      value={formData.district}
                      onChange={handleInputChange}
                      className="w-full h-11 rounded-[var(--radius)] bg-background border border-input px-3 text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
                    >
                      <option value="Khargone">Khargone (West Nimar)</option>
                      <option value="Dhar">Dhar</option>
                      <option value="Khandwa">Khandwa (East Nimar)</option>
                      <option value="Barwani">Barwani</option>
                      <option value="Indore">Indore</option>
                      <option value="Ujjain">Ujjain</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="font-mono text-[length:var(--text-label)] uppercase text-muted-foreground">Tehsil / Block *</label>
                    <input
                      type="text"
                      name="tehsil"
                      required
                      value={formData.tehsil}
                      onChange={handleInputChange}
                      className="w-full h-11 rounded-[var(--radius)] bg-background border border-input px-3 text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
                    />
                  </div>
                  <div className="sm:col-span-2 space-y-1">
                    <label className="font-mono text-[length:var(--text-label)] uppercase text-muted-foreground">Village / Plot Location Address *</label>
                    <input
                      type="text"
                      name="village"
                      required
                      value={formData.village}
                      onChange={handleInputChange}
                      className="w-full h-11 rounded-[var(--radius)] bg-background border border-input px-3 text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-mono text-[length:var(--text-label)] uppercase text-muted-foreground">Pincode *</label>
                    <input
                      type="text"
                      name="pincode"
                      required
                      value={formData.pincode}
                      onChange={handleInputChange}
                      className="w-full h-11 rounded-[var(--radius)] bg-background border border-input px-3 text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Step 2: Payment Options */}
            <div className="relative flex">
              <CornerTicks show className="-m-2" />
              <div className="kit-card w-full rounded-[var(--radius-card)] border border-border p-6 space-y-4 shadow-sm">
                <h3 className="text-[length:var(--text-h3)] text-card-foreground flex items-center gap-2">
                  <span className="size-7 rounded-full bg-accent text-accent-foreground font-mono text-xs flex items-center justify-center font-bold">2</span>
                  Payment Options
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <label
                    className={`flex flex-col p-4 rounded-[var(--radius)] border cursor-pointer transition-all ${
                      formData.paymentMethod === "cod"
                        ? "bg-accent/15 border-accent text-foreground"
                        : "bg-muted/40 border-border text-muted-foreground"
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cod"
                      checked={formData.paymentMethod === "cod"}
                      onChange={handleInputChange}
                      className="sr-only"
                    />
                    <span className="font-bold text-sm text-foreground">Cash on Delivery</span>
                    <span className="text-xs text-muted-foreground mt-1">Pay when seeds arrive at farm</span>
                  </label>

                  <label
                    className={`flex flex-col p-4 rounded-[var(--radius)] border cursor-pointer transition-all ${
                      formData.paymentMethod === "upi"
                        ? "bg-accent/15 border-accent text-foreground"
                        : "bg-muted/40 border-border text-muted-foreground"
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="upi"
                      checked={formData.paymentMethod === "upi"}
                      onChange={handleInputChange}
                      className="sr-only"
                    />
                    <span className="font-bold text-sm text-foreground">UPI / GPay / PhonePe</span>
                    <span className="text-xs text-muted-foreground mt-1">Instant digital payment</span>
                  </label>

                  <label
                    className={`flex flex-col p-4 rounded-[var(--radius)] border cursor-pointer transition-all ${
                      formData.paymentMethod === "kcc"
                        ? "bg-accent/15 border-accent text-foreground"
                        : "bg-muted/40 border-border text-muted-foreground"
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="kcc"
                      checked={formData.paymentMethod === "kcc"}
                      onChange={handleInputChange}
                      className="sr-only"
                    />
                    <span className="font-bold text-sm text-foreground">Kisan Credit Card</span>
                    <span className="text-xs text-muted-foreground mt-1">Agri loan & seed credit</span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Order Summary Column */}
          <div className="relative flex">
            <CornerTicks show className="-m-2" />
            <div className="kit-card w-full rounded-[var(--radius-card)] border border-border p-6 space-y-6 h-fit shadow-sm">
              <h3 className="text-[length:var(--text-h3)] text-card-foreground border-b border-border pb-3">
                Order Review
              </h3>

              <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                {items.map((item) => (
                  <div key={item.id} className="flex justify-between items-center text-xs">
                    <div>
                      <p className="font-bold text-card-foreground">{item.name}</p>
                      <p className="text-muted-foreground">Qty: {item.quantity} ({item.period})</p>
                    </div>
                    <span className="font-mono text-card-foreground font-semibold">
                      ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-2 border-t border-border pt-4 text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <span>Items ({totalCount})</span>
                  <span className="font-mono text-card-foreground font-semibold">₹{totalPrice.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Fast Farmland Shipping</span>
                  <span className="font-mono text-primary font-bold uppercase">FREE</span>
                </div>
                <div className="flex justify-between text-lg font-bold text-card-foreground pt-2 border-t border-border">
                  <span>Total Amount</span>
                  <span className="text-primary font-mono">₹{totalPrice.toLocaleString("en-IN")}</span>
                </div>
              </div>

              <button
                type="submit"
                className="btn-primary w-full justify-center h-12"
              >
                <span className="btn-label">Confirm & Book Seeds Now</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
