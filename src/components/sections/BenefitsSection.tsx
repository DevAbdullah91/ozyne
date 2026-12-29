"use client";

import { useState } from "react";

type Service = {
  number: string;
  title: string;
  eyebrow: string;
  description: string;
  detail: string;
  image: string;
  tags: string[];
};

const SERVICES: Service[] = [
  { number: "01", title: "Web platforms", eyebrow: "Digital presence", description: "Websites and customer platforms that make your business look as capable as it is.", detail: "We pair clear positioning with fast, conversion-ready interfaces so every visit moves a serious buyer closer to yes.", image: "/images/service-acc-1.jpg", tags: ["Strategy", "UX/UI", "Development"] },
  { number: "02", title: "Custom software", eyebrow: "Operational leverage", description: "Purpose-built systems that remove friction from the work your team does every day.", detail: "From internal tools to client portals, we turn scattered processes into one dependable operating layer.", image: "/images/service-acc-2.jpg", tags: ["Architecture", "Automation", "Integrations"] },
  { number: "03", title: "Mobile products", eyebrow: "Always within reach", description: "Mobile experiences that keep customers engaged, informed, and coming back.", detail: "Thoughtful mobile flows make the important actions feel immediate, whether that is booking, buying, or managing an account.", image: "/images/service-acc-3.jpg", tags: ["iOS", "Android", "Product design"] },
  { number: "04", title: "AI automation", eyebrow: "Intelligence that works", description: "Practical AI agents that handle repetitive decisions without losing human oversight.", detail: "We connect approved models to your real knowledge and tools, with clear guardrails and handoffs where judgment matters.", image: "/images/service-acc-4.jpg", tags: ["AI agents", "RAG", "Workflows"] },
  { number: "05", title: "Vault ERP", eyebrow: "One source of truth", description: "Connected inventory, orders, payroll, and finance for teams ready to operate with confidence.", detail: "Vault brings the moving parts of your business into one view, so leaders can act on the same numbers as the team.", image: "/images/service-acc-5.jpg", tags: ["Inventory", "Finance", "Reporting"] },
  { number: "06", title: "Growth systems", eyebrow: "Momentum by design", description: "Content, campaigns, and launch systems that turn attention into measurable demand.", detail: "The right message, landing page, and distribution loop compound together instead of living in separate marketing silos.", image: "/images/service-acc-6.jpg", tags: ["SEO", "Content", "Campaigns"] },
];

export function BenefitsSection() {
  const [active, setActive] = useState(0);

  return (
    <section id="services" className="hsa-section">
      <div className="hsa-shell">
        <aside className="hsa-rail">
          <div className="hsa-chip">Ozyne Solutions</div>
          <p className="hsa-rail-kicker">What we build</p>
          <h2>Systems that move the business forward.</h2>
          <p className="hsa-rail-copy">The right mix of strategy, design, and engineering—shaped around where your business is going next.</p>
          <div className="hsa-rating" aria-label="5 star rating"><span aria-hidden="true">★★★★★</span><small>Trusted by ambitious teams</small></div>
          <a className="hsa-btn" href="#contact"><span>Start a conversation</span></a>
        </aside>

        <div className="hsa-content">
          <div className="hsa-intro"><p className="hsa-overline">Capabilities / 06</p><p className="hsa-intro-copy">Your next advantage usually starts with a better system.</p></div>
          <div className="hsa-list" role="list">
            {SERVICES.map((service, index) => {
              const isOpen = active === index;
              const panelId = `service-panel-${service.number}`;
              return (
                <article className={`hsa-item${isOpen ? " is-open" : ""}`} key={service.number} role="listitem">
                  <button className="hsa-trigger" type="button" aria-expanded={isOpen} aria-controls={panelId} onClick={() => setActive(isOpen ? -1 : index)}>
                    <span className="hsa-number">{service.number}</span>
                    <span className="hsa-label-wrap"><span className="hsa-eyebrow">{service.eyebrow}</span><span className="hsa-label">{service.title}</span></span>
                    <span className="hsa-mark" aria-hidden="true"><i /><i /></span>
                  </button>
                  <div className="hsa-panel" id={panelId} hidden={!isOpen}>
                    <div className="hsa-panel-inner">
                      <div className="hsa-copy"><p className="hsa-description">{service.description}</p><p className="hsa-detail">{service.detail}</p><div className="hsa-tags">{service.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div>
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
