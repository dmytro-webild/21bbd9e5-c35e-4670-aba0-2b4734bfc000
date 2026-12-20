import { Fragment, useEffect, useRef } from "react";
import { animate, motion, useInView, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import HorizontalScrollSection from "@/components/animation/HorizontalScrollSection";
import ImageScrollParallax from "@/components/animation/ImageScrollParallax";
import CornerTicks from "@/components/kit/CornerTicks";
import { useKitMotion } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type FieldItem = {
  title?: string;
  readout?: string;
  imageSrc: string;
  imageAlt?: string;
};

type GalleryFieldRailProps = {
  tag?: string;
  title?: string;
  items?: FieldItem[];
  ariaLabel?: string;
  className?: string;
};

const defaultItems: FieldItem[] = [
  { title: "Agrawal Biotech Soybean", readout: "30 kg Bag", imageSrc: "https://img.b2bpic.net/free-photo/green-meadow-meanders-into-wheat-field-horizon-generated-by-ai_188544-36101.jpg" },
  { title: "Bt Cotton Seed Varieties", readout: "High Yield", imageSrc: "https://img.b2bpic.net/free-photo/sunset-meadow-wildflowers-bloom-dusk-generated-by-ai_188544-24694.jpg" },
  { title: "Mahyco Hybrid Maize", readout: "10 kg Pack", imageSrc: "https://img.b2bpic.net/free-photo/horizontal-shot-wheat-spike-field-time-sunset-breathtaking-clouds_181624-5561.jpg?_wi=2" },
  { title: "Watermelon Seed Varieties", readout: "Brix Sweetness", imageSrc: "https://img.b2bpic.net/free-photo/close-up-watemelon-s-slice-stones_171337-12424.jpg" },
  { title: "Khargone Sharbati Wheat", readout: "98% Germination", imageSrc: "https://img.b2bpic.net/free-photo/stunning-nature-landscape_23-2151922448.jpg" },
];

const SHAPES = [
  "h-[min(44svh,25rem)] w-[18rem] sm:w-[22rem] aspect-[3/4]",
  "h-[min(44svh,25rem)] w-[18rem] sm:w-[22rem] aspect-[3/4]",
  "h-[min(44svh,25rem)] w-[18rem] sm:w-[22rem] aspect-[3/4]",
  "h-[min(44svh,25rem)] w-[18rem] sm:w-[22rem] aspect-[3/4]",
];

const Readout = ({ text, play, delay }: { text: string; play: boolean; delay: number }) => {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const node = ref.current;
    const match = text.match(/^(-?)(\d+(?:\.\d+)?)(.*)$/);
    if (!node || !match || !play) return;
    const [, sign, number, unit] = match;
    const target = Number(number);
    const decimals = number.includes(".") ? number.split(".")[1].length : 0;
    const controls = animate(0, target, {
      duration: 0.9,
      delay,
      ease: [0.19, 1, 0.22, 1],
      onUpdate: (value) => {
        node.textContent = `${sign}${value.toFixed(decimals)}${unit}`;
      },
    });
    return () => controls.stop();
  }, [play, text, delay]);

  return (
    <p ref={ref} className="whitespace-nowrap font-mono text-[length:var(--text-label)] uppercase leading-none tabular-nums text-accent-foreground">
      {text}
    </p>
  );
};

const FieldTile = ({ item, index }: { item: FieldItem; index: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const on = Boolean(reduce) || inView;
  const isUploadedScreenshot = item.imageSrc.includes("uploaded-");

  return (
    <div ref={ref} className={cn("relative shrink-0 my-4", SHAPES[index % SHAPES.length])}>
      <CornerTicks show={on} delay={index * 0.08} className="-m-[0.625rem]" />
      <div className="kit-card relative h-full w-full overflow-hidden rounded-[var(--radius-card)] border border-border/60 shadow-md group">
        <motion.div
          initial={reduce ? false : { scale: 1.06 }}
          animate={on ? { scale: 1 } : undefined}
          transition={{ duration: kit.slow, ease: kit.ease, delay: 0.25 }}
          className="absolute inset-0 overflow-hidden"
        >
          {isUploadedScreenshot ? (
            <div className="relative h-full w-full overflow-hidden bg-muted">
              <img
                src={item.imageSrc}
                alt={item.imageAlt ?? item.title ?? ""}
                className="h-[125%] w-full object-cover object-bottom transition-transform duration-500 group-hover:scale-105"
                style={{ transform: "translateY(-12%) scale(1.15)", transformOrigin: "bottom center" }}
              />
            </div>
          ) : (
            <ImageScrollParallax imageSrc={item.imageSrc} imageAlt={item.imageAlt ?? item.title ?? ""} strength={0.1} className="aspect-auto h-full rounded-none" />
          )}
        </motion.div>

        {/* Gradient backdrop overlay for text clarity */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

        {/* Card Title & Tag Badges */}
        <div className="absolute inset-x-0 bottom-0 p-5 space-y-2 z-10">
          {item.title && (
            <h3 className="font-heading text-white text-base sm:text-lg font-medium leading-snug drop-shadow-sm">
              {item.title}
            </h3>
          )}
          {item.readout && (
            <div className="inline-block rounded-[calc(var(--radius)*0.5)] bg-accent px-[0.375rem] py-[0.25rem] shadow-sm">
              <Readout text={item.readout} play={on && !reduce} delay={0.4} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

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

  const header = (
    <div className="flex flex-col gap-[1.25rem]">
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
        <h2 className="max-w-[14em] text-balance text-[length:var(--text-h1)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]">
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
  );

  return (
    <section aria-label={ariaLabel ?? title ?? tag ?? "Gallery"} data-scene className={cn("relative overflow-x-clip bg-background py-[var(--section-space)] text-foreground", className)}>
      <HorizontalScrollSection
        compact
        progress={false}
        header={header}
        headerClassName="w-[var(--container)] max-w-none px-0"
        trackClassName="items-center gap-[clamp(1.5rem,3vw,3rem)] px-[calc((100vw-var(--container))/2+0.75rem)] py-[4svh]"
      >
        {items.map((item, index) => (
          <FieldTile key={index} item={item} index={index} />
        ))}
      </HorizontalScrollSection>
    </section>
  );
};

export default GalleryFieldRail;

