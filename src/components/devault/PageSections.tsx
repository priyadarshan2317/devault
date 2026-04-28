import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Bot, Code2, Globe2, Palette, Search, ShoppingCart, Sparkles, Zap } from "lucide-react";

import { Button } from "@/components/ui/button";

export const services = [
  { icon: Globe2, title: "Portfolio Website Development", text: "Elegant, fast-loading brand websites that make founders and teams look credible from day one." },
  { icon: ShoppingCart, title: "E-commerce Website Development", text: "Conversion-focused storefronts with clean product flows, secure checkout planning, and growth-ready UX." },
  { icon: Code2, title: "Web Applications", text: "Custom dashboards, portals, and business tools engineered with modern frontend architecture." },
  { icon: Palette, title: "UI/UX Design", text: "Interfaces shaped around clarity, speed, accessibility, and memorable brand moments." },
  { icon: Search, title: "SEO Optimization", text: "Semantic structure, metadata, performance, and content foundations for better discoverability." },
  { icon: Bot, title: "AI-powered solutions", text: "Smart assistants, workflow automation, and AI integrations for modern customer experiences." },
];

export const projects = [
  { title: "Nova Commerce", type: "E-commerce", result: "Premium storefront concept with conversion-focused product discovery" },
  { title: "FounderGrid", type: "Portfolio", result: "Clean founder website with energetic storytelling and sharp credibility" },
  { title: "OpsPilot AI", type: "Web App", result: "AI support dashboard concept for faster customer operations" },
];

export function SectionIntro({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      className="mx-auto max-w-3xl text-center"
    >
      <p className="eyebrow-pill">{eyebrow}</p>
      <h2 className="mt-6 text-3xl font-black leading-tight text-foreground sm:text-5xl">{title}</h2>
      <p className="mt-5 text-base leading-8 text-muted-foreground sm:text-lg">{text}</p>
    </motion.div>
  );
}

export function ServiceGrid({ featured = false }: { featured?: boolean }) {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {services.map((service, index) => {
        const Icon = service.icon;
        return (
          <motion.article
            key={service.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-70px" }}
            transition={{ duration: 0.48, delay: index * 0.05 }}
            whileHover={{ y: -8 }}
            className="premium-card group rounded-lg p-7 transition-all duration-300 hover:border-primary/35"
          >
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-md bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
              <Icon />
            </div>
            <h3 className="text-xl font-extrabold text-foreground">{service.title}</h3>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">{service.text}</p>
            {featured && <span className="story-link mt-5 inline-flex items-center gap-2 text-sm font-bold text-primary">Explore service <ArrowRight className="transition-transform group-hover:translate-x-1" /></span>}
          </motion.article>
        );
      })}
    </div>
  );
}

export function ProjectShowcase() {
  return (
    <section className="section-shell">
      <div className="mx-auto max-w-7xl">
        <SectionIntro
          eyebrow="Sample work"
          title="Project previews with startup polish"
          text="Reference-ready concepts showing the clean UI, strong hierarchy, and interactive feel DeVault Solutions brings to modern launches."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              whileHover={{ y: -10 }}
              className="group overflow-hidden rounded-lg premium-card"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-secondary p-5">
                <div className="relative h-full rounded-lg border bg-card p-4 shadow-sm">
                  <div className="flex gap-2">
                    <span className="h-3 w-3 rounded-full bg-accent" />
                    <span className="h-3 w-3 rounded-full bg-primary" />
                    <span className="h-3 w-3 rounded-full bg-muted" />
                  </div>
                  <div className="mt-8 h-4 w-2/3 rounded-full bg-primary/20" />
                  <div className="mt-4 h-20 rounded-md bg-primary transition-transform duration-500 group-hover:scale-105" />
                  <div className="mt-4 grid grid-cols-3 gap-2">
                    <span className="h-12 rounded-md bg-secondary" />
                    <span className="h-12 rounded-md bg-accent/35" />
                    <span className="h-12 rounded-md bg-primary/20" />
                  </div>
                </div>
              </div>
              <div className="p-6">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">{project.type}</p>
                <h3 className="mt-2 text-xl font-extrabold text-foreground">{project.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{project.result}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CTASection() {
  return (
    <section className="section-shell">
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="blue-card mx-auto max-w-7xl overflow-hidden rounded-lg p-8 sm:p-12"
      >
        <div className="grid items-center gap-8 lg:grid-cols-[1.35fr_0.65fr]">
          <div>
            <p className="text-sm font-extrabold uppercase tracking-[0.22em] text-accent">Ready to launch</p>
            <h2 className="mt-4 text-3xl font-black leading-tight sm:text-5xl">Let's build something great together.</h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-primary-foreground/85">We provide all latest IT services and technologies — from websites and SEO to AI-powered customer experiences.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <Button asChild variant="secondary" size="lg"><Link to="/contact"><Zap /> Get a quote</Link></Button>
            <Button asChild variant="whatsapp" size="lg"><a href="https://wa.me/919500717218" target="_blank" rel="noreferrer">WhatsApp us</a></Button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export function StatsStrip() {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {[
        { value: "2+", label: "Years active" },
        { value: "50+", label: "Projects done" },
        { value: "6+", label: "Technologies" },
      ].map((item) => (
        <div key={item.label} className="rounded-md bg-primary-foreground/10 p-4 text-primary-foreground">
          <p className="text-3xl font-black">{item.value}</p>
          <p className="mt-1 text-xs font-bold uppercase tracking-[0.14em] text-primary-foreground/75">{item.label}</p>
        </div>
      ))}
    </div>
  );
}

export function MiniBenefit({ title, text, icon }: { title: string; text: string; icon: string }) {
  return (
    <div className="flex gap-4">
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-secondary text-xl">{icon}</span>
      <span>
        <strong className="block text-base font-extrabold text-foreground">{title}</strong>
        <span className="mt-1 block text-sm leading-6 text-muted-foreground">{text}</span>
      </span>
    </div>
  );
}
