import ScreenWellHero from "@/components/showcase/ScreenWellHero";
import CtaParticleRock from "@/components/sections/statement/CtaParticleRock";
import GalleryFieldRail from "@/components/sections/gallery/GalleryFieldRail";
import PricingReadoutPlans from "@/components/sections/pricing/PricingReadoutPlans";
import TeamTickCoverflow from "@/components/sections/team/TeamTickCoverflow";
import TestimonialCaseSlider from "@/components/sections/testimonial/TestimonialCaseSlider";
import ContactTickForm from "@/components/sections/contact/ContactTickForm";
import LoaderSignalDot from "@/components/loaders/LoaderSignalDot";

const PRODUCT_SCREENS = [
  "https://img.b2bpic.net/free-photo/man-room-with-solid-fuel-boiler-working-biofuel-economical-heating_169016-14792.jpg",
  "https://img.b2bpic.net/free-photo/sandbags-stacked-top-each-other_181624-7712.jpg",
  "https://img.b2bpic.net/free-photo/close-up-red-peppers_1122-1396.jpg",
  "https://img.b2bpic.net/free-photo/soybean-seeds-wooden-floor-hemp-sacks-food-nutrition-concept_1150-26311.jpg",
  "https://img.b2bpic.net/free-photo/beautiful-natural-landscape_23-2151839199.jpg?_wi=1",
  "https://img.b2bpic.net/free-photo/green-cornfield-clear-blue-sky_181624-5861.jpg",
  "https://img.b2bpic.net/free-photo/corn-background_93675-129219.jpg",
  "https://img.b2bpic.net/free-photo/slices-juicy-tasty-watermelon-white-plate_2829-19991.jpg",
];

export default function HomePage() {
  return (
    <>
      <LoaderSignalDot
        readout="EST. 1975 • KHARGONE"
        brand="JAIN BEEJ BHANDAR"
        introDelay={1.4}
      />

      <div id="hero" data-webild-section="ScreenWellHero" data-webild-section-id="ScreenWellHero-1" data-section="hero" data-scene>
        <ScreenWellHero
          screens={PRODUCT_SCREENS}
          title="ROOTED IN TRUST. GROWING THE FUTURE."
          description="Since 1975, JBB has served agriculture in Khargone with certified seed brands, high-yield selection, and trusted field advice."
          readoutCaption="JBB SINCE 1975 • KHARGONE, MADHYA PRADESH"
          primaryButton={{
            text: "Explore Products",
            href: "/shop"
          }}
          secondaryButton={{
            text: "Discover Our Legacy",
            href: "#cta"
          }}
          length={2.5}
        />
      </div>

      <div id="cta" data-webild-section="CtaParticleRock" data-webild-section-id="CtaParticleRock-1" data-section="cta">
        <CtaParticleRock
          title="Certified Seeds for Every Season"
          description="Browse our curated selection of high-yield Wheat, Chilli, Soybean, Cotton, Maize, and Watermelon seed varieties tailored for Madhya Pradesh's soil."
          primaryButton={{
            text: "Explore Seed Catalogue",
            href: "/shop"
          }}
          secondaryButton={{
            text: "Contact Our Team",
            href: "#contact"
          }}
        />
      </div>

      <div id="gallery" data-webild-section="GalleryFieldRail" data-webild-section-id="GalleryFieldRail-1" data-section="gallery" data-scene>
        <GalleryFieldRail
          tag="Product Showcase"
          title="Our Premium Seed Varieties & Field Results"
          items={[
            {
              title: "Syngenta Wheat Seeds (20 kg)",
              readout: "₹1500 (25% OFF)",
              imageSrc: "https://img.b2bpic.net/free-photo/barley-grains-out-bowl-marble-surface-with-bread-slices_114579-47865.jpg",
              imageAlt: "Barley grains out of bowl on marble surface with bread slices"
            },
            {
              title: "Agrawal Biotech Dhanras Wheat",
              readout: "₹2000 (20% OFF)",
              imageSrc: "https://img.b2bpic.net/free-photo/tractor-trailer-full-wheat-seeds-field_342744-561.jpg",
              imageAlt: "Tractor trailer full of wheat seeds in the field"
            },
            {
              title: "Advanta Chilli Mirchi Seeds",
              readout: "₹2000 (20% OFF)",
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-red-green-peppers-hot-peppers-wooden-box-red-white-checkered-tablecloth-notebook-red-pencil-woman-hand-nude-background_140725-139480.jpg",
              imageAlt: "Front view red and green peppers hot peppers in wooden box red white checkered tablecloth notebook red pencil in woman h"
            },
            {
              title: "Star Seeds & Ankur Soybean",
              readout: "₹700 (30% OFF)",
              imageSrc: "https://img.b2bpic.net/free-photo/soy-sauce-soy-bean-wooden-table_1150-13494.jpg",
              imageAlt: "Soy sauce and soy bean on wooden table."
            },
            {
              title: "Rashi & Nuziveedu Bt Cotton",
              readout: "₹930 (38% OFF)",
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-natural-landscape_23-2151839199.jpg?_wi=1",
              imageAlt: "rashi bt cotton seeds packet raw cotton boll"
            },
            {
              title: "Rashi & Nuziveedu Hybrid Maize",
              readout: "₹930 (38% OFF)",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-yellow-corns-raw-with-green-leaves-white-desk-food-meal-color-corn_140725-25203.jpg",
              imageAlt: "A top view yellow corns raw with green leaves on white desk, food meal color corn"
            },
            {
              title: "SHNA Hybrid Watermelon",
              readout: "High Yield Hybrid",
              imageSrc: "https://img.b2bpic.net/free-photo/tropical-fruits-composition_23-2151603837.jpg",
              imageAlt: "Tropical fruits composition"
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingReadoutPlans" data-webild-section-id="PricingReadoutPlans-1" data-section="pricing">
        <PricingReadoutPlans
          tag="Seed Store"
          title="Certified High-Yield Seed Catalogue"
          items={[
            {
              name: "Syngenta Wheat (20 kg)",
              price: "₹1500",
              period: "MRP ₹2000 (25% OFF)",
              description: "Product ID 133. Certified Syngenta wheat seeds with 98%+ germination rate.",
              features: [
                "25% OFF • Saves ₹500",
                "Product ID 133 • 20 kg Bag",
                "98%+ Germination Rate"
              ],
              button: {
                text: "Order Wheat Seeds",
                href: "/shop"
              }
            },
            {
              name: "Agrawal Dhanras Wheat (40 kg)",
              price: "₹2000",
              period: "MRP ₹2500 (20% OFF)",
              description: "Agrawal Biotech Dhanras golden wheat with high tillering and chapati quality.",
              features: [
                "20% OFF • Saves ₹500",
                "40 kg Bag • Premium Luster",
                "Disease & Drought Tolerant"
              ],
              button: {
                text: "Order Wheat Seeds",
                href: "/shop"
              }
            },
            {
              name: "Advanta Chilli Mirchi Seeds",
              price: "₹2000",
              period: "MRP ₹2500 (20% OFF)",
              description: "Product ID 51 • SKU JBB-ADV-MIR-001. High pungency red chilli seeds.",
              features: [
                "20% OFF",
                "WooCommerce ID 51 • SKU JBB-ADV-MIR-001",
                "Heavy Flushing & High Market Price"
              ],
              button: {
                text: "Order Chilli Seeds",
                href: "/shop"
              }
            },
            {
              name: "Star Seeds / Ankur / Mahyco",
              price: "₹700",
              period: "MRP ₹1000 (30% OFF)",
              description: "Certified Soybean & Hybrid seeds from Star Seeds, Ankur, and Mahyco.",
              features: [
                "30% OFF",
                "Certified Seed Brands",
                "Tested for MP Soil"
              ],
              button: {
                text: "Order Seed Pack",
                href: "/shop"
              }
            },
            {
              name: "Rashi / Nuziveedu / Ankur",
              price: "₹930",
              period: "MRP ₹1500 (38% OFF)",
              description: "Bt Cotton & Hybrid Maize seeds (WooCommerce IDs 62-66, Category 20).",
              features: [
                "38% OFF",
                "WooCommerce IDs 62-66",
                "High Boll Weight & Fiber Strength"
              ],
              button: {
                text: "Order Seed Pack",
                href: "/shop"
              }
            },
            {
              name: "SHNA Hybrid Watermelon",
              price: "Inquire",
              period: "High-Yield Variety",
              description: "Deep red sweet flesh watermelon hybrid seeds with high Brix rating.",
              features: [
                "Deep Red Sweet Flesh",
                "Brix Sweetness & Long Shelf Life",
                "Fast Market Readiness"
              ],
              button: {
                text: "Order Watermelon Seeds",
                href: "/shop"
              }
            }
          ]}
        />
      </div>

      <div id="team" data-webild-section="TeamTickCoverflow" data-webild-section-id="TeamTickCoverflow-1" data-section="team">
        <TeamTickCoverflow
          tag="Our Community"
          title="GROWING WITH THE PEOPLE WHO GROW OUR FUTURE"
          items={[
            {
              name: "Rajesh Singh",
              role: "Progressive Farmer",
              imageSrc: "https://img.b2bpic.net/free-photo/young-farmer-taking-care-his-business_329181-15943.jpg",
              imageAlt: "Young farmer taking care of his business"
            },
            {
              name: "Sunita Devi",
              role: "Agriculture Lead",
              imageSrc: "https://img.b2bpic.net/free-photo/aged-farmer-with-smartphone-hands-standing-greenhouse_7502-8040.jpg",
              imageAlt: "Aged farmer with smartphone in hands standing at greenhouse"
            },
            {
              name: "Vijay Kumar",
              role: "Crop Consultant",
              imageSrc: "photo://farmer standing in corn field inspecting corn",
              imageAlt: "Farmer standing in corn field inspecting corn."
            },
            {
              name: "Deepak Patidar",
              role: "Agronomy Specialist",
              imageSrc: "photo://indian agronomy specialist in greenhouse research",
              imageAlt: "Agronomy Specialist inspecting crop growth"
            },
            {
              name: "Rameshwar Patidar",
              role: "Seed Quality Auditor",
              imageSrc: "photo://seed quality auditor examining seed germination",
              imageAlt: "Seed Quality Auditor examining seed germination"
            },
            {
              name: "Anita Verma",
              role: "Soil Health Advisor",
              imageSrc: "photo://agricultural officer examining soil and crop health",
              imageAlt: "Agricultural Officer examining soil and crop health"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialCaseSlider" data-webild-section-id="TestimonialCaseSlider-1" data-section="testimonial">
        <TestimonialCaseSlider
          tag="Trusted by Farmers"
          title="⭐ Customer Reviews"
          items={[
            {
              quote: "Syngenta Wheat and Agrawal Dhanras seeds from JBB gave me exceptional yield in Khargone.",
              name: "Kishan L.",
              role: "Wheat Farmer",
              label: "Verified Buyer",
              imageSrc: "photo://golden wheat field harvest sun",
              imageAlt: "Golden wheat field harvest sun",
              href: "/shop"
            },
            {
              quote: "Rashi Bt Cotton and Advanta Mirchi seeds gave outstanding germination and disease resistance.",
              name: "Arjun P.",
              role: "Cotton & Chilli Farmer",
              label: "Verified Buyer",
              imageSrc: "photo://ripe red chilli peppers field",
              imageAlt: "Ripe red chilli peppers field",
              href: "/shop"
            },
            {
              quote: "Genuine quality seeds that never disappoint. Star Seeds and Mahyco delivered high pod count.",
              name: "Meera B.",
              role: "Soybean Farmer",
              label: "Verified Buyer",
              imageSrc: "photo://green soybean field lush",
              imageAlt: "Green soybean field lush",
              href: "/shop"
            },
            {
              quote: "Been buying from Jain Beej Bhandar since 1975. Best prices and official brand warranty.",
              name: "Suresh Y.",
              role: "Progressive Farmer",
              label: "Verified Buyer",
              imageSrc: "photo://healthy green crop sprouts soil",
              imageAlt: "Healthy green crop sprouts soil",
              href: "/shop"
            },
            {
              quote: "The seed experts here really know their crop varieties. Fast delivery and reliable quality.",
              name: "Ramesh K.",
              role: "Watermelon & Maize Farmer",
              label: "Verified Buyer",
              imageSrc: "photo://ripe fresh watermelon harvest field",
              imageAlt: "Ripe fresh watermelon harvest field",
              href: "/shop"
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactTickForm" data-webild-section-id="ContactTickForm-1" data-section="contact">
        <ContactTickForm
          title="Contact Jain Beej Bhandar"
          submitText="Send Message"
          successText="Thank you. Our seed experts will assist you shortly."
          readout="Khargone MP 451001"
          sendingText="Sending..."
          errorText="Unable to send. Please try again."
          labels={{
            name: "Full Name",
            email: "Email Address",
            company: "Location or Village",
            message: "Required Seeds & Quantity"
          }}
        />
      </div>
    </>
  );
}
