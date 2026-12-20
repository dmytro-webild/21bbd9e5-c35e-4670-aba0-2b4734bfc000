import ScreenWellHero from "@/components/showcase/ScreenWellHero";
import CtaParticleRock from "@/components/sections/statement/CtaParticleRock";
import GalleryFieldRail from "@/components/sections/gallery/GalleryFieldRail";
import PricingReadoutPlans from "@/components/sections/pricing/PricingReadoutPlans";
import TeamTickCoverflow from "@/components/sections/team/TeamTickCoverflow";
import TestimonialCaseSlider from "@/components/sections/testimonial/TestimonialCaseSlider";
import ContactTickForm from "@/components/sections/contact/ContactTickForm";
import LoaderSignalDot from "@/components/loaders/LoaderSignalDot";

const PRODUCT_SCREENS = [
  "https://storage.googleapis.com/webild/users/user_3NK2F1w1VKTL8JiLfsq8Qeq3mJe/uploaded-1797659299379-ukykde13.png",
  "https://storage.googleapis.com/webild/users/user_3NK2F1w1VKTL8JiLfsq8Qeq3mJe/uploaded-1797659299381-qmk87ogk.png",
  "https://storage.googleapis.com/webild/users/user_3NK2F1w1VKTL8JiLfsq8Qeq3mJe/uploaded-1797659299383-ae28ta26.png",
  "https://storage.googleapis.com/webild/users/user_3NK2F1w1VKTL8JiLfsq8Qeq3mJe/uploaded-1797659299385-ba1iuoe8.png",
  "https://storage.googleapis.com/webild/users/user_3NK2F1w1VKTL8JiLfsq8Qeq3mJe/uploaded-1797659299386-tdlrvz73.png",
  "https://img.b2bpic.net/free-photo/beautiful-natural-landscape_23-2151839199.jpg",
  "https://img.b2bpic.net/free-photo/fluffy-cotton-plant-with-buds_23-2151104691.jpg",
  "https://img.b2bpic.net/free-photo/corn-grains-clay-plate-dark-wooden-table-top-view_176474-5893.jpg",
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
            href: "#pricing"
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
          description="Browse our curated selection of high-yield Soybean, Cotton, Maize, and Watermelon seed varieties tailored for Madhya Pradesh's soil."
          primaryButton={{
            text: "Explore Seed Catalogue",
            href: "#pricing"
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
              title: "Agrawal Biotech Soybean Seeds",
              readout: "30 kg Bag",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NK2F1w1VKTL8JiLfsq8Qeq3mJe/uploaded-1797659299379-ukykde13.png?_wi=1",
              imageAlt: "Agrawal Biotech Soybean Seeds 30kg bag"
            },
            {
              title: "Nuziveedu & Ankur Cotton Seeds",
              readout: "Bt Cotton",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NK2F1w1VKTL8JiLfsq8Qeq3mJe/uploaded-1797659299381-qmk87ogk.png?_wi=1",
              imageAlt: "Nuziveedu and Ankur Cotton Seeds packets"
            },
            {
              title: "Mahyco & Star Hybrid Maize Seeds",
              readout: "10 kg Pack",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NK2F1w1VKTL8JiLfsq8Qeq3mJe/uploaded-1797659299383-ae28ta26.png?_wi=1",
              imageAlt: "Mahyco and Star Hybrid Maize Seeds"
            },
            {
              title: "SHNA Watermelon Seeds",
              readout: "High Yield",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NK2F1w1VKTL8JiLfsq8Qeq3mJe/uploaded-1797659299385-ba1iuoe8.png?_wi=1",
              imageAlt: "SHNA Watermelon Seeds"
            },
            {
              title: "Khargone Seed Testing Plot",
              readout: "98% Sprout",
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-natural-landscape_23-2151839199.jpg?_wi=1",
              imageAlt: "Beautiful natural farmland landscape"
            },
            {
              title: "High Yield Cotton Field",
              readout: "Plot 04",
              imageSrc: "https://img.b2bpic.net/free-photo/fluffy-cotton-plant-with-buds_23-2151104691.jpg",
              imageAlt: "Fluffy cotton plant with buds"
            },
            {
              title: "Golden Wheat Crop Harvest",
              readout: "Plot 12",
              imageSrc: "https://img.b2bpic.net/free-photo/corn-grains-clay-plate-dark-wooden-table-top-view_176474-5893.jpg?_wi=1",
              imageAlt: "Golden grain harvest"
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
              name: "Agrawal Biotech Soybean",
              price: "₹3,500.00",
              period: "30 kg Bag",
              description: "High yield, disease resistant soybean seed variety for maximum yield.",
              features: [
                "High Yield & Superior Quality",
                "Disease Resistant Variety",
                "Suitable for MP Soil"
              ],
              button: {
                text: "Order Seed Pack",
                href: "/shop"
              }
            },
            {
              name: "Eagle Soybean Seeds",
              price: "₹3,500.00",
              period: "30 kg Bag",
              description: "Premium soybean seeds with better germination and strong growth.",
              features: [
                "Maximum Profit Yield",
                "Certified Seed Quality",
                "Grow Strong, Harvest More"
              ],
              button: {
                text: "Order Seed Pack",
                href: "/shop"
              }
            },
            {
              name: "Green Gold Soybean",
              price: "₹3,500.00",
              period: "30 kg Bag",
              description: "High yield soybean seeds for prosperous farming in Khargone region.",
              features: [
                "Greater Profit Potential",
                "Better Seed Quality",
                "Proven Germination Rate"
              ],
              button: {
                text: "Order Seed Pack",
                href: "/shop"
              }
            },
            {
              name: "Mahyco Hybrid Maize",
              price: "₹700.00",
              period: "per pack",
              description: "Robust hybrid maize variety engineered for high grain yields.",
              features: [
                "High Grain Density",
                "Disease & Pest Resistant",
                "Khargone Soil Suitable"
              ],
              button: {
                text: "Order Seed Pack",
                href: "/shop"
              }
            },
            {
              name: "Nuziveedu Cotton Seeds",
              price: "₹850.00",
              period: "per pack",
              description: "Trusted Bt cotton seeds for high fiber quality and superior yield.",
              features: [
                "High Fiber Quality",
                "Pest Resistant Hybrid",
                "Farmers' Favorite Brand"
              ],
              button: {
                text: "Order Seed Pack",
                href: "/shop"
              }
            },
            {
              name: "SHNA Watermelon Seeds",
              price: "₹1,400.00",
              period: "per pack",
              description: "High yield watermelon seeds producing sweet, crisp, high-value fruits.",
              features: [
                "High Fruit Weight & Sweetness",
                "Drought & Disease Tolerant",
                "Fast Market Readiness"
              ],
              button: {
                text: "Order Seed Pack",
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
              imageSrc: "https://img.b2bpic.net/free-photo/south-asian-agronomist-farmer-inspecting-corn-field-farm-agriculture-production-concept_627829-7343.jpg",
              imageAlt: "South asian agronomist farmer inspecting corn field farm Agriculture production concept"
            },
            {
              name: "Sunita Devi",
              role: "Agriculture Lead",
              imageSrc: "https://img.b2bpic.net/free-photo/medium-shot-man-holding-tablet_23-2149382232.jpg",
              imageAlt: "Medium shot man holding tablet"
            },
            {
              name: "Vijay Kumar",
              role: "Crop Consultant",
              imageSrc: "https://img.b2bpic.net/free-photo/farmer-standing-corn-field-inspecting-corn_181624-34704.jpg",
              imageAlt: "Farmer standing in corn field inspecting corn."
            },
            {
              name: "Lauren Hughes",
              role: "Agronomy Specialist",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-science-assistant-agricultural-officer-greenhouse-farm-research-melon_1150-10591.jpg",
              imageAlt: "Woman science Assistant, Agricultural Officer. in greenhouse farm research melon "
            },
            {
              name: "Owen Fletcher",
              role: "Seed Quality Auditor",
              imageSrc: "https://img.b2bpic.net/free-photo/young-woman-with-beautiful-blond-hair-gentle-smile-dressed-green-robe-with-belt-is-working-greenhouse_197531-12285.jpg",
              imageAlt: "Young woman with beautiful blond hair and gentle smile, dressed in green robe with belt is working in greenhouse"
            },
            {
              name: "Leah Reid",
              role: "Soil Health Advisor",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-white-laboratory-robe-examines-salad-cabbage-greenhouse-using-tablet_8353-7171.jpg",
              imageAlt: "Woman in white laboratory robe examines salad and cabbage in a greenhouse using a tablet"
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
              quote: "JBB seeds have consistently improved my yield year after year.",
              name: "Kishan L.",
              role: "Farmer",
              label: "Verified Buyer",
              imageSrc: "https://img.b2bpic.net/free-photo/image-wheat-field-with-blue-sky_661209-297.jpg",
              imageAlt: "Image of wheat field with blue sky",
              href: "#pricing"
            },
            {
              quote: "The service is outstanding. I trust JBB for all my farming needs.",
              name: "Arjun P.",
              role: "Customer",
              label: "Verified Buyer",
              imageSrc: "https://img.b2bpic.net/free-photo/arrangement-with-cotton-flowers-wooden-background_23-2148446588.jpg",
              imageAlt: "Arrangement with cotton flowers on wooden background",
              href: "#pricing"
            },
            {
              quote: "Genuine quality seeds that never disappoint. Highly recommended.",
              name: "Meera B.",
              role: "Farmer",
              label: "Verified Buyer",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-red-corn-kernels-table_23-2148283096.jpg",
              imageAlt: "Close-up red corn kernels on table",
              href: "#pricing"
            },
            {
              quote: "Been buying from Jain Beej Bhandar since decades.",
              name: "Suresh Y.",
              role: "Customer",
              label: "Verified Buyer",
              imageSrc: "https://img.b2bpic.net/free-photo/selective-focus-shot-group-green-sprouts-growing-out-from-soil_181624-30096.jpg",
              imageAlt: "Selective focus shot of a group of green sprouts growing out from the soil",
              href: "#pricing"
            },
            {
              quote: "The experts here really know their seeds. Great variety.",
              name: "Ramesh K.",
              role: "Farmer",
              label: "Verified Buyer",
              imageSrc: "https://img.b2bpic.net/free-photo/organic-honeydew-harvest-nature-garden_53876-31658.jpg",
              imageAlt: "Organic honeydew harvest nature garden",
              href: "#pricing"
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
