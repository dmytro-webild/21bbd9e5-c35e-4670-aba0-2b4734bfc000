import { useState } from "react";
import CornerTicks from "@/components/kit/CornerTicks";

type Order = {
  id: string;
  date: string;
  items: string;
  amount: number;
  status: "Out for Delivery" | "Delivered" | "Processing";
  deliveryDate: string;
};

const MOCK_ORDERS: Order[] = [
  {
    id: "JBB-2026-8942",
    date: "Dec 18, 2026",
    items: "Agrawal Biotech Soybean Seeds (30 kg Bag) × 2",
    amount: 7000,
    status: "Out for Delivery",
    deliveryDate: "Expected Dec 20, 2026"
  },
  {
    id: "JBB-2026-4109",
    date: "Nov 02, 2026",
    items: "Nuziveedu Bt Cotton Seeds × 5 Packets",
    amount: 4300,
    status: "Delivered",
    deliveryDate: "Delivered Nov 04, 2026"
  },
  {
    id: "JBB-2026-1184",
    date: "Jun 14, 2026",
    items: "Mahyco Hybrid Maize Seeds (10 kg Pack) × 3",
    amount: 5550,
    status: "Delivered",
    deliveryDate: "Delivered Jun 16, 2026"
  }
];

export default function AccountPage() {
  const [activeTab, setActiveTab] = useState<"orders" | "farmland" | "rewards" | "profile">("orders");

  return (
    <div className="min-h-screen bg-background text-foreground pt-28 pb-20">
      <div className="mx-auto w-[var(--container)] space-y-8">
        {/* Profile Card Header */}
        <div className="relative p-2">
          <CornerTicks show />
          <div className="kit-card rounded-[var(--radius-card)] bg-deep text-deep-foreground p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xl border border-border/20">
            <div className="flex items-center gap-5">
              <div className="size-20 rounded-[var(--radius)] bg-accent/20 border-2 border-accent flex items-center justify-center text-3xl font-extrabold text-accent-foreground shadow-inner font-mono">
                JP
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h1 className="text-[length:var(--text-h2)] leading-none text-white">Rajesh Patidar</h1>
                  <span className="rounded-[calc(var(--radius)*0.5)] bg-secondary px-2.5 py-0.5 font-mono text-[11px] font-bold text-secondary-foreground uppercase">
                    GOLD FARMER
                  </span>
                </div>
                <p className="font-mono text-[length:var(--text-label)] text-deep-foreground/70 uppercase">
                  Member ID: <span className="text-accent font-bold">#JBB-MP-7842</span> • Certified Farmer
                </p>
                <p className="text-xs text-deep-foreground/60 font-sans">
                  Kasrawad Block, Khargone District, Madhya Pradesh (Pincode 451001)
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 bg-white/10 border border-white/15 rounded-[var(--radius)] p-4 shrink-0">
              <div>
                <p className="font-mono text-[length:var(--text-label)] uppercase text-deep-foreground/70">JBB Green Points</p>
                <p className="text-2xl font-bold font-mono text-secondary">Active Status</p>
              </div>
              <div className="h-8 w-px bg-white/20" />
              <a
                href="/shop"
                className="btn-primary shrink-0"
              >
                <span className="btn-label">Redeem Seeds</span>
              </a>
            </div>
          </div>
        </div>

        {/* Account Tabs */}
        <div className="flex items-center gap-2 border-b border-border pb-3 overflow-x-auto">
          <button
            type="button"
            onClick={() => setActiveTab("orders")}
            className={activeTab === "orders" ? "btn-primary" : "btn-secondary"}
          >
            <span className="btn-label">📦 My Seed Orders ({MOCK_ORDERS.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("farmland")}
            className={activeTab === "farmland" ? "btn-primary" : "btn-secondary"}
          >
            <span className="btn-label">🌾 Farmland & Soil Profile</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("rewards")}
            className={activeTab === "rewards" ? "btn-primary" : "btn-secondary"}
          >
            <span className="btn-label">⭐ Loyalty & Rewards</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("profile")}
            className={activeTab === "profile" ? "btn-primary" : "btn-secondary"}
          >
            <span className="btn-label">👤 Personal Details</span>
          </button>
        </div>

        {/* Tab Contents */}
        {activeTab === "orders" && (
          <div className="space-y-4">
            <h2 className="text-[length:var(--text-h3)] leading-[var(--heading-leading)] text-foreground">Recent Seed Bookings & Express Tracking</h2>
            <div className="grid grid-cols-1 gap-4">
              {MOCK_ORDERS.map((order) => (
                <div key={order.id} className="relative flex">
                  <CornerTicks show className="-m-2" />
                  <div className="kit-card w-full rounded-[var(--radius-card)] border border-border p-6 space-y-4 shadow-sm">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border pb-3">
                      <div>
                        <span className="font-mono text-sm text-accent-foreground font-bold">{order.id}</span>
                        <span className="text-xs text-muted-foreground ml-3 font-mono">Booked on {order.date}</span>
                      </div>
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-[calc(var(--radius)*0.5)] font-mono text-xs uppercase font-bold w-fit ${
                          order.status === "Out for Delivery"
                            ? "bg-secondary/20 text-secondary-foreground border border-secondary/40"
                            : "bg-accent/20 text-accent-foreground border border-accent/40"
                        }`}
                      >
                        {order.status === "Out for Delivery" && <span className="size-2 rounded-full bg-secondary animate-ping mr-2" />}
                        {order.status}
                      </span>
                    </div>

                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                      <div className="space-y-1">
                        <p className="font-bold text-card-foreground text-base">{order.items}</p>
                        <p className="text-xs text-muted-foreground">{order.deliveryDate}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold font-mono text-card-foreground">
                          ₹{order.amount.toLocaleString("en-IN")}
                        </p>
                        <button
                          type="button"
                          onClick={() => alert(`Downloading official JBB GST Invoice for ${order.id}...`)}
                          className="btn-link text-xs"
                        >
                          Download Receipt PDF
                        </button>
                      </div>
                    </div>

                    {/* Tracking Progress Bar */}
                    {order.status === "Out for Delivery" && (
                      <div className="bg-muted rounded-[var(--radius)] p-4 border border-border space-y-2">
                        <div className="flex justify-between text-xs font-mono uppercase text-muted-foreground">
                          <span>Order Placed</span>
                          <span className="text-primary font-semibold">Quality Inspection</span>
                          <span className="text-accent-foreground font-bold">On Route to Farm</span>
                          <span>Delivered</span>
                        </div>
                        <div className="h-2 w-full rounded-full bg-border overflow-hidden">
                          <div className="h-full bg-accent w-3/4 rounded-full" />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "farmland" && (
          <div className="relative flex">
            <CornerTicks show className="-m-2" />
            <div className="kit-card w-full rounded-[var(--radius-card)] border border-border p-6 space-y-6">
              <h2 className="text-[length:var(--text-h3)] text-card-foreground">Khargone Farmland & Soil Records</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
                <div className="p-4 rounded-[var(--radius)] bg-muted border border-border space-y-1">
                  <p className="font-mono text-[length:var(--text-label)] uppercase text-muted-foreground">Total Cultivated Area</p>
                  <p className="text-xl font-bold text-card-foreground">18 Acres</p>
                  <p className="text-xs text-primary font-mono">Kasrawad Tehsil, Khargone</p>
                </div>
                <div className="p-4 rounded-[var(--radius)] bg-muted border border-border space-y-1">
                  <p className="font-mono text-[length:var(--text-label)] uppercase text-muted-foreground">Primary Soil Type</p>
                  <p className="text-xl font-bold text-accent-foreground">Deep Black Cotton Soil</p>
                  <p className="text-xs text-muted-foreground">High Moisture Retention</p>
                </div>
                <div className="p-4 rounded-[var(--radius)] bg-muted border border-border space-y-1">
                  <p className="font-mono text-[length:var(--text-label)] uppercase text-muted-foreground">Main Crop Rotation</p>
                  <p className="text-xl font-bold text-card-foreground">Kharif Soybean • Rabi Wheat</p>
                  <p className="text-xs text-primary font-mono">Recommended Seed: Soybean Certified</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "rewards" && (
          <div className="relative flex">
            <CornerTicks show className="-m-2" />
            <div className="kit-card w-full rounded-[var(--radius-card)] border border-border p-6 space-y-4">
              <h2 className="text-[length:var(--text-h3)] text-secondary-foreground">JBB Gold Farmer Rewards Program</h2>
              <p className="text-sm text-muted-foreground">
                Earn JBB Green Points on certified seed purchases. Redeem points directly for free seed bags or agronomy consultation visits.
              </p>
              <div className="p-6 rounded-[var(--radius)] bg-muted border border-border flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-[length:var(--text-label)] uppercase text-muted-foreground">Available Reward Balance</p>
                  <p className="text-3xl font-bold font-mono text-primary">Reward Points Active</p>
                </div>
                <a
                  href="/shop"
                  className="btn-primary shrink-0"
                >
                  <span className="btn-label">Use Points in Shop</span>
                </a>
              </div>
            </div>
          </div>
        )}

        {activeTab === "profile" && (
          <div className="relative flex">
            <CornerTicks show className="-m-2" />
            <div className="kit-card w-full rounded-[var(--radius-card)] border border-border p-6 space-y-4 text-sm">
              <h2 className="text-[length:var(--text-h3)] text-card-foreground">Farmer Profile & Address Book</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-mono text-[length:var(--text-label)] uppercase text-muted-foreground">Full Name</label>
                  <p className="p-3 rounded-[var(--radius)] bg-muted text-foreground font-medium">Rajesh Patidar</p>
                </div>
                <div className="space-y-1">
                  <label className="font-mono text-[length:var(--text-label)] uppercase text-muted-foreground">Phone</label>
                  <p className="p-3 rounded-[var(--radius)] bg-muted text-foreground font-mono"></p>
                </div>
                <div className="sm:col-span-2 space-y-1">
                  <label className="font-mono text-[length:var(--text-label)] uppercase text-muted-foreground">Primary Delivery Address</label>
                  <p className="p-3 rounded-[var(--radius)] bg-muted text-foreground">
                    Bhikangaon Road, Village Pitol, Kasrawad Tehsil, Khargone District, MP - 451001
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
