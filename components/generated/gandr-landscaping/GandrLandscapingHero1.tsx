"use client";

import type { ArchitectHeroProps } from "@/components/blocks/architectProps";
import { motion } from "framer-motion";
import Link from "next/link";
import { Leaf, Droplets, Hammer, MapPin, ArrowRight, Sparkles } from "lucide-react";
import { isLight } from "@/lib/colorUtils";

type GandrLandscapingHero1Props = ArchitectHeroProps & {
  features?: string[];
  locationText?: string;
  logoUrl?: string;
  bgImageUrl?: string;
  backgroundImageUrl?: string;
  backgroundVideoUrl?: string;
  businessName?: string;
};

const EASE = [0.22, 1, 0.36, 1] as const;

export default function GandrLandscapingHero1({
  headline = "Transform Your South Puget Sound Property Into a Pacific Northwest Oasis",
  subheadline,
  eyebrow,
  ctaText = "Schedule Your Landscape Consultation",
  ctaHref,
  secondaryCtaText = "View Our Work",
  secondaryCtaHref,
  reassuranceCaption,
  phoneCardLabel,
  availabilityLabel,
  heritageCaption,
  trustBadges = [],
  locationByline,
  servingSinceLabel,
  experienceLabel,
  serviceAreaLabel,
  serviceChips = [],
  phone,
  imageUrl,
  imageAlt = "",
  primaryColor,
  backgroundColor,
  accentColor,
  sectionBackground,
  features = [],
  locationText,
  logoUrl,
  bgImageUrl,
  backgroundImageUrl,
  backgroundVideoUrl,
  businessName,
  ctaLink,
  secondaryCtaLink,
}: GandrLandscapingHero1Props & { ctaLink?: string; secondaryCtaLink?: string }) {
  const sectionBg = sectionBackground || backgroundColor || "#0d1613";
  const bgIsLight = isLight(sectionBg);

  const heroImage = imageUrl || bgImageUrl || backgroundImageUrl;
  const primaryHref = ctaHref || ctaLink || "#contact";
  const secondaryHref = secondaryCtaHref || secondaryCtaLink || "#gallery";
  const displayBadges = (trustBadges.length > 0 ? trustBadges : features).filter(Boolean);
  const displayChips = serviceChips.length > 0 ? serviceChips : [];

  // Visible surfaces derive from sectionBg
  const panelBg = `color-mix(in srgb, ${sectionBg} 78%, ${primaryColor})`;
  const cardBg = `color-mix(in srgb, ${sectionBg} 88%, ${primaryColor})`;
  const subtleBg = `color-mix(in srgb, ${sectionBg} 92%, ${accentColor})`;
  const borderTint = `color-mix(in srgb, ${primaryColor} 30%, transparent)`;
  const subtleBorder = `color-mix(in srgb, ${accentColor} 25%, transparent)`;

  const textPrimary = bgIsLight ? "#0d1613" : "#ffffff";
  const textSecondary = bgIsLight ? "#3f3f46" : "rgba(255,255,255,0.78)";
  const textMuted = bgIsLight ? "#52525b" : "rgba(255,255,255,0.6)";

  const phoneDigits = (phone || "").replace(/\D/g, "");

  const accentIcons = [Leaf, Droplets, Hammer];

  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ backgroundColor: sectionBg }}
    >
      {/* Decorative botanical pattern (brand-derived, low opacity) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, ${accentColor}22 1px, transparent 0)`,
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 gap-10 px-6 py-16 md:px-10 md:py-20 lg:grid-cols-12 lg:gap-12 lg:py-24">
        {/* LEFT — text column (asymmetric left-aligned) */}
        <div className="relative z-10 lg:col-span-7">
          {logoUrl ? (
            <motion.img
              src={logoUrl}
              data-wf-image="logoUrl"
              alt=""
              aria-hidden
              className="mb-6 h-12 w-auto object-contain"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE }}
            />
          ) : null}

          {(eyebrow || locationByline) && (
            <motion.p
              className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em]"
              style={{
                color: accentColor,
                backgroundColor: subtleBg,
                border: `1px solid ${subtleBorder}`,
              }}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span data-wf-path={eyebrow ? "eyebrow" : "locationByline"}>
                {eyebrow || locationByline}
              </span>
            </motion.p>
          )}

          <motion.h1
            className="mt-5 text-4xl font-bold leading-[1.05] tracking-tight md:text-5xl lg:text-6xl"
            style={{ color: textPrimary }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
            data-wf-path="headline"
          >
            {headline}
          </motion.h1>

          {subheadline ? (
            <motion.p
              className="mt-5 max-w-xl text-lg leading-relaxed md:text-xl"
              style={{ color: textSecondary }}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14, ease: EASE }}
              data-wf-path="subheadline"
            >
              {subheadline}
            </motion.p>
          ) : null}

          {/* Composite location/serving line */}
          {(serviceAreaLabel || locationText) && (
            <motion.div
              className="mt-5 flex items-center gap-2 text-sm md:text-base"
              style={{ color: textMuted }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.18, ease: EASE }}
            >
              <MapPin className="h-4 w-4" style={{ color: accentColor }} />
              <span data-wf-path={serviceAreaLabel ? "serviceAreaLabel" : "locationText"}>
                {serviceAreaLabel || locationText}
              </span>
            </motion.div>
          )}

          {/* CTAs — trailing-edge variety: primary left, secondary inline */}
          <motion.div
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24, ease: EASE }}
          >
            <Link
              href={primaryHref}
              data-wf-href="ctaHref"
              className="group inline-flex items-center justify-center gap-2 rounded-2xl px-7 py-4 text-base font-bold tracking-tight shadow-xl transition-all hover:scale-[1.02] active:scale-[0.98] md:text-lg"
              style={{
                backgroundColor: primaryColor,
                color: isLight(primaryColor) ? "#0d1613" : "#ffffff",
                boxShadow: `0 12px 32px -12px ${primaryColor}`,
              }}
            >
              <span data-wf-path="ctaText">{ctaText}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>

            <Link
              href={secondaryHref}
              data-wf-href="secondaryCtaHref"
              className="inline-flex items-center justify-center gap-2 rounded-2xl px-7 py-4 text-base font-semibold tracking-tight transition-all hover:scale-[1.02] active:scale-[0.98] md:text-lg"
              style={{
                color: textPrimary,
                backgroundColor: cardBg,
                border: `1px solid ${borderTint}`,
              }}
            >
              <span data-wf-path="secondaryCtaText">{secondaryCtaText}</span>
            </Link>
          </motion.div>

          {/* Phone + reassurance row */}
          {(phone || reassuranceCaption) && (
            <motion.div
              className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm"
              style={{ color: textMuted }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.3, ease: EASE }}
            >
              {phone ? (
                <a
                  href={`tel:${phoneDigits}`}
                  data-wf-tel="phone"
                  className="inline-flex items-center gap-2 font-semibold underline-offset-4 hover:underline"
                  style={{ color: accentColor }}
                >
                  <span data-wf-path="phone">{phone}</span>
                </a>
              ) : null}
              {reassuranceCaption ? (
                <span data-wf-path="reassuranceCaption">{reassuranceCaption}</span>
              ) : null}
            </motion.div>
          )}

          {/* Trust badges — variation: first is filled emphasis, rest tinted */}
          {displayBadges.length > 0 && (
            <motion.ul
              className="mt-10 flex flex-wrap gap-2"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.36, ease: EASE }}
            >
              {displayBadges.map((badge, i) => {
                const isEmphasis = i === 0;
                return (
                  <li
                    key={i}
                    className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-tight md:text-sm"
                    style={
                      isEmphasis
                        ? {
                            backgroundColor: primaryColor,
                            color: isLight(primaryColor) ? "#0d1613" : "#ffffff",
                          }
                        : {
                            backgroundColor: subtleBg,
                            color: textPrimary,
                            border: `1px solid ${subtleBorder}`,
                          }
                    }
                  >
                    <span data-wf-path={`trustBadges.${i}`}>{badge}</span>
                  </li>
                );
              })}
            </motion.ul>
          )}
        </div>

        {/* RIGHT — image column with floating service tiles */}
        <div className="relative lg:col-span-5">
          <motion.div
            className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] shadow-2xl"
            style={{
              backgroundColor: panelBg,
              border: `1px solid ${borderTint}`,
            }}
            initial={{ opacity: 0, scale: 0.96, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            {backgroundVideoUrl ? (
              <video
                className="absolute inset-0 h-full w-full object-cover"
                src={backgroundVideoUrl}
                data-wf-image="backgroundVideoUrl"
                autoPlay
                muted
                loop
                playsInline
              />
            ) : heroImage ? (
              <img
                src={heroImage}
                data-wf-image="imageUrl"
                alt={imageAlt}
                className="absolute inset-0 h-full w-full object-cover"
                aria-hidden={!imageAlt}
              />
            ) : null}

            {/* Light vignette to anchor floating tile (within 60% cap) */}
            <div
              aria-hidden
              className="absolute inset-0"
              style={{
                background: `linear-gradient(180deg, transparent 55%, color-mix(in srgb, ${sectionBg} 55%, transparent) 100%)`,
              }}
            />

            {/* Floating heritage/experience tile */}
            {(experienceLabel || servingSinceLabel || heritageCaption) && (
              <motion.div
                className="absolute bottom-5 left-5 right-5 rounded-2xl p-4 shadow-xl backdrop-blur-0"
                style={{
                  backgroundColor: cardBg,
                  border: `1px solid ${borderTint}`,
                }}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.4, ease: EASE }}
              >
                <div className="flex items-start gap-3">
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                    style={{ backgroundColor: primaryColor }}
                  >
                    <Leaf
                      className="h-5 w-5"
                      style={{ color: isLight(primaryColor) ? "#0d1613" : "#ffffff" }}
                    />
                  </div>
                  <div className="min-w-0">
                    {experienceLabel ? (
                      <p
                        className="text-sm font-bold leading-tight md:text-base"
                        style={{ color: textPrimary }}
                        data-wf-path="experienceLabel"
                      >
                        {experienceLabel}
                      </p>
                    ) : servingSinceLabel ? (
                      <p
                        className="text-sm font-bold leading-tight md:text-base"
                        style={{ color: textPrimary }}
                        data-wf-path="servingSinceLabel"
                      >
                        {servingSinceLabel}
                      </p>
                    ) : null}
                    {heritageCaption ? (
                      <p
                        className="mt-0.5 text-xs leading-snug md:text-sm"
                        style={{ color: textSecondary }}
                        data-wf-path="heritageCaption"
                      >
                        {heritageCaption}
                      </p>
                    ) : null}
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>

          {/* Service chips — varied accent colors per index */}
          {displayChips.length > 0 && (
            <motion.ul
              className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-2"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5, ease: EASE }}
            >
              {displayChips.map((chip, i) => {
                const Icon = accentIcons[i % accentIcons.length];
                const isEmphasis = i === 0;
                return (
                  <li
                    key={i}
                    className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-xs font-semibold md:text-sm"
                    style={
                      isEmphasis
                        ? {
                            backgroundColor: `color-mix(in srgb, ${sectionBg} 72%, ${primaryColor})`,
                            color: textPrimary,
                            border: `1px solid ${borderTint}`,
                          }
                        : {
                            backgroundColor: subtleBg,
                            color: textPrimary,
                            border: `1px solid ${subtleBorder}`,
                          }
                    }
                  >
                    <Icon
                      className="h-4 w-4 shrink-0"
                      style={{ color: i % 2 === 0 ? primaryColor : accentColor }}
                    />
                    <span data-wf-path={`serviceChips.${i}`} className="truncate">
                      {chip}
                    </span>
                  </li>
                );
              })}
            </motion.ul>
          )}
        </div>
      </div>
    </section>
  );
}

export const imageSlots = {
  type: "single",
  field: "imageUrl",
  field_aliases: ["imageUrl", "backgroundImageUrl", "bgImageUrl"],
};