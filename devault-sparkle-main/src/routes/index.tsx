import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Code2, Rocket, ShieldCheck } from "lucide-react";

import logo from "@/assets/devault-logo-cropped.png";
import { CTASection, ProjectShowcase, SectionIntro, ServiceGrid, StatsStrip } from "@/components/devault/PageSections";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "DeVault Solutions | Premium IT Services" },
      { name: "description", content: "Modern IT services for websites, e-commerce, web apps, UI/UX, SEO, and AI-powered solutions by DeVault Solutions." },
      { property: "og:title", content: "DeVault Solutions | Premium IT Services" },
      { property: "og:description", content: "Fresh, fast, future-ready digital products by passionate developers." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <section className="relative overflow-hidden section-shell pb-12 pt-16 sm:pt-24">
        <div className="absolute inset-0 mesh-line opacity-70" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <motion.div initial={false} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="reveal-up">
            <p className="eyebrow-pill">IT services</p>
            <h1 className="mt-6 text-5xl font-black leading-[1.05] text-foreground sm:text-6xl lg:text-7xl">
              Smart websites. Fast apps. <span className="brand-text-gradient">Startup energy.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
              DeVault Solutions is a young, passionate developer team building portfolio websites, e-commerce stores, web apps, SEO-ready experiences, and AI-powered solutions.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="hero" size="lg"><Link to="/contact">Get Started <ArrowRight /></Link></Button>
              <Button asChild variant="glass" size="lg"><Link to="/services">Explore Services</Link></Button>
            </div>
          </motion.div>

          <motion.div initial={false} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.75, delay: 0.1 }} className="relative reveal-up">
            <div className="blue-card relative overflow-hidden rounded-lg p-7 sm:p-10">
              <div className="absolute -bottom-10 -right-6 text-[10rem] font-black leading-none text-primary-foreground/10" aria-hidden="true">&lt;/&gt;</div>
              <div className="rounded-lg bg-primary-foreground p-8 shadow-sm">
                <img src={logo} alt="DeVault Solutions logo" className="mx-auto h-auto w-full max-w-sm object-contain" />
              </div>
              <h2 className="mt-8 text-3xl font-black sm:text-4xl">We code with <span className="text-accent">passion.</span></h2>
              <p className="mt-4 max-w-xl text-sm font-medium leading-7 text-primary-foreground/85">A young team turning bold ideas into digital realities. No red tape. Just results.</p>
              <div className="mt-8"><StatsStrip /></div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section-shell">
        <div className="mx-auto max-w-7xl">
          <SectionIntro eyebrow="Services" title="Everything your digital launch needs" text="We provide all latest IT services and technologies with a clean process, strong UI craft, and production-ready execution." />
          <div className="mt-12"><ServiceGrid featured /></div>
        </div>
      </section>

      <section className="section-shell">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-3">
          {[{ icon: Rocket, title: "Lightning Fast Delivery", text: "We move at startup speed with focused scopes and weekly momentum." }, { icon: ShieldCheck, title: "Affordable Quality", text: "Premium-looking work at practical pricing for startups and growing businesses." }, { icon: Code2, title: "Innovation First", text: "Modern tech, AI-ready workflows, and clean frontend engineering." }].map((item) => {
            const Icon = item.icon;
            return <motion.article whileHover={{ y: -7 }} key={item.title} className="premium-card rounded-lg p-7"><span className="flex h-12 w-12 items-center justify-center rounded-md bg-secondary text-primary"><Icon /></span><h2 className="mt-5 text-2xl font-black text-foreground">{item.title}</h2><p className="mt-3 text-sm leading-7 text-muted-foreground">{item.text}</p><CheckCircle2 className="mt-5 text-primary" /></motion.article>;
          })}
        </div>
      </section>

      <ProjectShowcase />
      <CTASection />
    </>
  );
}
