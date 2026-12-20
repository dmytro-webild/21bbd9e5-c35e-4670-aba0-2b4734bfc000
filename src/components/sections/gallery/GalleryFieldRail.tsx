import { Fragment } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import SpatialCardSlider from "@/components/showcase/SpatialCardSlider";
import { useKitMotion } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type FieldItem = {
  title?: string;
  readout?: string;
  imageSrc: string;
  imageAlt?: string;
};

export type GalleryFieldRailProps = {
  tag?: string;
  title?: string;
  items?: FieldItem[];
  ariaLabel?: string;
  className?: string;
};

const defaultItems: FieldItem[] = [
  { title: "Syngenta Wheat Seeds", readout: "₹1500 (25% OFF)", imageSrc: "https://img.b2bpic.net/free-photo/white-plate-grains-wheat-marble-space_114579-76373.jpg" },
  { title: "Agrawal Biotech Dhanras Wheat", readout: "₹2000 (20% OFF)", imageSrc: "https://img.b2bpic.net/free-photo/sunset-meadow-wildflowers-bloom-dusk-generated-by-ai_188544-24694.jpg" },
  { title: "Advanta Chilli Mirchi Seeds", readout: "₹2000 (20% OFF)", imageSrc: "https://img.b2bpic.net/free-photo/red-chili-pepper-sliced-with-garlic-pepper-ceramic-bowl-dried-red-chili-pepper-top-view_176474-679.jpg" },
  { title: "Rashi & Nuziveedu Bt Cotton", readout: "₹930 (38% OFF)", imageSrc: "https://img.b2bpic.net/free-photo/closeup-cotton-flowers-its-branch-isolated-pink-wall_181624-38079.jpg" },
  { title: "Star Seeds & Ankur Soybean", readout: "₹700 (30% OFF)", imageSrc: "https://img.b2bpic.net/free-photo/stunning-nature-landscape_23-2151922448.jpg" },
];

const GalleryFieldRail = ({
  tag = "In the field",
  title = "The Ground Truth Behind Every Number",
  items = defaultItems,
  ariaLabel,
  className,
}: GalleryFieldRailProps) => {
  const reduce = useReducedMotion() ?? false;
  const kit = useKitMotion();
  const words = title ? title.split(/\s+/).filter(Boolean) : [];

  const spatialItems = items.map((item) => ({
    title: item.title ?? "",
    readout: item.readout,
    imageSrc: item.imageSrc,
    imageAlt: item.imageAlt ?? item.title ?? "",
  }));

  return (
    <section
      aria-label={ariaLabel ?? title ?? tag ?? "Gallery"}
      data-scene
      className={cn("relative overflow-x-clip bg-background py-[var(--section-space)] text-foreground", className)}
    >
      <div className="mx-auto w-[var(--container)] mb-8 flex flex-col gap-[1.25rem]">
        {tag && (
          <motion.p
            initial={reduce ? false : { clipPath: "inset(0% 100% 0% 0%)" }}
            whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, ease: kit.ease }}
            className="w-fit whitespace-nowrap rounded-[calc(var(--radius)*0.5)] bg-accent px-[0.375rem] py-[0.25rem] font-mono text-[length:var(--text-label)] uppercase leading-none text-accent-foreground"
          >
            {tag}
          </motion.p>
        )}
        {title && (
          <h2 className="max-w-[18em] text-balance text-[length:var(--text-h1)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]">
            <div className="sr-only">{title}</div>
            <div aria-hidden="true" className="contents">
              {words.map((word, i) => (
                <Fragment key={i}>
                  <div className="-mb-[0.15em] inline-block overflow-hidden pb-[0.15em] align-bottom">
                    <motion.div
                      initial={reduce ? false : { y: "110%" }}
                      whileInView={{ y: "0%" }}
                      viewport={{ once: true }}
                      transition={{ duration: kit.base, ease: kit.ease, delay: 0.3 + i * 0.03 }}
                      className="inline-block"
                    >
                      {word}
                    </motion.div>
                  </div>
                  {i < words.length - 1 && " "}
                </Fragment>
              ))}
            </div>
          </h2>
        )}
      </div>

      <SpatialCardSlider items={spatialItems} ariaLabel={ariaLabel ?? title ?? "Gallery Ring"} />
    </section>
  );
};

export default GalleryFieldRail;
