"use client";

import { TornSeam } from "./ui/TornSeam";
import { Tunnel } from "./sections/HeroSection";
import { BrandLogo } from "./ui/BrandLogo";
import { SplitButton } from "./ui/SplitButton";
import { studio, whatsapp } from "./studio";
export function Footer() {
  return (
    <footer className="bg-off-white text-black">
      {/* Resurface / Final CTA */}
      <div className="outro">
        <div className="outro-stage">
          <Tunnel ending />
          <div className="outro-copy flex max-w-440 flex-col items-center gap-24 text-center lg:gap-28">
            <h2 className="text-headline-10 font-medium text-balance whitespace-pre-line">
              {"Ready to\nbuild?"}
            </h2>
            <SplitButton
              left="Start"
              right="a project"
              href="#contact"
              accentDot
              variant="dark"
              size="md"
            />
          </div>
        </div>
      </div>
      <TornSeam topColor="#040e0c" seed={6} />
      {/* Main Footer */}
      <div className="mx-auto flex max-w-1600 flex-col gap-48 px-16 pt-48 pb-24 lg:px-80 lg:pt-80 lg:pb-32 border-t border-black/10">
        <div className="flex flex-col justify-between gap-40 lg:flex-row lg:items-start">
          <div className="flex max-w-400 flex-col gap-20">
            <a
              href="#"
              className="flex items-center gap-12 uppercase font-mono text-ui-20"
            >
              <BrandLogo className="size-48" />
              Ozyne
              <br />
              Solutions
            </a>
            <a href="mailto:contact@ozynesolutions.com">
              contact@ozynesolutions.com
            </a>
            <a href={whatsapp}>WhatsApp · +92 319 8491566 ↗</a>
            <a
              className="text-dark-grey text-body-10"
              href="https://maps.app.goo.gl/DMwXENVg7BiPNaTs5"
            >
              Office UI52-53 UI-125, Kolachi IT Park, Cantt Mall,
              Gulistan-e-Johar, Karachi, Pakistan ↗
            </a>
          </div>
          <nav
            className="grid grid-cols-2 gap-32 lg:gap-80 font-mono uppercase text-caption-10"
            aria-label="Footer"
          >
            <div className="flex flex-col gap-12">
              <span className="text-accent">Company</span>
              <a href={studio + "/about"}>About us</a>
              <a href={studio + "/insights"}>Insights</a>
              <a href={studio + "/careers"}>Careers</a>
              <a href={studio + "/contact"}>Book a call</a>
            </div>
            <div className="flex flex-col gap-12">
              <span className="text-accent">Connect</span>
              <a href="https://www.instagram.com/ozyne_solutions/">Instagram</a>
              <a href="https://www.facebook.com/OzyneSolutions">Facebook</a>
              <a href={studio + "/privacy"}>Privacy policy</a>
              <a href={studio + "/terms"}>Terms</a>
            </div>
          </nav>
        </div>
        <div className="flex flex-wrap gap-16 justify-between font-mono text-caption-10 uppercase border-t border-white/15 pt-24">
          <span>© 2026 Ozyne Solutions</span>
          <a href="#">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
