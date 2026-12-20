import { useState } from "react";
import { useCart } from "@/utils/cartContext";
import CornerTicks from "@/components/kit/CornerTicks";

type Product = {
  id: string;
  name: string;
  category: "Soybean" | "Cotton" | "Maize" | "Watermelon" | "Wheat" | "Paddy" | "Chilli";
  price: number;
  period: string;
  description: string;
  germination: string;
  rating: number;
  imageSrc: string;
  isPopular?: boolean;
};

const PRODUCTS: Product[] = [
  {
    id: "agrawal-biotech-soybean",
    name: "Agrawal Biotech Certified Soybean Seeds",
    category: "Soybean",
    price: 3500,
    period: "30 kg Bag",
    description: "High-yield, disease-resistant soybean seeds optimized for Madhya Pradesh black cotton soil.",
    germination: "High Germination",
    rating: 4.9,
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NK2F1w1VKTL8JiLfsq8Qeq3mJe/uploaded-1797659299379-ukykde13.png?_wi=2",
    isPopular: true
  },
  {
    id: "eagle-soybean-seeds",
    name: "Eagle Super Seed Soybean",
    category: "Soybean",
    price: 3600,
    period: "30 kg Bag",
    description: "Early maturing variety with dense podding and maximum grain weight per plant.",
    germination: "High Germination",
    rating: 4.8,
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NK2F1w1VKTL8JiLfsq8Qeq3mJe/uploaded-1797659299379-ukykde13.png?_wi=3"
  },
  {
    id: "nuziveedu-ankur-cotton",
    name: "Nuziveedu & Ankur Bt Cotton Hybrid",
    category: "Cotton",
    price: 860,
    period: "Packet",
    description: "Bollgard II Bt Cotton variety with long staple fiber and high pink bollworm tolerance.",
    germination: "High Germination",
    rating: 5.0,
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NK2F1w1VKTL8JiLfsq8Qeq3mJe/uploaded-1797659299381-qmk87ogk.png?_wi=2",
    isPopular: true
  },
  {
    id: "mahyco-star-maize",
    name: "Mahyco & Star Hybrid Maize",
    category: "Maize",
    price: 1850,
    period: "10 kg Pack",
    description: "Drought resilient yellow hybrid corn seeds with tight husk cover and high kernel count.",
    germination: "High Germination",
    rating: 4.9,
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NK2F1w1VKTL8JiLfsq8Qeq3mJe/uploaded-1797659299383-ae28ta26.png?_wi=2",
    isPopular: true
  },
  {
    id: "shna-watermelon-seeds",
    name: "SHNA Icebox Watermelon Hybrid",
    category: "Watermelon",
    price: 1200,
    period: "Pack",
    description: "Deep red flesh, high Brix sweetness, uniform oval fruits with excellent transport durability.",
    germination: "High Germination",
    rating: 4.9,
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NK2F1w1VKTL8JiLfsq8Qeq3mJe/uploaded-1797659299385-ba1iuoe8.png?_wi=2"
  },
  {
    id: "syngenta-shriram-wheat",
    name: "Syngenta Shriram Sharbati Wheat",
    category: "Wheat",
    price: 2400,
    period: "40 kg Bag",
    description: "Premium Khargone Sharbati golden wheat seed variety known for superior grain shine & chapati quality.",
    germination: "High Germination",
    rating: 5.0,
    imageSrc: "https://img.b2bpic.net/free-photo/corn-grains-clay-plate-dark-wooden-table-top-view_176474-5893.jpg?_wi=2",
    isPopular: true
  },
  {
    id: "pioneer-hybrid-paddy",
    name: "Pioneer Hybrid Basmati Paddy Seeds",
    category: "Paddy",
    price: 1950,
    period: "10 kg Bag",
    description: "Long grain aromatic paddy seeds with high tillering and blast resistance.",
    germination: "High Germination",
    rating: 4.7,
    imageSrc: "https://img.b2bpic.net/free-photo/beautiful-natural-landscape_23-2151839199.jpg?_wi=2"
  },
  {
    id: "namdhari-red-chilli",
    name: "Namdhari Super Red Hot Chilli Seeds",
    category: "Chilli",
    price: 1450,
    period: "100 g Pack",
    description: "High pungency red chilli seeds with heavy flushing and strong foliage protection.",
    germination: "High Germination",
    rating: 4.8,
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NK2F1w1VKTL8JiLfsq8Qeq3mJe/uploaded-1797659299386-tdlrvz73.png"
  }
];

const CATEGORIES = ["All", "Soybean", "Cotton", "Maize", "Watermelon", "Wheat", "Paddy", "Chilli"] as const;

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortBy, setSortBy] = useState<"popular" | "price-low" | "price-high">("popular");
  const { addToCart } = useCart();
  const [addedQuantities, setAddedQuantities] = useState<Record<string, number>>({});

  const filteredProducts = PRODUCTS.filter((p) => {
    const matchesCat = selectedCategory === "All" || p.category === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  }).sort((a, b) => {
    if (sortBy === "price-low") return a.price - b.price;
    if (sortBy === "price-high") return b.price - a.price;
    return (b.isPopular ? 1 : 0) - (a.isPopular ? 1 : 0);
  });

  const handleAddToCart = (p: Product) => {
    const qty = addedQuantities[p.id] || 1;
    addToCart(
      {
        id: p.id,
        name: p.name,
        category: p.category,
        price: p.price,
        period: p.period,
        imageSrc: p.imageSrc
      },
      qty
    );
  };

  const handleQtyChange = (id: string, delta: number) => {
    setAddedQuantities((prev) => {
      const current = prev[id] || 1;
      const next = Math.max(1, current + delta);
      return { ...prev, [id]: next };
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground pt-28 pb-20">
      <div className="mx-auto w-[var(--container)] space-y-10">
        {/* Header Banner */}
        <div className="relative p-2">
          <CornerTicks show />
          <div className="relative overflow-hidden rounded-[var(--radius-card)] bg-deep p-8 md:p-12 text-deep-foreground border border-border/20 shadow-xl">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,color-mix(in_srgb,var(--accent)_20%,transparent)_0%,transparent_70%)]" />
            <div className="relative z-10 max-w-3xl space-y-4">
              <span className="inline-block whitespace-nowrap rounded-[calc(var(--radius)*0.5)] bg-accent px-3 py-1 font-mono text-[length:var(--text-label)] uppercase leading-none text-accent-foreground">
                OFFICIAL JBB SEED STORE • KHARGONE SINCE 1975
              </span>
              <h1 className="text-[length:var(--text-h1)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] text-white">
                Certified High-Yield Seed Catalogue
              </h1>
              <p className="text-[length:var(--text-body)] text-deep-foreground/80 leading-relaxed font-sans max-w-2xl">
                Direct-from-brand seeds with guaranteed germination rate. Tested for Madhya Pradesh black cotton soil and climate conditions.
              </p>
            </div>
          </div>
        </div>

        {/* Controls Bar: Search & Category Filter */}
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative w-full md:w-96">
              <input
                type="text"
                placeholder="Search seed varieties, brands..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-11 rounded-[var(--radius)] bg-card border border-border px-4 pl-11 text-sm text-card-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring"
              />
              <svg className="absolute left-3.5 top-3 size-5 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>

            {/* Sort */}
            <div className="flex items-center gap-3 w-full md:w-auto">
              <span className="font-mono text-[length:var(--text-label)] uppercase text-muted-foreground">Sort By:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as "popular" | "price-low" | "price-high")}
                className="h-11 rounded-[var(--radius)] bg-card border border-border px-4 text-sm text-card-foreground focus:outline-none focus:ring-1 focus:ring-ring cursor-pointer"
              >
                <option value="popular">Most Popular</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={selectedCategory === cat ? "btn-primary" : "btn-secondary"}
              >
                <span className="btn-label">{cat}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => {
            const currentQty = addedQuantities[product.id] || 1;
            return (
              <div key={product.id} className="relative group flex">
                <CornerTicks show className="-m-2" />
                <div className="kit-card flex flex-col w-full overflow-hidden border border-border shadow-sm transition-all duration-300 hover:border-accent hover:shadow-md">
                  {/* Badges */}
                  <div className="absolute top-4 left-4 z-10 flex gap-2">
                    {product.isPopular && (
                      <span className="rounded-[calc(var(--radius)*0.5)] bg-secondary px-2.5 py-1 font-mono text-[11px] uppercase font-bold text-secondary-foreground shadow-sm">
                        ★ Top Seller
                      </span>
                    )}
                    <span className="rounded-[calc(var(--radius)*0.5)] bg-accent px-2.5 py-1 font-mono text-[11px] uppercase font-semibold text-accent-foreground shadow-sm">
                      {product.germination}
                    </span>
                  </div>

                  {/* Product Image */}
                  <div className="relative h-64 w-full overflow-hidden bg-muted">
                    {product.imageSrc.includes("uploaded-") ? (
                      <img
                        src={product.imageSrc}
                        alt={product.name}
                        className="h-[125%] w-full object-cover object-bottom transition-transform duration-500 group-hover:scale-105"
                        style={{ transform: "translateY(-12%) scale(1.15)", transformOrigin: "bottom center" }}
                      />
                    ) : (
                      <img
                        src={product.imageSrc}
                        alt={product.name}
                        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                  </div>

                  {/* Content */}
                  <div className="flex flex-1 flex-col justify-between p-6 space-y-4">
                    <div className="space-y-2">
                      <span className="font-mono text-[length:var(--text-label)] uppercase text-accent-foreground">
                        {product.category} • {product.period}
                      </span>
                      <h3 className="text-[length:var(--text-h3)] leading-[var(--heading-leading)] text-card-foreground group-hover:text-primary transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-[length:var(--text-small)] text-muted-foreground line-clamp-2 leading-relaxed">
                        {product.description}
                      </p>
                    </div>

                    {/* Price & Cart Actions */}
                    <div className="pt-4 border-t border-border space-y-4">
                      <div className="flex items-baseline justify-between">
                        <div>
                          <span className="text-2xl font-bold font-mono tracking-tight text-card-foreground">
                            ₹{product.price.toLocaleString("en-IN")}
                          </span>
                          <span className="text-xs text-muted-foreground ml-1 font-mono">/ {product.period}</span>
                        </div>
                        <span className="rounded-[calc(var(--radius)*0.5)] bg-accent/20 px-2.5 py-1 font-mono text-[11px] uppercase font-semibold text-accent-foreground">
                          In Stock
                        </span>
                      </div>

                      <div className="flex items-center gap-3">
                        {/* Quantity Selector */}
                        <div className="flex items-center rounded-[var(--radius)] bg-muted border border-border p-1">
                          <button
                            type="button"
                            onClick={() => handleQtyChange(product.id, -1)}
                            className="size-8 flex items-center justify-center rounded text-foreground hover:bg-card font-bold"
                          >
                            -
                          </button>
                          <span className="w-8 text-center text-sm font-mono font-bold text-foreground">
                            {currentQty}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleQtyChange(product.id, 1)}
                            className="size-8 flex items-center justify-center rounded text-foreground hover:bg-card font-bold"
                          >
                            +
                          </button>
                        </div>

                        {/* Add Button */}
                        <button
                          type="button"
                          onClick={() => handleAddToCart(product)}
                          className="btn-primary flex-1 justify-center"
                        >
                          <svg className="size-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                          </svg>
                          <span className="btn-label">Add to Cart</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Agronomist Advisory Callout */}
        <div className="relative p-2">
          <CornerTicks show />
          <div className="kit-card rounded-[var(--radius-card)] bg-deep text-deep-foreground border border-border/30 p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <h4 className="text-[length:var(--text-h3)] text-secondary">Need Agronomist Advice for Your Khargone Plot?</h4>
              <p className="text-[length:var(--text-small)] text-deep-foreground/80">
                Speak directly with Jain Beej Bhandar crop experts to calculate optimal seed rate per acre based on soil type and water availability.
              </p>
            </div>
            <a
              href="tel:+917000703075"
              className="btn-primary shrink-0"
            >
              <span className="btn-label">Call JBB Hotline (+91 7000703075)</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
