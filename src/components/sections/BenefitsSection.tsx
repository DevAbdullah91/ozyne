"use client";

import { useState } from "react";
import Link from "next/link";
import { SERVICE_CATALOG } from "../studio";

export function BenefitsSection() {
  const [active, setActive] = useState(0);

  return (
    <section id="services" className="hsa-section seam-room">
      <div className="hsa-shell">
        <aside className="hsa-rail">
          <div className="hsa-chip">Ozyne Solutions</div>
          <p className="hsa-rail-kicker">What we build</p>
          <h2>Systems that move the business forward.</h2>
          <p className="hsa-rail-copy">Twelve capabilities under one senior team—engineered for high concurrency, autonomous AI, and enterprise scale.</p>
          <div className="hsa-rating" aria-label="4.9 out of 5 rating"><span aria-hidden="true">★★★★★</span><small>4.9/5 on Clutch &amp; Trustpilot</small></div>
          <Link className="hsa-btn" href="/services"><span>Explore all 12 services</span></Link>
        </aside>

        <div className="hsa-content">
          <div className="hsa-intro"><p className="hsa-overline">Capabilities / 12</p><p className="hsa-intro-copy">Every discipline your growth needs—tap any service to see what&apos;s inside.</p></div>
          <div className="hsa-list" role="list">
            {SERVICE_CATALOG.map((service, index) => {
              const isOpen = active === index;
              const panelId = `service-panel-${service.num}`;
              return (
                <article className={`hsa-item${isOpen ? " is-open" : ""}`} key={service.slug} role="listitem">
                  <button className="hsa-trigger" type="button" aria-expanded={isOpen} aria-controls={panelId} onClick={() => setActive(isOpen ? -1 : index)}>
                    <span className="hsa-number">{service.num}</span>
                    <span className="hsa-label-wrap"><span className="hsa-eyebrow">{service.eyebrow}</span><span className="hsa-label">{service.title}</span></span>
                    <span className="hsa-mark" aria-hidden="true"><i /><i /></span>
                  </button>
                  <div className="hsa-panel" id={panelId} hidden={!isOpen}>
                    <div className="hsa-panel-inner">
                      <div className="hsa-copy">
                        <p className="hsa-description">{service.body}</p>
                        <p className="hsa-detail">{service.detail}</p>
                        <div className="hsa-tags">{service.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                        <div className="pt-12">
                          <Link
                            href={`/services/${service.slug}`}
                            className="inline-flex items-center gap-8 font-sans text-[14px] font-semibold text-[#f6d37a] hover:underline"
                          >
                            <span>Explore {service.title}</span>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M7 17L17 7M17 7H7M17 7V17" />
                            </svg>
                          </Link>
                        </div>
                      </div>
                      <div className="hsa-image-wrap"><img src={service.image} alt={`${service.title} by Ozyne Solutions`} loading={index === 0 ? "eager" : "lazy"} /></div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
