import { services, studio } from "../studio";
import { Portrait } from "../ui/Portrait";

export function BenefitsSection() {
  return (
    <div
      id="services"
      data-page-builder-section="benefitsSection"
      className="seam-room relative isolate min-h-svh bg-black px-16 pt-72 pb-64 text-white lg:px-80"
    >
      <Portrait />
      <div className="mx-auto max-w-1440 flex flex-col gap-64 lg:gap-96">
        {/* Intro */}
        <div className="flex flex-col gap-24 max-w-680">
          <h2 className="text-headline-10 font-medium">
            Engineering, AI
            <br />
            and <span className="brand-gradient">design.</span>
          </h2>
          <p className="text-body-20 text-ghost-grey leading-relaxed">
            Choose a service to explore what we build, how it works and what
            your team takes away.
          </p>
        </div>

        {/* Staggered 001-012 Cards */}
        <div className="grid grid-cols-1 gap-x-24 gap-y-48 md:grid-cols-2 lg:grid-cols-12">
          {services.map((b) => (
            <article key={b.num} className="flex flex-col gap-12">
              <div className="flex items-center gap-8 font-mono text-caption-10 uppercase text-white/50">
                <span className="text-accent">{b.num}</span>
                <span>/</span>
                <h3 className="text-white font-medium">
                  <a
                    className="hover:text-accent"
                    href={studio + "/services/" + b.slug}
                  >
                    {b.title} ↗
                  </a>
                </h3>
              </div>
              <p className="text-body-10 text-ghost-grey/85 leading-relaxed">
                {b.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
