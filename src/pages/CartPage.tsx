import React, { useState } from "react";
import { useCart } from "@/utils/cartContext";
import CornerTicks from "@/components/kit/CornerTicks";

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, clearCart, totalPrice, totalCount } = useCart();
  const [couponCode, setCouponCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [couponApplied, setCouponApplied] = useState(false);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponCode.trim().toUpperCase() === "JBB1975" || couponCode.trim().toUpperCase() === "KHARGONE") {
      setDiscount(0);
      setCouponApplied(true);
    } else if (couponCode.trim()) {
      alert("Invalid coupon code. Try 'JBB1975' for Farmer Discount!");
    }
  };

  const finalTotal = Math.max(0, totalPrice - discount);

  return (
    <div className="min-h-screen bg-background text-foreground pt-28 pb-20">
      <div className="mx-auto w-[var(--container)] space-y-8">
        {/* Page Heading */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-6">
          <div>
            <h1 className="text-[length:var(--text-h1)] leading-[var(--heading-leading)] text-foreground">Your Seed Cart</h1>
            <p className="font-mono text-[length:var(--text-label)] text-muted-foreground uppercase mt-1">
              Jain Beej Bhandar • Direct Farmland Seed Booking ({totalCount} items)
            </p>
          </div>
          <a
            href="/shop"
            className="btn-link"
          >
            ← Continue Browsing Seeds
          </a>
        </div>

        {items.length === 0 ? (
          <div className="relative p-2">
            <CornerTicks show />
            <div className="kit-card rounded-[var(--radius-card)] p-12 text-center space-y-6 border border-border">
              <div className="mx-auto size-20 rounded-full bg-muted border border-border flex items-center justify-center text-4xl">
                🌾
              </div>
              <div className="space-y-2">
                <h2 className="text-[length:var(--text-h2)] text-foreground">Your Seed Basket is Empty</h2>
                <p className="text-[length:var(--text-small)] text-muted-foreground max-w-md mx-auto">
                  Explore our certified soybean, Bt cotton, hybrid maize, and wheat seed varieties carefully selected for Khargone crops.
                </p>
              </div>
              <a
                href="/shop"
                className="btn-primary inline-flex"
              >
                <span className="btn-label">Browse Seed Catalogue</span>
              </a>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items List */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <div key={item.id} className="relative flex">
                  <CornerTicks show className="-m-2" />
                  <div className="kit-card w-full flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-[var(--radius-card)] p-5 border border-border shadow-sm">
                    <div className="flex items-center gap-4">
                      <div className="relative size-20 rounded-[var(--radius)] overflow-hidden border border-border shrink-0 bg-muted">
                        {item.imageSrc.includes("uploaded-") ? (
                          <img
                            src={item.imageSrc}
                            alt={item.name}
                            className="h-[130%] w-full object-cover object-bottom"
                            style={{ transform: "translateY(-12%) scale(1.15)", transformOrigin: "bottom center" }}
                          />
                        ) : (
                          <img
                            src={item.imageSrc}
                            alt={item.name}
                            className="size-full object-cover"
                          />
                        )}
                      </div>
                      <div className="space-y-1">
                        <span className="font-mono text-[length:var(--text-label)] uppercase text-accent-foreground">
                          {item.category} • {item.period}
                        </span>
                        <h3 className="text-[length:var(--text-h3)] text-card-foreground leading-snug">{item.name}</h3>
                        <p className="text-sm font-semibold font-mono text-primary">
                          ₹{item.price.toLocaleString("en-IN")} per bag
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between w-full sm:w-auto gap-6 pt-3 sm:pt-0 border-t sm:border-0 border-border">
                      {/* Quantity Selector */}
                      <div className="flex items-center rounded-[var(--radius)] bg-muted border border-border p-1">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="size-7 flex items-center justify-center rounded text-foreground hover:bg-card font-bold"
                        >
                          -
                        </button>
                        <span className="w-8 text-center text-sm font-mono font-bold text-foreground">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="size-7 flex items-center justify-center rounded text-foreground hover:bg-card font-bold"
                        >
                          +
                        </button>
                      </div>

                      {/* Subtotal */}
                      <div className="text-right">
                        <p className="text-lg font-bold font-mono text-card-foreground">
                          ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                        </p>
                      </div>

                      {/* Delete button */}
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        className="text-muted-foreground hover:text-destructive p-1 transition-colors"
                        title="Remove item"
                      >
                        <svg className="size-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              <div className="flex justify-between items-center pt-2">
                <button
                  type="button"
                  onClick={clearCart}
                  className="font-mono text-[length:var(--text-label)] uppercase text-muted-foreground hover:text-destructive underline"
                >
                  Clear Entire Basket
                </button>
              </div>
            </div>

            {/* Order Summary Card */}
            <div className="relative flex">
              <CornerTicks show className="-m-2" />
              <div className="kit-card w-full rounded-[var(--radius-card)] border border-border p-6 space-y-6 h-fit">
                <h3 className="text-[length:var(--text-h3)] text-card-foreground border-b border-border pb-3">
                  Order Summary
                </h3>

                {/* Coupon Form */}
                <form onSubmit={handleApplyCoupon} className="space-y-2">
                  <label className="font-mono text-[length:var(--text-label)] uppercase text-muted-foreground">Farmer Discount Code</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Enter JBB1975"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      className="flex-1 h-10 rounded-[var(--radius)] bg-background border border-input px-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring"
                    />
                    <button
                      type="submit"
                      className="btn-secondary h-10 px-4 text-xs font-mono font-bold"
                    >
                      <span className="btn-label">Apply</span>
                    </button>
                  </div>
                  {couponApplied && (
                    <p className="text-xs text-primary font-mono">✓ Coupon applied: Farmer Special Discount!</p>
                  )}
                </form>

                {/* Price Breakdown */}
                <div className="space-y-3 text-sm border-t border-border pt-4">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Bag Subtotal ({totalCount} items)</span>
                    <span className="font-mono text-card-foreground font-semibold">₹{totalPrice.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>MP Farmer Express Delivery</span>
                    <span className="font-mono text-primary font-bold uppercase">FREE</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-secondary">
                      <span>Special Coupon Discount</span>
                      <span className="font-mono">-₹{discount}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>GST & Agronomy Service</span>
                    <span>Included</span>
                  </div>

                  <div className="border-t border-border pt-3 flex justify-between items-baseline">
                    <span className="text-lg font-bold text-card-foreground">Grand Total</span>
                    <span className="text-2xl font-bold font-mono text-primary">
                      ₹{finalTotal.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>

                {/* Checkout CTA */}
                <div className="space-y-3 pt-2">
                  <a
                    href="/checkout"
                    className="btn-primary w-full justify-center h-12"
                  >
                    <span className="btn-label">Proceed to Checkout</span>
                    <svg className="size-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </a>
                  <p className="text-[11px] text-center text-muted-foreground font-mono uppercase">
                    🔒 Certified Purchase • Cash on Delivery & Fast UPI Available
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
