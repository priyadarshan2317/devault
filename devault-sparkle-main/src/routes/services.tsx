import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Cpu, Workflow } from "lucide-react";

import { CTASection, SectionIntro, ServiceGrid } from "@/components/devault/PageSections";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services | DeVault Solutions" },
      { name: "description", content: "Explore DeVault Solutions services: portfolio websites, e-commerce, web applications, UI/UX, SEO optimization, and AI-powered solutions." },
      { property: "og:title", content: "Services | DeVault Solutions" },
      { property: "og:description", content: "Latest IT services and technologies for modern businesses." },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <section className="relative overflow-hidden section-shell pb-14 pt-20 sm:pt-28">
        <div className="absolute inset-0 mesh-line opacity-70" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div initial={false} animate={{ opacity: 1, y: 0 }} className="reveal-up">
            <p className="eyebrow-pill">Services</p>
            <h1 className="mt-6 text-5xl font-black leading-tight text-foreground sm:text-6xl">All latest IT services and technologies.</h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">From premium websites to custom applications, SEO, UI/UX, and AI-powered workflows — each service is shaped for fast loading, polished UX, and long-term maintainability.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="hero" size="lg"><Link to="/contact">Request service <ArrowRight /></Link></Button>
              <Button asChild variant="glass" size="lg"><a href="mailto:devaultsolutions@gmail.com">Email us</a></Button>
            </div>
          </motion.div>
          <motion.div initial={false} animate={{ opacity: 1, scale: 1 }} className="blue-card reveal-up rounded-lg p-8 sm:p-10">
            <Cpu className="h-12 w-12 text-accent" />
            <h2 className="mt-6 text-3xl font-black">Tech-forward delivery</h2>
            <p className="mt-4 leading-8 text-primary-foreground/85">Responsive frontend, clean architecture, semantic SEO foundations, smooth animations, and accessible user journeys.</p>
            <Workflow className="mt-8 text-accent" />
          </motion.div>
        </div>
      </section>
      <section className="section-shell">
        <div className="mx-auto max-w-7xl">
          <SectionIntro eyebrow="Capabilities" title="Services built for launches, growth, and automation" text="Clean design, modern development, and useful automation for businesses that want to move fast." />
          <div className="mt-12"><ServiceGrid featured /></div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
