import HeroParticleIsland from "@/components/sections/hero/HeroParticleIsland";
import CtaParticleRock from "@/components/sections/statement/CtaParticleRock";
import GalleryFieldRail from "@/components/sections/gallery/GalleryFieldRail";
import PricingReadoutPlans from "@/components/sections/pricing/PricingReadoutPlans";
import TeamTickCoverflow from "@/components/sections/team/TeamTickCoverflow";
import TestimonialCaseSlider from "@/components/sections/testimonial/TestimonialCaseSlider";
import ContactTickForm from "@/components/sections/contact/ContactTickForm";
import LoaderSignalDot from "@/components/loaders/LoaderSignalDot";

export default function HomePage() {
  return (
    <>
      <LoaderSignalDot
        readout="EST. 1975 • KHARGONE"
        brand="JAIN BEEJ BHANDAR"
        introDelay={1.4}
      />

      <div id="hero" data-webild-section="HeroParticleIsland" data-webild-section-id="HeroParticleIsland-1" data-section="hero" data-scene>
        <HeroParticleIsland
          title="ROOTED IN TRUST. GROWING THE FUTURE."
          description="Since 1975, JBB has served agriculture with trusted seed brands and quality-focused selection."
          primaryButton={{
            text: "Explore Products",
            href: "#cta"
          }}
          readoutValue={1975}
          readoutUnit="EST."
          readoutCaption="Serving farmers in Khargone since 1975"
          scrollHint="Scroll to explore"
          introDelay={1.4}
        />
      </div>

      <div id="cta" data-webild-section="CtaParticleRock" data-webild-section-id="CtaParticleRock-1" data-section="cta">
        <CtaParticleRock
          title="Seeds for Every Season"
          description="Browse our curated selection of high-yield varieties tailored for Madhya Pradesh's soil."
          primaryButton={{
            text: "Explore Seeds",
            href: "#pricing"
          }}
          secondaryButton={{
            text: "Contact Us",
            href: "#contact"
          }}
        />
      </div>

      <div id="gallery" data-webild-section="GalleryFieldRail" data-webild-section-id="GalleryFieldRail-1" data-section="gallery" data-scene>
        <GalleryFieldRail
          tag="Field Testing"
          title="High Yield Results Across Madhya Pradesh"
          items={[
            {
              title: "Golden Wheat Crop",
              readout: "98% Purity",
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-natural-landscape_23-2151839199.jpg",
              imageAlt: "Beautiful natural landscape"
            },
            {
              title: "High Yield Cotton",
              readout: "Plot 04",
              imageSrc: "https://img.b2bpic.net/free-photo/fluffy-cotton-plant-with-buds_23-2151104691.jpg",
              imageAlt: "Fluffy cotton plant with buds"
            },
            {
              title: "Selected Hybrid Maize",
              readout: "95% Sprout",
              imageSrc: "https://img.b2bpic.net/free-photo/corn-grains-clay-plate-dark-wooden-table-top-view_176474-5893.jpg",
              imageAlt: "Corn and grains in a clay plate on a dark wooden table. top view."
            },
            {
              title: "Soybean Field Check",
              readout: "45 Quintals",
              imageSrc: "https://img.b2bpic.net/free-photo/high-angle-man-farm-with-tablet_23-2148579696.jpg",
              imageAlt: "High angle man at farm with tablet"
            },
            {
              title: "Healthy Shoot Growth",
              readout: "12 Days",
              imageSrc: "https://img.b2bpic.net/free-photo/closeup-sprouted-grains-cress-salad-grow-wet-linen-mat_127675-2487.jpg",
              imageAlt: "Closeup of sprouted grains cress salad grow on wet linen mat."
            },
            {
              title: "Greenhouse Melon Crop",
              readout: "pH 6.5 Soil",
              imageSrc: "https://img.b2bpic.net/free-photo/high-view-leaves-greenhouse_23-2148585743.jpg",
              imageAlt: "High view leaves in greenhouse"
            },
            {
              title: "Khargone Harvest Season",
              readout: "Plot 12",
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-woman-enjoying-barley-fields_1150-8129.jpg",
              imageAlt: "Beautiful woman enjoying in barley fields."
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingReadoutPlans" data-webild-section-id="PricingReadoutPlans-1" data-section="pricing">
        <PricingReadoutPlans
          tag="Seed Pricing"
          title="Certified Seed Varieties for Khargone Farmers"
          items={[
            {
              name: "Mahyco Maize",
              price: "₹ 700.00",
              period: "per pack",
              description: "Robust maize variety for high grain yields.",
              features: [
                "Robust maize variety",
                "High germination yield",
                "Khargone soil suitable"
              ],
              button: {
                text: "Order Seed Pack",
                href: "#contact"
              }
            },
            {
              name: "Syngenta Wheat",
              price: "₹1,500.00",
              period: "per pack",
              description: "Premium 20kg wheat pack for healthy crop growth.",
              features: [
                "Premium 20kg wheat pack",
                "High disease resistance",
                "Trusted brand selection"
              ],
              button: {
                text: "Order Seed Pack",
                href: "#contact"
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
