import { Outlet } from "react-router-dom";
import NavbarHudBar from "@/components/navbars/NavbarHudBar";
import FooterFieldWordmark from "@/components/sections/footer/FooterFieldWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-particles="earth" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarHudBar
          brand="JAIN BEEJ BHANDAR"
          navItems={[
            {
              name: "Home",
              href: "/"
            },
            {
              name: "Categories",
              href: "/#gallery"
            },
            {
              name: "Products",
              href: "/#pricing"
            },
            {
              name: "Our Farmers",
              href: "/#team"
            },
            {
              name: "Farmer Reviews",
              href: "/#testimonial"
            },
            {
              name: "Seed Store",
              href: "/shop"
            },
            {
              name: "Cart",
              href: "/cart"
            },
            {
              name: "Farmer Account",
              href: "/account"
            }
          ]}
          primaryButton={{
            text: "Contact Us",
            href: "/#contact"
          }}
        />
      </header>
      <main className="flex-grow" data-particles="earth" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterFieldWordmark
          brand="JAIN BEEJ BHANDAR"
          offices={[
            "451001, Khargone, Madhya Pradesh"
          ]}
          columns={[
            {
              title: "Store & Legacy",
              links: [
                {
                  text: "Our Legacy",
                  href: "/#cta"
                },
                {
                  text: "Crop Showcase",
                  href: "/#gallery"
                },
                {
                  text: "Seasonal Offers",
                  href: "/#pricing"
                },
                {
                  text: "Seed Store Catalogue",
                  href: "/shop"
                },
                {
                  text: "My Shopping Cart",
                  href: "/cart"
                },
                {
                  text: "Checkout",
                  href: "/checkout"
                },
                {
                  text: "Farmer Account Dashboard",
                  href: "/account"
                }
              ]
            },
            {
              title: "Seed Catalogue",
              links: [
                {
                  text: "Syngenta Wheat (20 kg)",
                  href: "/shop"
                },
                {
                  text: "Agrawal Dhanras Wheat (40 kg)",
                  href: "/shop"
                },
                {
                  text: "Advanta Chilli Mirchi Seeds",
                  href: "/shop"
                },
                {
                  text: "Rashi & Nuziveedu Bt Cotton",
                  href: "/shop"
                },
                {
                  text: "Star Seeds, Ankur & Mahyco",
                  href: "/shop"
                }
              ]
            },
            {
              title: "Get in Touch",
              links: [
                {
                  text: "Contact Us",
                  href: "/#contact"
                },
                {
                  text: "Call +917000703075",
                  href: "tel:+917000703075"
                }
              ]
            },
            {
              title: "Customer Care",
              links: [
                {
                  text: "Email Support",
                  href: "mailto:tirthjain2313@gmail.com"
                },
                {
                  text: "Khargone Store Location",
                  href: "/#contact"
                }
              ]
            }
          ]}
          copyright="© 1975-2026 Jain Beej Bhandar. All rights reserved."
          backToTop="Back to top"
          imageSrc="https://img.b2bpic.net/free-photo/horizontal-shot-wheat-spike-field-time-sunset-breathtaking-clouds_181624-5561.jpg?_wi=1"
          imageAlt="Golden wheat crop at sunset in Khargone farmland"
          ariaLabel="Site footer"
        />
      </footer>
    </div>
  );
}
