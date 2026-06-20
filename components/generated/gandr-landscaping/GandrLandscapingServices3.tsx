"use client";

import type { ArchitectServicesProps } from "@/components/blocks/architectProps";
import { motion } from "framer-motion";
import { useRef, useState, useCallback } from "react";
import {
  Pencil,
  Shovel,
  Leaf,
  Waves,
  Droplets,
  Layers,
  Grid3x3,
  Ruler,
  Sparkles,
} from "lucide-react";
import { isLight } from "@/lib/colorUtils";

type GandrLandscapingServices3Props = ArchitectServicesProps & {
  eyebrow?: string;
  experienceLabel?: string;
  serviceAreaLabel?: string;
};

const EASE = [0.22, 1, 0.36, 1] as const;

const ICON_MAP: Record<string, React.ComponentType<{ className?: string; color?: string; strokeWidth?: number }>> = {
  pencil: Pencil,
  shovel: Shovel,
  "leafy-green": Leaf,
  leaf: Leaf,
  waves: Waves,
  droplets: Droplets,
  layers: Layers,
  "grid-3x3": Grid3x3,
  grid: Grid3x3,
  ruler: Ruler,
};

function ServiceIcon({
  name,
  color,
  className,
}: {
  name?: string;
  color: string;
  className?: string;
}) {
  const Comp = (name && ICON_MAP[name]) || Sparkles;
  return <Comp className={className} color={color} strokeWidth={1.75} />;
}

// Asymmetric layout: index 0 is the large feature card.
// Indices 1-3 are medium cards. Indices 4-7 are small cards.
const SPAN_CLASSES = [
  "md:col-span-3 md:row-span-2", // 0: large
  "md:col-span-3 md:row-span-1", // 1: medium-wide
  "md:col-span-2 md:row-span-1", // 2: medium
  "md:col-span-2 md:row-span-1", // 3: medium
  "md:col-span-2 md:row-span-1", // 4: small
  "md:col-span-3 md:row-span-1", // 5: medium-wide
  "md:col-span-2 md:row-span-1", // 6: small
  "md:col-span-2 md:row-span-1", // 7: small
];

function ServiceCard({
  service,
  index,
  isLarge,
  primaryColor,
  accentColor,
  sectionBg,
  bgIsLight,
  textPrimary,
  textSecondary,
  spanClass,
}: {
  service: any;
  index: number;
  isLarge: boolean;
  primaryColor: string;
  accentColor: string;
  sectionBg: string;
  bgIsLight: boolean;
  textPrimary: string;
  textSecondary: string;
  spanClass: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState(false);

  const onEnter = useCallback(() => setHover(true), []);
  const onLeave = useCallback(() => setHover(false), []);

  const cardBg = `color-mix(in srgb, ${sectionBg} 88%, ${primaryColor})`;
  const cardBorder = `color-mix(in srgb, ${sectionBg} 70%, ${accentColor})`;

  return (
    <motion.div
      ref={cardRef}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay: index * 0.06, ease: EASE }}
      className={`group relative overflow-hidden rounded-3xl border ${spanClass} ${
        isLarge ? "md:min-h-[460px]" : "md:min-h-[220px]"
      }`}
      style={{
        backgroundColor: cardBg,
        borderColor: cardBorder,
      }}
    >
      {service.imageUrl ? (
        <>
          <img
            src={service.imageUrl}
            data-wf-image={`features.${index}.imageUrl`}
            alt=""
            className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 ${
              hover ? "scale-105" : "scale-100"
            }`}
          />
          {/* Vignette overlay — capped well below the 60% ceiling */}
          <div
            className="absolute inset-0"
            aria-hidden
            style={{
              background: `linear-gradient(180deg,
                color-mix(in srgb, ${sectionBg} 10%, transparent) 0%,
                color-mix(in srgb, ${sectionBg} 30%, transparent) 55%,
                color-mix(in srgb, ${sectionBg} 55%, transparent) 100%)`,
            }}
          />
        </>
      ) : null}

      {/* Accent corner stripe */}
      <div
        className="absolute left-0 top-0 h-1 w-full"
        aria-hidden
        style={{
          background: `linear-gradient(90deg, ${primaryColor} 0%, ${accentColor} 100%)`,
          opacity: 0.55,
        }}
      />

      <div
        className={`relative z-10 flex h-full flex-col justify-end ${
          isLarge ? "p-7 md:p-10" : "p-6 md:p-7"
        }`}
      >
        <div className="flex items-center gap-3">
          <div
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border"
            style={{
              backgroundColor: `color-mix(in srgb, ${sectionBg} 75%, ${primaryColor})`,
              borderColor: `${accentColor}55`,
            }}
            aria-hidden
          >
            <ServiceIcon
              name={service.iconName}
              color={accentColor}
              className="h-5 w-5"
            />
          </div>
          {index === 0 ? (
            <span
              className="rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em]"
              style={{
                color: isLight(primaryColor) ? "#0a0a0a" : "#ffffff",
                backgroundColor: primaryColor,
              }}
              data-wf-path={`features.${index}.badge`}
            >
              Signature
            </span>
          ) : null}
        </div>

        <h3
          className={`mt-5 font-semibold tracking-tight ${
            isLarge ? "text-2xl md:text-3xl" : "text-lg md:text-xl"
          }`}
          style={{ color: textPrimary }}
          data-wf-path={`features.${index}.title`}
        >
          {service.title}
        </h3>

        <p
          className={`mt-2 leading-relaxed ${
            isLarge ? "text-base max-w-xl" : "text-sm"
          }`}
          style={{ color: textSecondary }}
          data-wf-path={`features.${index}.description`}
        >
          {service.description}
        </p>
      </div>
    </motion.div>
  );
}

export default function GandrLandscapingServices3({
  sectionTitle = "Complete Landscape Services From Design to Year-Round Care",
  headline,
  subheadline,
  eyebrow = "Tacoma & South Puget Sound",
  experienceLabel,
  serviceAreaLabel,
  features = [],
  primaryColor,
  backgroundColor,
  accentColor,
  sectionBackground,
  imageUrl,
}: GandrLandscapingServices3Props) {
  const sectionBg = sectionBackground ?? backgroundColor ?? "#ffffff";
  const bgIsLight = isLight(sectionBg);
  const textPrimary = bgIsLight ? "#0d1613" : "#ffffff";
  const textSecondary = bgIsLight ? "#3a3a3a" : "#d9d9d9";
  const eyebrowColor = accentColor;

  const renderable = (features ?? []).filter(
    (f) => typeof f?.title === "string" && f.title.length > 0
  );

  const displayTitle = headline ?? sectionTitle;

  return (
    <section
      className="w-full px-4 py-16 md:px-6 md:py-24"
      style={{ backgroundColor: sectionBg }}
    >
      <div className="mx-auto max-w-7xl">
        {/* Header — asymmetric (left-aligned text column, right-aligned meta column) */}
        <div className="mb-12 grid grid-cols-1 gap-8 md:mb-16 md:grid-cols-12 md:items-end">
          <motion.div
            className="md:col-span-8"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.55, ease: EASE }}
          >
            <div className="flex items-center gap-3">
              <span
                className="h-px w-10"
                aria-hidden
                style={{
                  backgroundColor: `color-mix(in srgb, ${accentColor} 70%, transparent)`,
                }}
              />
              <span
                className="text-xs font-semibold uppercase tracking-[0.22em]"
                style={{ color: eyebrowColor }}
                data-wf-path="eyebrow"
              >
                {eyebrow}
              </span>
            </div>
            <h2
              className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl"
              style={{ color: textPrimary }}
              data-wf-path="sectionTitle"
            >
              {displayTitle}
            </h2>
            {subheadline ? (
              <p
                className="mt-4 max-w-2xl text-base leading-relaxed md:text-lg"
                style={{ color: textSecondary }}
                data-wf-path="subheadline"
              >
                {subheadline}
              </p>
            ) : null}
          </motion.div>

          <motion.div
            className="md:col-span-4 md:text-right"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
          >
            <div className="flex flex-col gap-3 md:items-end">
              {experienceLabel ? (
                <div
                  className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium"
                  style={{
                    backgroundColor: `color-mix(in srgb, ${sectionBg} 80%, ${primaryColor})`,
                    borderColor: `${accentColor}55`,
                    color: textPrimary,
                  }}
                >
                  <Sparkles className="h-3.5 w-3.5" color={accentColor} />
                  <span data-wf-path="experienceLabel">{experienceLabel}</span>
                </div>
              ) : (
                <div
                  className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium"
                  style={{
                    backgroundColor: `color-mix(in srgb, ${sectionBg} 80%, ${primaryColor})`,
                    borderColor: `${accentColor}55`,
                    color: textPrimary,
                  }}
                >
                  <Sparkles className="h-3.5 w-3.5" color={accentColor} />
                  <span data-wf-path="experienceLabel">26+ years crafting Tacoma landscapes</span>
                </div>
              )}
              {serviceAreaLabel ? (
                <p
                  className="text-sm"
                  style={{ color: textSecondary }}
                  data-wf-path="serviceAreaLabel"
                >
                  {serviceAreaLabel}
                </p>
              ) : (
                <p
                  className="text-sm"
                  style={{ color: textSecondary }}
                  data-wf-path="serviceAreaLabel"
                >
                  Serving Pierce, South King & Thurston counties
                </p>
              )}
            </div>
          </motion.div>
        </div>

        {/* Bento grid — 6 columns desktop, asymmetric spans */}
        <motion.div
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-6 md:gap-5 md:auto-rows-[180px]"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
          }}
        >
          {renderable.map((service, index) => (
            <ServiceCard
              key={`${service.title}-${index}`}
              service={service}
              index={index}
              isLarge={index === 0}
              primaryColor={primaryColor}
              accentColor={accentColor}
              sectionBg={sectionBg}
              bgIsLight={bgIsLight}
              textPrimary={textPrimary}
              textSecondary={textSecondary}
              spanClass={SPAN_CLASSES[index] ?? "md:col-span-2 md:row-span-1"}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export const imageSlots = {
  type: "array" as const,
  path: "features",
  field: "imageUrl",
  count: null,
};

export const decorativeImage = { field: "imageUrl" };