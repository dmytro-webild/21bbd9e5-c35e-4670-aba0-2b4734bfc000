import { useState } from "react";
import { useCart } from "@/utils/cartContext";
import CornerTicks from "@/components/kit/CornerTicks";

export type Product = {
  id: string;
  name: string;
  category: "Soybean" | "Cotton" | "Maize" | "Watermelon" | "Wheat" | "Paddy" | "Chilli";
  price: number;
  mrp: number;
  discount: string;
  productId?: string;
  sku?: string;
  period: string;
  description: string;
  germination: string;
  rating: number;
  imageSrc: string;
  isPopular?: boolean;
};

const PRODUCTS: Product[] = [
  {
    id: "syngenta-wheat-20kg",
    name: "Syngenta Wheat Seeds (20 kg)",
    category: "Wheat",
    price: 1500,
    mrp: 2000,
    discount: "25% OFF",
    productId: "ID 133",
    period: "20 kg Bag",
    description: "Certified Syngenta high-yield golden wheat seeds with 98%+ germination rate, ideal for Khargone wheat farming.",
    germination: "98% Germination",
    rating: 5.0,
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NK2F1w1VKTL8JiLfsq8Qeq3mJe/uploaded-1797915673100-3mlv3ccf.png?_wi=2",
    isPopular: true
  },
  {
    id: "agrawal-dhanras-wheat-40kg",
    name: "Agrawal Biotech Dhanras Wheat (40 kg)",
    category: "Wheat",
    price: 2000,
    mrp: 2500,
    discount: "20% OFF",
    period: "40 kg Bag",
    description: "Premium Dhanras wheat variety with superior grain luster, high tillering capacity, and excellent chapati quality.",
    germination: "98% Germination",
    rating: 4.9,
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NK2F1w1VKTL8JiLfsq8Qeq3mJe/uploaded-1797915673102-r3vo3uss.png?_wi=2",
    isPopular: true
  },
  {
    id: "advanta-mirchi-seeds",
    name: "Advanta Chilli (Mirchi) Seeds",
    category: "Chilli",
    price: 2000,
    mrp: 2500,
    discount: "20% OFF",
    productId: "ID 51",
    sku: "JBB-ADV-MIR-001",
    period: "100 g Pack",
    description: "High-pungency dark red chilli hybrid with heavy flushing, strong foliage protection, and high market value.",
    germination: "High Germination",
    rating: 4.9,
    imageSrc: "photo://advanta red chilli seeds packet fresh red chilli peppers",
    isPopular: true
  },
  {
    id: "star-seeds-soybean",
    name: "Star Seeds Certified Soybean",
    category: "Soybean",
    price: 700,
    mrp: 1000,
    discount: "30% OFF",
    period: "30 kg Bag",
    description: "High-yielding Star Seeds soybean variety optimized for MP black cotton soil and local climate conditions.",
    germination: "High Germination",
    rating: 4.9,
    imageSrc: "photo://star seeds soybean seed pack agriculture",
    isPopular: true
  },
  {
    id: "ankur-soybean-seeds",
    name: "Ankur Certified Soybean Seeds",
    category: "Soybean",
    price: 700,
    mrp: 1000,
    discount: "30% OFF",
    period: "30 kg Bag",
    description: "Early-maturing soybean variety with dense podding and maximum grain weight per plant.",
    germination: "High Germination",
    rating: 4.8,
    imageSrc: "photo://ankur certified soybean seed packet green soybean"
  },
  {
    id: "mahyco-hybrid-seeds",
    name: "Mahyco Hybrid Seeds",
    category: "Soybean",
    price: 700,
    mrp: 1000,
    discount: "30% OFF",
    period: "30 kg Pack",
    description: "Drought-resilient hybrid seed variety with high pod count, uniform maturity, and strong disease resistance.",
    germination: "High Germination",
    rating: 4.9,
    imageSrc: "photo://mahyco hybrid seeds packet agriculture field"
  },
  {
    id: "rashi-bt-cotton",
    name: "Rashi Bt Cotton Seeds",
    category: "Cotton",
    price: 930,
    mrp: 1500,
    discount: "38% OFF",
    productId: "ID 62",
    period: "Seed Packet",
    description: "Bollgard II Bt Cotton with long staple fiber, high pink bollworm resistance, and heavy yield potential.",
    germination: "High Germination",
    rating: 5.0,
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NK2F1w1VKTL8JiLfsq8Qeq3mJe/uploaded-1797915673104-jdt99xhc.png?_wi=2",
    isPopular: true
  },
  {
    id: "nuziveedu-bt-cotton",
    name: "Nuziveedu Bt Cotton Seeds",
    category: "Cotton",
    price: 930,
    mrp: 1500,
    discount: "38% OFF",
    productId: "ID 63",
    period: "Seed Packet",
    description: "High fiber strength and superior lint output, trusted choice for Madhya Pradesh cotton growers.",
    germination: "High Germination",
    rating: 4.9,
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NK2F1w1VKTL8JiLfsq8Qeq3mJe/uploaded-1797915673106-0qd9lpms.png?_wi=2"
  },
  {
    id: "ankur-bt-cotton",
    name: "Ankur Bt Cotton Seeds",
    category: "Cotton",
    price: 930,
    mrp: 1500,
    discount: "38% OFF",
    productId: "ID 64",
    period: "Seed Packet",
    description: "Heavy flushing Bt cotton hybrid variety engineered for robust growth and maximum boll weight.",
    germination: "High Germination",
    rating: 4.8,
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NK2F1w1VKTL8JiLfsq8Qeq3mJe/uploaded-1797915673108-b7gvwxkc.png?_wi=2"
  },
  {
    id: "rashi-hybrid-maize",
    name: "Rashi Hybrid Maize Seeds",
    category: "Maize",
    price: 930,
    mrp: 1500,
    discount: "38% OFF",
    productId: "ID 65",
    period: "Seed Pack",
    description: "Yellow corn hybrid with dense kernel fill, tight husk cover, and high grain density.",
    germination: "High Germination",
    rating: 4.9,
    imageSrc: "photo://rashi hybrid maize yellow corn harvest"
  },
  {
    id: "nuziveedu-hybrid-maize",
    name: "Nuziveedu Hybrid Maize Seeds",
    category: "Maize",
    price: 930,
    mrp: 1500,
    discount: "38% OFF",
    productId: "ID 66",
    period: "Seed Pack",
    description: "Drought-resilient yellow maize hybrid variety engineered for maximum cob length and high yield per acre.",
    germination: "High Germination",
    rating: 4.8,
    imageSrc: "photo://nuziveedu hybrid maize corn seeds harvest"
  },
  {
    id: "shna-watermelon-seeds",
    name: "SHNA Hybrid Watermelon Seeds",
    category: "Watermelon",
    price: 0,
    mrp: 0,
    discount: "",
    period: "Seed Pack",
    description: "Icebox watermelon hybrid with deep red sweet flesh, high Brix sweetness, and uniform fruits.",
    germination: "High Germination",
    rating: 4.9,
    imageSrc: "photo://watermelon seeds packet ripe fresh watermelon slice"
  }
];

const CATEGORIES = ["All", "Wheat", "Soybean", "Cotton", "Maize", "Chilli", "Watermelon"] as const;

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortBy, setSortBy] = useState<"popular" | "price-low" | "price-high">("popular");
  const { addToCart } = useCart();
  const [addedQuantities, setAddedQuantities] = useState<Record<string, number>>({});

  const filteredProducts = PRODUCTS.filter((p) => {
    const matchesCat = selectedCategory === "All" || p.category === selectedCategory;
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (p.productId && p.productId.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (p.sku && p.sku.toLowerCase().includes(searchQuery.toLowerCase()));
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
                Official seed varieties from Syngenta, Agrawal Biotech, Advanta, Rashi, Nuziveedu, Star Seeds, Ankur & Mahyco with guaranteed high germination rates.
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
                placeholder="Search Wheat, Chilli, Cotton, Maize, SKU..."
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
                  <div className="absolute top-4 left-4 z-10 flex flex-wrap gap-2 max-w-[85%]">
                    {product.isPopular && (
                      <span className="rounded-[calc(var(--radius)*0.5)] bg-secondary px-2.5 py-1 font-mono text-[11px] uppercase font-bold text-secondary-foreground shadow-sm">
                        ★ Popular
                      </span>
                    )}
                    <span className="rounded-[calc(var(--radius)*0.5)] bg-emerald-600 text-white px-2.5 py-1 font-mono text-[11px] uppercase font-bold shadow-sm">
                      {product.discount}
                    </span>
                    {product.productId && (
                      <span className="rounded-[calc(var(--radius)*0.5)] bg-card/90 border border-border text-foreground px-2 py-0.5 font-mono text-[10px] uppercase">
                        {product.productId}
                      </span>
                    )}
                  </div>

                  {/* Product Image */}
                  <div className="relative h-64 w-full overflow-hidden bg-card/50 flex items-center justify-center p-2">
                    <img
                      src={product.imageSrc}
                      alt={product.name}
                      className={`h-full w-full transition-transform duration-500 group-hover:scale-105 ${
                        product.imageSrc.includes("uploaded-") ? "object-contain p-2 drop-shadow-md" : "object-cover object-center"
                      }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
                  </div>

                  {/* Content */}
                  <div className="flex flex-1 flex-col justify-between p-6 space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-[length:var(--text-label)] font-mono uppercase text-accent-foreground">
                        <span>{product.category} • {product.period}</span>
                        {product.sku && <span className="text-muted-foreground text-[10px]">{product.sku}</span>}
                      </div>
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
                        <div className="space-y-0.5">
                          {product.price > 0 ? (
                            <div className="flex items-baseline gap-2">
                              <span className="text-2xl font-bold font-mono tracking-tight text-card-foreground">
                                ₹{product.price}
                              </span>
                              {product.mrp > 0 && (
                                <span className="text-sm font-mono line-through text-muted-foreground">
                                  ₹{product.mrp}
                                </span>
                              )}
                            </div>
                          ) : (
                            <span className="text-lg font-bold font-mono tracking-tight text-card-foreground">
                              Price on Request
                            </span>
                          )}
                          {product.discount && (
                            <p className="text-[11px] font-mono text-emerald-600 font-semibold">
                              {product.discount}
                            </p>
                          )}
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
                Speak directly with Jain Beej Bhandar seed experts to calculate optimal seed rate per acre based on soil type and crop variety.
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
