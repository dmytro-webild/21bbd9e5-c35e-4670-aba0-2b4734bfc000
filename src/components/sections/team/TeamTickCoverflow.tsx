import { Fragment, useEffect, useRef, useState, type PointerEvent } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import CornerTicks from "@/components/kit/CornerTicks";
import CoverflowTeam from "@/components/library/scenes/team/CoverflowTeam";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Member = { name: string; role?: string; imageSrc: string; imageAlt?: string };

type TeamTickCoverflowProps = {
  tag?: string;
  title?: string;
  items?: Member[];
  ariaLabel?: string;
  className?: string;
};

const photo = (id: number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&w=900`;

const defaultItems: Member[] = [
  { name: "Elena Hart", role: "Head of soil science", imageSrc: photo(1036623) },
  { name: "Caleb Moore", role: "Field engineer", imageSrc: photo(220453) },
  { name: "Anika Shah", role: "Carbon analyst", imageSrc: photo(7006690) },
  { name: "Rafael Ortiz", role: "Sensor lead", imageSrc: photo(6605421) },
  { name: "Ines Walker", role: "Land partnerships", imageSrc: photo(5737830) },
];

const Arrow = ({ flip }: { flip?: boolean }) => (
  <svg aria-hidden="true" viewBox="0 0 16 16" className={cn("size-[1rem]", flip && "rotate-180")} fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" />
  </svg>
);

const TeamTickCoverflow = ({ tag = "Our team", title = "Field Scientists, Engineers and Land People", items = defaultItems, ariaLabel, className }: TeamTickCoverflowProps) => {
  const reduce = useReducedMotion() ?? false;
  const kit = useKitMotion();
  const list = items.slice(0, 12);
  const count = list.length;
  const loop = count > 2;
  const [active, setActive] = useState(0);
  const index = useMotionValue(0);
  const spring = useSpring(index, { stiffness: 120, damping: 22, mass: 0.8 });
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const flow = useTransform([spring, scrollYProgress], ([v, p]: number[]) => {
    const at = v + (reduce ? 0 : (p - 0.5) * 0.6);
    return loop ? at : count > 1 ? at / (count - 1) : 0.5;
  });
  const drag = useRef<number | null>(null);
  const words = title ? title.split(/\s+/) : [];

  useEffect(() => {
    index.set(active);
  }, [active, index]);

  if (!count) return null;

  const shown = ((active % count) + count) % count;
  const go = (dir: number) => setActive((a) => (loop ? a + dir : Math.min(count - 1, Math.max(0, a + dir))));

  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    const start = drag.current;
    drag.current = null;
    if (start === null) return;
    const dx = e.clientX - start;
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
  };

  const cards = list.map((item, i) => ({
    imageSrc: item.imageSrc,
    imageAlt: item.imageAlt ?? item.name,
    caption: (
      <div className="pointer-events-none absolute inset-0">
        <div className={cn("absolute inset-x-0 bottom-0 flex flex-col gap-[0.375rem] bg-gradient-to-t from-black/85 via-black/50 to-transparent px-[clamp(1rem,2vw,2rem)] pb-[clamp(1rem,2vw,1.75rem)] pt-[4rem] text-white transition-opacity duration-300", i === shown ? "pointer-events-auto opacity-100" : "opacity-0")}>
          <h3 className="text-balance text-[length:var(--text-body-lg)] font-medium leading-[1.05] tracking-[-0.03em] [overflow-wrap:anywhere]">{item.name}</h3>
          {item.role && <p className="font-mono text-[length:var(--text-label)] uppercase leading-[1.3] text-white/80">{item.role}</p>}
        </div>
      </div>
    ),
  }));

  return (
    <section ref={sectionRef} aria-label={ariaLabel ?? title ?? tag ?? "Team"} className={cn("relative overflow-x-clip bg-background py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        <div className="flex flex-col gap-[1.5rem] lg:flex-row lg:items-end lg:justify-between lg:gap-[3rem]">
          <div className="flex min-w-0 flex-col gap-[1.25rem]">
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
              <h2 className="max-w-[15em] text-balance text-[length:var(--text-h1)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]">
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
          {count > 1 && (
            <div className="flex shrink-0 justify-end gap-[0.5rem]">
              <button type="button" aria-label="Previous person" onClick={() => go(-1)} className="grid size-[2.5rem] place-items-center rounded-full border border-foreground text-foreground transition-colors duration-300 hover:bg-foreground hover:text-background">
                <Arrow flip />
              </button>
              <button type="button" aria-label="Next person" onClick={() => go(1)} className="grid size-[2.5rem] place-items-center rounded-full border border-foreground text-foreground transition-colors duration-300 hover:bg-foreground hover:text-background">
                <Arrow />
              </button>
            </div>
          )}
        </div>
      </div>

      <motion.div
        initial={reduce ? false : "hide"}
        whileInView="show"
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        onPointerDown={(e) => (drag.current = e.clientX)}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (drag.current = null)}
        className="relative mt-[clamp(1.5rem,3vw,3rem)] w-full cursor-grab touch-pan-y select-none active:cursor-grabbing"
      >
        <motion.div variants={{ hide: { opacity: 0, y: 48 }, show: { opacity: 1, y: 0, transition: { duration: kit.slow, ease: kit.ease } } }}>
          <CoverflowTeam
            angle={38}
            items={cards}
            flowProgress={flow}
            flowStep={64}
            flowLoop={loop}
            flowOnReducedMotion
            className="h-[clamp(25rem,110vw,32rem)] lg:h-[clamp(32rem,46vw,42rem)]"
            stageClassName="aspect-[3/4] h-[86%]"
            cardClassName="rounded-[var(--radius-image)] bg-secondary"
            imageFrameClassName="rounded-none"
          />
        </motion.div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="relative aspect-[3/4] h-[86%]">
            <div className="absolute -inset-[0.75rem]">
              <CornerTicks key={shown} delay={0.15} />
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default TeamTickCoverflow;
