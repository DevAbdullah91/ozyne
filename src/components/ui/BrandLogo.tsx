import React from "react";

export type BrandLogoVariant = "mark" | "full" | "dark-card";

const LOGO_SRC: Record<BrandLogoVariant, string> = {
  mark: "/images/ozyne-logo-mark.png",
  full: "/images/ozyne-logo-full.png",
  "dark-card": "/images/ozyne-logo-dark.jpg",
};

export function BrandLogo({
  variant = "mark",
  className = "shrink-0 size-30",
  alt = "Ozyne Solutions",
}: {
  variant?: BrandLogoVariant;
  className?: string;
  alt?: string;
}) {
  return (
    <img
      src={LOGO_SRC[variant]}
      alt={alt}
      className={`object-contain select-none ${className}`}
      draggable={false}
    />
  );
}
