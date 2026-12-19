import AnimatedPageTransition from "@/components/AnimatedPageTransition";
import PageSEO from "@/components/PageSEO";
import GraphicsOrderForm from "@/components/GraphicsOrderForm";
import SmallBusinessBriefForm from "@/components/SmallBusinessBriefForm";
import StudioGallery from "@/components/StudioGallery";
import { Button } from "@/components/ui/button";
import { serviceHasStudioGallery } from "@/lib/studioGallery";
import {
  getServiceBySlug,
  getServicePath,
  getServiceSlugFromPathname,
  type ServicePricing,
} from "@/lib/services";
import { SITE_EMAIL, SITE_LOCATION, SITE_NAME, SITE_URL, sitePath } from "@/lib/site";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { useEffect } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";

const fadeIn = {
  initial: { opacity: 0, y: 16 },
  animate: (custom: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: custom * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  }),
};

const PricingTierList = ({
  tiers,
  orderPath,
}: {
  tiers: ServicePricing[];
  orderPath?: string;
}) => (
  <ul className="space-y-4">
    {tiers.map((tier) => (
      <li
        key={tier.label}
        className="border-b border-white/10 pb-4 last:border-0 last:pb-0"
      >
        <div className="flex items-baseline justify-between gap-4">
          <span className="text-white font-medium">{tier.label}</span>
          <span className="text-teal-300 font-bold text-xl shrink-0">{tier.price}</span>
        </div>
        {tier.note && <p className="text-sm text-gray-400 mt-1">{tier.note}</p>}
        {tier.orderable && orderPath && (
          <Link
            to={`${orderPath}?item=${encodeURIComponent(tier.label)}#order-form`}
            className="mt-3 inline-flex items-center justify-center rounded-full bg-[var(--accent-warm)] px-4 py-2 text-sm font-semibold text-[var(--bg-base)] hover:bg-amber-400"
          >
            Order
          </Link>
        )}
      </li>
    ))}
  </ul>
);

const ServiceDetail = () => {
  const { pathname, hash } = useLocation();
  const slug = getServiceSlugFromPathname(pathname);
  const service = getServiceBySlug(slug);

  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      });
      return;
    }
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [slug, hash]);

  useEffect(() => {
    if (!service) return;

    const scriptId = "service-jsonld";
    const existing = document.getElementById(scriptId);
    existing?.remove();

    const schema = {
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.title,
      description: service.metaDescription,
      provider: {
        "@type": "MusicGroup",
        name: SITE_NAME,
        url: SITE_URL,
      },
      areaServed: {
        "@type": "City",
        name: "Salt Lake City",
        containedInPlace: { "@type": "State", name: "Utah" },
      },
      url: sitePath(getServicePath(service.slug)),
      offers: service.pricing.map((tier) => ({
        "@type": "Offer",
        name: tier.label,
        price: tier.price,
        priceCurrency: "USD",
        description: tier.note,
      })),
    };

    const script = document.createElement("script");
    script.id = scriptId;
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);

    return () => document.getElementById(scriptId)?.remove();
  }, [service]);

  if (!service) {
    return <Navigate to="/" replace />;
  }

  const path = getServicePath(service.slug);

  return (
    <AnimatedPageTransition>
      <PageSEO
        title={service.title}
        description={service.metaDescription}
        path={path}
        keywords={service.keywords}
      />
      <div className="page-container">
        <div className="page-content">
          <article className="container-inner max-w-4xl mx-auto">
            <motion.div
              variants={fadeIn}
              initial="initial"
              animate="animate"
              custom={0}
            >
              <Link
                to="/"
                className="inline-flex items-center gap-2 text-sm text-gray-300 hover:text-white mb-8"
              >
                <ArrowLeft className="h-4 w-4" />
                Home
              </Link>
            </motion.div>

            <motion.header
              className={`relative rounded-3xl border ${service.borderColor} bg-white/10 backdrop-blur-sm p-8 md:p-12 overflow-hidden mb-10`}
              variants={fadeIn}
              initial="initial"
              animate="animate"
              custom={1}
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-60 pointer-events-none`}
                aria-hidden
              />
              <div className="relative">
                <span className="text-5xl" aria-hidden>
                  {service.icon}
                </span>
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-white mt-6 text-balance">
                  {service.title}
                </h1>
                <p className="text-lg text-teal-200/90 mt-4 leading-relaxed">
                  {service.heroSubtitle}
                </p>
                {service.secondaryCta && (
                  <a
                    href={service.secondaryCta.href}
                    target={service.secondaryCta.external ? "_blank" : undefined}
                    rel={
                      service.secondaryCta.external ? "noopener noreferrer" : undefined
                    }
                    className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
                  >
                    {service.secondaryCta.label}
                    {service.secondaryCta.external && <ExternalLink className="h-4 w-4" />}
                  </a>
                )}
                <p className="text-xl font-semibold text-teal-300 mt-6">
                  {service.startingPrice}
                </p>
                <div className="mt-8 flex flex-col sm:flex-row gap-3">
                  <Button
                    asChild
                    className="rounded-full bg-[var(--accent-warm)] text-[var(--bg-base)] hover:bg-amber-400 font-semibold"
                  >
                    <Link to={service.primaryCta.to}>{service.primaryCta.label}</Link>
                  </Button>
                  {service.depositCta && (
                    <Button
                      asChild
                      variant="outline"
                      className="rounded-full border-teal-300/50 text-teal-100 hover:bg-teal-400/10 font-semibold"
                    >
                      <Link to={service.depositCta.to}>{service.depositCta.label}</Link>
                    </Button>
                  )}
                  {service.heroExtraCtas?.map((cta) => (
                    <Button
                      key={cta.label}
                      asChild
                      variant="outline"
                      className="rounded-full border-white/30 text-white hover:bg-white/10 font-semibold"
                    >
                      {cta.to.startsWith("#") ? (
                        <a href={cta.to}>{cta.label}</a>
                      ) : (
                        <Link to={cta.to}>{cta.label}</Link>
                      )}
                    </Button>
                  ))}
                  <Button
                    asChild
                    variant="outline"
                    className="rounded-full border-white/30 text-white hover:bg-white/10 font-semibold"
                  >
                    <Link to="/contact">Contact us</Link>
                  </Button>
                </div>
              </div>
            </motion.header>

            <motion.p
              className="text-lg text-gray-200 leading-relaxed mb-10"
              variants={fadeIn}
              initial="initial"
              animate="animate"
              custom={2}
            >
              {service.intro}
            </motion.p>

            {service.slug === "small-business-websites" && <SmallBusinessBriefForm />}
            {service.slug === "graphic-design" && <GraphicsOrderForm />}

            {serviceHasStudioGallery(service.slug) && (
              <motion.section
                className="mb-10 rounded-3xl border border-white/15 bg-white/5 p-6 md:p-8"
                variants={fadeIn}
                initial="initial"
                animate="animate"
                custom={2.5}
              >
                <StudioGallery />
              </motion.section>
            )}

            {service.sections.map((section, index) => (
              <motion.section
                key={section.heading}
                className="mb-10"
                variants={fadeIn}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                custom={index * 0.1}
              >
                <h2 className="text-2xl font-bold text-white mb-3">{section.heading}</h2>
                <p className="text-gray-300 leading-relaxed">{section.body}</p>
                {section.bullets && (
                  <ul className="mt-4 space-y-2">
                    {section.bullets.map((line) => (
                      <li key={line} className="flex gap-2 text-gray-200 text-sm md:text-base">
                        <span className="text-teal-400 shrink-0">✓</span>
                        {line}
                      </li>
                    ))}
                  </ul>
                )}
              </motion.section>
            ))}

            {service.examples && service.examples.length > 0 && (
              <motion.section
                className="mb-10"
                variants={fadeIn}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
              >
                <h2 className="text-2xl font-bold text-white mb-5">Examples & related pages</h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.examples.map((example) => (
                    <li
                      key={example.label}
                      className="rounded-2xl border border-white/15 bg-white/5 p-5 hover:border-white/30 transition-colors"
                    >
                      {example.href ? (
                        <a
                          href={example.href}
                          target={example.external ? "_blank" : undefined}
                          rel={example.external ? "noopener noreferrer" : undefined}
                          className="block group"
                        >
                          <p className="font-semibold text-white group-hover:text-teal-200">
                            {example.label}
                            {example.external && (
                              <ExternalLink className="inline ml-2 h-4 w-4" />
                            )}
                          </p>
                          <p className="text-sm text-gray-300 mt-2">{example.description}</p>
                        </a>
                      ) : (
                        <Link to={example.to ?? "/contact"} className="block group">
                          <p className="font-semibold text-white group-hover:text-teal-200">
                            {example.label}
                          </p>
                          <p className="text-sm text-gray-300 mt-2">{example.description}</p>
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </motion.section>
            )}

            <motion.section
              className="rounded-3xl border border-white/20 bg-white/10 backdrop-blur-sm p-6 md:p-8 mb-10"
              variants={fadeIn}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
            >
              <h2 className="text-2xl font-bold text-white mb-5">Pricing</h2>
              {service.pricing.some((tier) => tier.group) ? (
                <div className="space-y-8">
                  {service.pricing.some((tier) => tier.group === "singles") && (
                    <div id="single-designs" className="scroll-mt-28">
                      <h3 className="text-lg font-semibold text-teal-200 mb-4">
                        Single designs
                      </h3>
                      <PricingTierList
                        tiers={service.pricing.filter((tier) => tier.group === "singles")}
                        orderPath={path}
                      />
                    </div>
                  )}
                  {service.pricing.some((tier) => tier.group === "packages") && (
                    <div id="packages" className="scroll-mt-28">
                      <h3 className="text-lg font-semibold text-teal-200 mb-4">Packages</h3>
                      <PricingTierList
                        tiers={service.pricing.filter((tier) => tier.group === "packages")}
                        orderPath={path}
                      />
                    </div>
                  )}
                </div>
              ) : (
                <PricingTierList tiers={service.pricing} orderPath={path} />
              )}
            </motion.section>

            {service.faqs.length > 0 && (
              <motion.section
                className="mb-10"
                variants={fadeIn}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
              >
                <h2 className="text-2xl font-bold text-white mb-5">Common questions</h2>
                <div className="space-y-6">
                  {service.faqs.map((faq) => (
                    <div key={faq.question}>
                      <h3 className="text-lg font-semibold text-white mb-2">
                        {faq.question}
                      </h3>
                      <p className="text-gray-300 leading-relaxed">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </motion.section>
            )}

            <motion.div
              className="flex flex-col sm:flex-row flex-wrap gap-4 justify-center items-center pt-4"
              variants={fadeIn}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
            >
              <Button
                asChild
                className="rounded-full bg-[var(--accent-warm)] text-[var(--bg-base)] hover:bg-amber-400 px-8 py-6 text-base font-semibold"
              >
                <Link to={service.primaryCta.to}>
                  {service.primaryCta.label}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              {service.secondaryCta && (
                <Button
                  asChild
                  variant="outline"
                  className="rounded-full border-white/30 text-white hover:bg-white/10 px-6 py-6"
                >
                  <a
                    href={service.secondaryCta.href}
                    target={service.secondaryCta.external ? "_blank" : undefined}
                    rel={
                      service.secondaryCta.external ? "noopener noreferrer" : undefined
                    }
                  >
                    {service.secondaryCta.label}
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              )}
              <Link
                to="/contact"
                className="text-sm text-gray-400 hover:text-teal-300 underline-offset-4 hover:underline"
              >
                Questions? Contact us
              </Link>
            </motion.div>

            <motion.section
              className="rounded-3xl border border-teal-400/30 bg-teal-500/10 p-6 md:p-8 mb-10 text-center"
              variants={fadeIn}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
            >
              <h2 className="text-2xl font-bold text-white mb-3">Ready to get started?</h2>
              <p className="text-gray-200 mb-6 max-w-xl mx-auto">
                {SITE_NAME} is based in {SITE_LOCATION}. Reach out to book, ask questions, or
                request a quote for your project.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button
                  asChild
                  className="rounded-full bg-[var(--accent-warm)] text-[var(--bg-base)] hover:bg-amber-400 px-8 font-semibold"
                >
                  <Link to="/contact">Contact us</Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="rounded-full border-white/30 text-white hover:bg-white/10 font-semibold"
                >
                  <a href={`mailto:${SITE_EMAIL}`}>Email {SITE_EMAIL}</a>
                </Button>
              </div>
            </motion.section>

            {service.relatedPrompt && (
              <motion.aside
                className="mt-12 rounded-2xl border border-teal-400/30 bg-teal-500/10 px-6 py-8 text-center"
                variants={fadeIn}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
              >
                <p className="text-lg text-gray-100 font-medium mb-4">
                  {service.relatedPrompt.text}
                </p>
                <Link
                  to={service.relatedPrompt.to}
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/20 transition-colors"
                >
                  {service.relatedPrompt.linkLabel}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.aside>
            )}
          </article>
        </div>
      </div>
    </AnimatedPageTransition>
  );
};

export default ServiceDetail;
