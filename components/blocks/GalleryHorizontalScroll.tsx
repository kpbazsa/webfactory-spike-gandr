"use client";

import type { BlockHeadlineProps } from "./blockHeadlineProps";
import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState, useLayoutEffect } from "react";
import { isLight } from "@/lib/colorUtils";

type GalleryHorizontalScrollProps = {
  images?: string[];
  primaryColor: string;
  backgroundColor: string;
  accentColor: string;
} & BlockHeadlineProps;

const DEFAULT_PRIMARY = "#a78bfa";

function GalleryImage({ src, primaryColor }: { src: string; primaryColor: string; }) {
  return (
    <motion.div
      className="relative shrink-0 overflow-hidden rounded-3xl border border-white/10 bg-zinc-900/50 shadow-lg backdrop-blur-sm"
      whileHover={{
        boxShadow: `0 0 0 1px ${primaryColor}30, 0 0 40px ${primaryColor}25`,
        transition: { duration: 0.3 },
      }}
    >
      <div className="aspect-[3/4] min-w-[280px] overflow-hidden md:min-w-[320px]">
        <motion.img src={src} alt="" className="h-full w-full object-cover" whileHover={{ scale: 1.06 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] as unknown as any }} />
      </div>
    </motion.div>
  );
}

export default function GalleryHorizontalScroll({
  images = [],
  primaryColor,
  backgroundColor,
  sectionBackground,
  accentColor,
}: GalleryHorizontalScrollProps) {
  const targetRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const [maxTranslateX, setMaxTranslateX] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  const sectionBg = sectionBackground ?? backgroundColor;

  const bgIsLight = isLight(sectionBg);

  // Render from the `images` prop only — no in-component placeholder content.
  // filter(Boolean) drops empty slots: build20 writes "" for any array
  // position the media pipeline couldn't fill (stock timeout / under-fill),
  // and "" would otherwise render a broken <img src="">.
  const displayImages = images.filter(Boolean);

  // Detect mobile to switch to native scroll
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"],
  });

  useLayoutEffect(() => {
    if (!rowRef.current) return;
    const rowWidth = rowRef.current.scrollWidth;
    const viewportWidth = window.innerWidth;
    setMaxTranslateX(Math.max(0, rowWidth - viewportWidth));
  }, [displayImages.length]);

  const x = useTransform(scrollYProgress, [0, 1], [0, -maxTranslateX]);

  // No real images resolved → render nothing (collapses the 300vh sticky
  // scaffold instead of showing an empty/broken gallery). Placed after all
  // hooks to respect rules-of-hooks.
  if (displayImages.length === 0) return null;

  // Mobile: native horizontal scroll with snap
  if (isMobile) {
    return (
      <div className={`w-full py-8`} style={{ backgroundColor: sectionBg }}>
        <div
          className="flex gap-4 overflow-x-auto scroll-smooth px-4 pb-4 snap-x snap-mandatory"
          style={{ WebkitOverflowScrolling: "touch" } as React.CSSProperties}
        >
          {displayImages.map((url, i) => (
            <div key={`${url}-${i}`} className="snap-start shrink-0">
              <GalleryImage src={url} primaryColor={primaryColor} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Desktop: scroll-driven horizontal pan
  return (
    <div
      ref={targetRef}
      className={`relative w-full`}
      style={{ backgroundColor: sectionBg, minHeight: "300vh" }}
    >
      <div className="sticky top-0 flex h-screen w-full items-center overflow-hidden">
        <motion.div ref={rowRef} className="flex flex-row gap-4 px-4 md:gap-6 md:px-6" style={{ x }}>
          {displayImages.map((url, i) => (
            <GalleryImage key={`${url}-${i}`} src={url} primaryColor={primaryColor} />
          ))}
        </motion.div>
      </div>
    </div>
  );
}
