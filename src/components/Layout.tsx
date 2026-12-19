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
              name: "Categories",
              href: "#cta"
            },
            {
              name: "Products",
              href: "#pricing"
            },
            {
              name: "Our Farmers",
              href: "#team"
            },
            {
              name: "Reviews",
              href: "#testimonial"
            }
          ]}
          primaryButton={{
            text: "Contact Us",
            href: "#contact"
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
                  text: "Home",
                  href: "#hero"
                },
                {
                  text: "Our Legacy",
                  href: "#team"
                },
                {
                  text: "Farmer Reviews",
                  href: "#testimonial"
                }
              ]
            },
            {
              title: "Seed Catalogue",
              links: [
                {
                  text: "Syngenta Wheat Seeds",
                  href: "#pricing"
                },
                {
                  text: "Mahyco Maize Seeds",
                  href: "#pricing"
                },
                {
                  text: "Crop Showcase",
                  href: "#gallery"
                }
              ]
            },
            {
              title: "Get in Touch",
              links: [
                {
                  text: "Contact Us",
                  href: "#contact"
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
                  text: "Seasonal Offers",
                  href: "#cta"
                }
              ]
            }
          ]}
          copyright="© 1975-2026 Jain Beej Bhandar. All rights reserved."
          backToTop="Back to top"
          imageSrc="https://img.b2bpic.net/free-photo/horizontal-shot-wheat-spike-field-time-sunset-breathtaking-clouds_181624-5561.jpg"
          imageAlt="Golden wheat crop at sunset in Khargone farmland"
          ariaLabel="Site footer"
        />
      </footer>
    </div>
  );
}
