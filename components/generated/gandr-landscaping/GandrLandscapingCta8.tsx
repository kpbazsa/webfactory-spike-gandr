"use client";

import type { ArchitectCtaProps } from "@/components/blocks/architectProps";
import { motion } from "framer-motion";
import { Phone, Calendar, Leaf, MapPin, CheckCircle2 } from "lucide-react";
import { isLight } from "@/lib/colorUtils";

type GandrLandscapingCta8Props = ArchitectCtaProps & {
  buttonText?: string;
  secondaryCTA?: string;
  ctaLink?: string;
  backgroundImageUrl?: string;
  imageUrl?: string;
  logoUrl?: string;
  urgency?: boolean;
};

const EASE = [0.22, 1, 0.36, 1] as const;

export default function GandrLandscapingCta8({
  headline = "Ready to Transform Your Outdoor Space?",
  subheadline,
  ctaText = "Pascual will listen to your vision and create a landscape design you'll absolutely love. With over 26 years of experience and a perfectionist eye for detail, G&R delivers professional installations that exceed expectations.",
  buttonText,
  secondaryCtaText,
  secondaryCTA,
  ctaHref,
  ctaLink,
  secondaryCtaHref,
  reassuranceCaption,
  phoneCardLabel,
  availabilityLabel,
  heritageCaption,
  servicesLabel,
  urgencyLabel,
  licenseLabel,
  locationByline,
  servingSinceLabel,
  experienceLabel,
  serviceAreaLabel,
  phone,
  imageUrl,
  backgroundImageUrl,
  imageAlt,
  logoUrl,
  primaryColor,
  backgroundColor,
  accentColor,
  sectionBackground,
}: GandrLandscapingCta8Props) {
  const sectionBg = sectionBackground ?? backgroundColor;
  const bgIsLight = isLight(sectionBg);

  const textPrimary = bgIsLight ? "#0d1613" : "#ffffff";
  const textSecondary = bgIsLight ? "#0d1613" : "#ffffff";
  const onPrimaryIsLight = isLight(primaryColor);
  const onPrimaryText = onPrimaryIsLight ? "#0d1613" : "#ffffff";

  const resolvedButton = buttonText ?? "Schedule Your Free Consultation";
  const resolvedSecondary = secondaryCtaText ?? secondaryCTA ?? "Call for Immediate Service";
  const resolvedPrimaryHref = ctaHref ?? ctaLink ?? "#contact";
  const phoneDigits = (phone ?? "").replace(/\D/g, "");
  const resolvedSecondaryHref = secondaryCtaHref ?? (phoneDigits ? `tel:${phoneDigits}` : "#contact");
  const isTelHref = resolvedSecondaryHref.startsWith("tel:");

  const heroImage = imageUrl ?? backgroundImageUrl;
  const heroAlt = imageAlt ?? "G&R Landscaping project in Tacoma";

  const resolvedLocationByline = locationByline ?? "G&R Landscaping · Tacoma & South Puget Sound";
  const resolvedExperience = experienceLabel ?? "26+ years of landscape craftsmanship";
  const resolvedServiceArea = serviceAreaLabel ?? "Pierce · South King · Thurston County";
  const resolvedReassurance = reassuranceCaption ?? "Talk directly with Pascual — no call centers, no subcontractor middlemen.";
  const resolvedAvailability = availabilityLabel ?? "Free consultations available this week";
  const resolvedServices = servicesLabel ?? "Design · Installation · Maintenance · Hardscape";
  const resolvedHeritage = heritageCaption ?? servingSinceLabel ?? "Serving the South Puget Sound since 1998";

  const trustItems: { icon: any; label: string }[] = [
    { icon: Leaf, label: resolvedServices },
    { icon: MapPin, label: resolvedServiceArea },
    { icon: CheckCircle2, label: resolvedExperience },
  ];

  return (
    <section
      className="relative w-full overflow-hidden px-4 py-20 md:px-8 md:py-28"
      style={{ backgroundColor: sectionBg }}
    >
      {/* Subtle brand pattern */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, ${primaryColor}22 1px, transparent 0)`,
          backgroundSize: "32px 32px",
          maskImage: `linear-gradient(to bottom, transparent, ${primaryColor} 30%, ${primaryColor} 70%, transparent)`,
          WebkitMaskImage: `linear-gradient(to bottom, transparent, ${primaryColor} 30%, ${primaryColor} 70%, transparent)`,
        }}
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* LEFT — Text column, left-aligned (asymmetric grid, Rule 20A) */}
        <div className="flex flex-col gap-8 lg:col-span-7">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, ease: EASE }}
            className="inline-flex w-fit items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider"
            style={{
              backgroundColor: `color-mix(in srgb, ${sectionBg} 80%, ${accentColor})`,
              color: textPrimary,
            }}
          >
            <Leaf className="h-3.5 w-3.5" style={{ color: primaryColor }} aria-hidden />
            <span data-wf-path="locationByline">{resolvedLocationByline}</span>
          </motion.div>

          {/* Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, ease: EASE }}
            className="font-sans text-4xl font-semibold leading-[1.05] tracking-tight md:text-5xl lg:text-6xl"
            style={{ color: textPrimary }}
            data-wf-path="headline"
          >
            {headline}
          </motion.h2>

          {/* Body copy */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
            className="max-w-2xl text-base leading-relaxed md:text-lg"
            style={{ color: textSecondary, opacity: 0.85 }}
            data-wf-path="ctaText"
          >
            {ctaText}
          </motion.p>

          {subheadline ? (
            <p
              className="max-w-2xl text-sm md:text-base"
              style={{ color: textSecondary, opacity: 0.75 }}
              data-wf-path="subheadline"
            >
              {subheadline}
            </p>
          ) : null}

          {/* CTAs — left-aligned (asymmetric, Rule 20A) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: 0.16, ease: EASE }}
            className="flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <a
              href={resolvedPrimaryHref}
              data-wf-href="ctaHref"
              className="group inline-flex items-center justify-center gap-2 rounded-2xl px-7 py-4 text-base font-semibold shadow-lg transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
              style={{
                backgroundColor: primaryColor,
                color: onPrimaryText,
              }}
            >
              <Calendar className="h-5 w-5" aria-hidden />
              <span data-wf-path="buttonText">{resolvedButton}</span>
            </a>

            <a
              href={resolvedSecondaryHref}
              {...(isTelHref && phone
                ? { "data-wf-tel": "phone" }
                : { "data-wf-href": "secondaryCtaHref" })}
              className="group inline-flex items-center justify-center gap-2 rounded-2xl border-2 px-7 py-4 text-base font-semibold transition-colors focus:outline-none focus-visible:ring-2"
              style={{
                borderColor: primaryColor,
                color: textPrimary,
                backgroundColor: `color-mix(in srgb, ${sectionBg} 92%, ${primaryColor})`,
              }}
            >
              <Phone className="h-5 w-5" style={{ color: primaryColor }} aria-hidden />
              <span data-wf-path="secondaryCtaText">{resolvedSecondary}</span>
            </a>
          </motion.div>

          {/* Reassurance */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.8 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.24 }}
            className="max-w-xl text-sm"
            style={{ color: textSecondary }}
            data-wf-path="reassuranceCaption"
          >
            {resolvedReassurance}
          </motion.p>

          {/* Trust strip — varied card treatment (Rule 19B: accent color rotation) */}
          <motion.ul
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.55, delay: 0.3, ease: EASE }}
            className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-3"
          >
            {trustItems.map((item, i) => {
              const Icon = item.icon;
              const accentBorders = [primaryColor, accentColor, primaryColor];
              const pathKey = i === 0 ? "servicesLabel" : i === 1 ? "serviceAreaLabel" : "experienceLabel";
              return (
                <li
                  key={i}
                  className="flex items-center gap-3 rounded-xl border px-4 py-3"
                  style={{
                    backgroundColor: `color-mix(in srgb, ${sectionBg} 88%, ${primaryColor})`,
                    borderColor: `${accentBorders[i]}55`,
                  }}
                >
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                    style={{
                      backgroundColor: i === 0 ? primaryColor : `color-mix(in srgb, ${sectionBg} 70%, ${accentBorders[i]})`,
                    }}
                  >
                    <Icon
                      className="h-4 w-4"
                      style={{ color: i === 0 ? onPrimaryText : primaryColor }}
                      aria-hidden
                    />
                  </span>
                  <span
                    className="text-sm font-medium leading-snug"
                    style={{ color: textPrimary }}
                    data-wf-path={pathKey}
                  >
                    {item.label}
                  </span>
                </li>
              );
            })}
          </motion.ul>
        </div>

        {/* RIGHT — Visual column (asymmetric, Rule 20A) */}
        <div className="relative lg:col-span-5">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.7, ease: EASE }}
            className="relative h-full min-h-[420px] overflow-hidden rounded-3xl shadow-2xl lg:min-h-[560px]"
            style={{
              backgroundColor: `color-mix(in srgb, ${sectionBg} 85%, ${primaryColor})`,
            }}
          >
            {heroImage ? (
              <img
                src={heroImage}
                alt={heroAlt}
                data-wf-image="imageUrl"
                className="absolute inset-0 h-full w-full object-cover"
              />
            ) : null}

            {/* Soft vignette — within 60% ceiling (Rule 18) */}
            <div
              className="pointer-events-none absolute inset-0"
              aria-hidden
              style={{
                background: `linear-gradient(180deg, transparent 40%, color-mix(in srgb, #0d1613 55%, transparent) 100%)`,
              }}
            />

            {/* Floating info card — bottom-left of visual */}
            <div className="absolute bottom-5 left-5 right-5 md:bottom-6 md:left-6 md:right-6">
              <div
                className="rounded-2xl border p-5 shadow-xl"
                style={{
                  backgroundColor: `color-mix(in srgb, ${sectionBg} 92%, ${primaryColor})`,
                  borderColor: `${accentColor}44`,
                }}
              >
                {logoUrl ? (
                  <img
                    src={logoUrl}
                    alt="G&R Landscaping logo"
                    data-wf-image="logoUrl"
                    className="mb-3 h-10 w-auto object-contain"
                  />
                ) : null}
                <p
                  className="text-base font-semibold leading-tight"
                  style={{ color: textPrimary }}
                  data-wf-path="heritageCaption"
                >
                  {resolvedHeritage}
                </p>
                <div
                  className="my-3 h-px w-full"
                  style={{ backgroundColor: `${accentColor}55` }}
                  aria-hidden
                />
                <div className="flex items-center gap-2">
                  <span
                    className="flex h-2 w-2 rounded-full"
                    style={{ backgroundColor: accentColor }}
                    aria-hidden
                  />
                  <p
                    className="text-sm"
                    style={{ color: textPrimary, opacity: 0.85 }}
                    data-wf-path="availabilityLabel"
                  >
                    {resolvedAvailability}
                  </p>
                </div>
                {phone ? (
                  <a
                    href={`tel:${phoneDigits}`}
                    data-wf-tel="phone"
                    className="mt-3 inline-flex items-center gap-2 text-sm font-semibold"
                    style={{ color: primaryColor }}
                  >
                    <Phone className="h-4 w-4" aria-hidden />
                    <span data-wf-path="phone">{phone}</span>
                  </a>
                ) : null}
              </div>
            </div>

            {/* Top corner badge */}
            {urgencyLabel ? (
              <div className="absolute right-5 top-5 md:right-6 md:top-6">
                <span
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold uppercase tracking-wider shadow-lg"
                  style={{
                    backgroundColor: accentColor,
                    color: isLight(accentColor) ? "#0d1613" : "#ffffff",
                  }}
                  data-wf-path="urgencyLabel"
                >
                  {urgencyLabel}
                </span>
              </div>
            ) : null}
          </motion.div>

          {licenseLabel ? (
            <p
              className="mt-4 text-center text-xs"
              style={{ color: textSecondary, opacity: 0.7 }}
              data-wf-path="licenseLabel"
            >
              {licenseLabel}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export const imageSlots = {
  type: "single" as const,
  field: "imageUrl",
  field_aliases: ["imageUrl", "backgroundImageUrl"],
};