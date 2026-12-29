"use client";

import React from "react";
import { OdometerText } from "./OdometerText";

interface SplitButtonProps {
  submit?: boolean;
  left: string;
  right: string;
  href?: string;
  onClick?: () => void;
  variant?: "dark" | "light" | "ghost";
  size?: "sm" | "md";
  className?: string;
  rightIcon?: React.ReactNode;
  accentDot?: boolean;
}

export function SplitButton({
  submit = false,
  left,
  right,
  href,
  onClick,
  variant = "dark",
  size = "md",
  className = "",
  rightIcon,
  accentDot = false,
}: SplitButtonProps) {
  const isSm = size === "sm";
  const connectorHeight = isSm ? 26 : 36;

  const variantClasses =
    variant === "dark"
      ? "[&:hover_[data-connector]]:text-white [&:hover_[data-text]]:bg-white *:data-connector:text-accent *:data-text:bg-accent *:data-text:text-black-deep"
      : variant === "light"
        ? "[&:hover_[data-connector]]:text-white/30 [&:hover_[data-text]]:bg-white/30 *:data-connector:text-white/15 *:data-text:bg-white/15 *:data-text:text-white"
        : "[&:hover_[data-connector]]:text-white/25 [&:hover_[data-text]]:bg-white/25 *:data-connector:text-white/15 *:data-text:bg-white/15 *:data-text:text-white";

  const sizeClasses = isSm
    ? "text-caption-10 *:data-text:rounded-4 *:data-text:h-30 *:data-text:px-10"
    : "text-body-10 *:data-text:rounded-8 *:data-text:h-48 *:data-text:px-20 lg:*:data-text:px-24";

  const sharedClasses = `relative inline-flex w-fit min-w-0 shrink-0 cursor-pointer items-center justify-center whitespace-nowrap font-sans font-semibold *:data-text:inline-flex *:data-text:items-center *:data-connector:transition-colors *:data-text:transition-colors [--odometer-progress:0] motion-safe:hover:[--odometer-progress:1] disabled:pointer-events-none disabled:opacity-50 disabled:grayscale ${sizeClasses} ${variantClasses} ${className}`;

  const content = (
    <>
      <span data-text="true">
        <OdometerText text={left} />
      </span>
      <div
        aria-hidden="true"
        className="flex -mx-px w-6 flex-col"
        style={{ height: `${connectorHeight}px` }}
        data-connector="true"
      >
        <div
          className="shrink-0 bg-current h-4 w-full"
          style={{
            clipPath:
              'path("M0 0H1C1 1.1046 1.8954 2 3 2C4.1046 2 5 1.1046 5 0H6V4H0Z")',
          }}
        />
        <div className="grow bg-current -my-px w-full" />
        <div
          className="shrink-0 bg-current h-4 w-full"
          style={{
            clipPath:
              'path("M0 0H6V4H5C5 2.8954 4.1046 2 3 2C1.8954 2 1 2.8954 1 4H0Z")',
          }}
        />
      </div>
      <span data-text="true" className="relative gap-8">
        <OdometerText text={right} />
        {rightIcon}
        {accentDot && (
          <span
            aria-hidden="true"
            className="absolute top-6 right-6 size-5 rounded-full bg-accent"
          />
        )}
      </span>
    </>
  );

  if (href) {
    return (
      <a href={href} className={sharedClasses}>
        {content}
      </a>
    );
  }

  return (
    <button
      type={submit ? "submit" : "button"}
      onClick={onClick}
      className={sharedClasses}
    >
      {content}
    </button>
  );
}
