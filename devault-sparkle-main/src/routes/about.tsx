import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Eye, HeartHandshake, Lightbulb, Rocket, Target } from "lucide-react";

import { CTASection, MiniBenefit, SectionIntro, StatsStrip } from "@/components/devault/PageSections";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About DeVault Solutions | Young IT Founders" },
      { name: "description", content: "Meet DeVault Solutions, a young IT services company run by passionate developers focused on innovation, affordability, and speed." },
      { property: "og:title", content: "About DeVault Solutions | Young IT Founders" },
      { property: "og:description", content: "A fresh, energetic developer-led company building premium digital solutions." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden section-shell pb-14 pt-20 sm:pt-28">
        <div className="absolute inset-0 mesh-line opacity-70" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div initial={false} animate={{ opacity: 1, y: 0 }} className="reveal-up">
            <div className="blue-card relative overflow-hidden rounded-lg p-8 sm:p-12">
              <div className="absolute -bottom-12 -right-6 text-[10rem] font-black leading-none text-primary-foreground/10" aria-hidden="true">&lt;/&gt;</div>
              <h1 className="text-4xl font-black leading-tight sm:text-5xl">We code with <span className="text-accent">passion.</span></h1>
              <p className="mt-5 max-w-lg text-base font-medium leading-8 text-primary-foreground/85">A young team of developers turning bold ideas into digital realities. No red tape. Just results.</p>
              <div className="mt-8"><StatsStrip /></div>
            </div>
          </motion.div>

          <motion.div initial={false} animate={{ opacity: 1, y: 0 }} className="reveal-up">
            <p className="eyebrow-pill">About us</p>
            <h2 className="mt-6 text-4xl font-black leading-tight text-foreground sm:text-5xl">Young Founders. Big Ambitions.</h2>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">DeVault Solutions was founded by passionate developers who believed great tech shouldn't cost a fortune or take forever. We bring startup speed with agency polish.</p>
            <div className="mt-10 grid gap-6">
              <MiniBenefit icon="⚡" title="Lightning Fast Delivery" text="We move at startup speed — most projects ship in focused timelines without compromising quality." />
              <MiniBenefit icon="💰" title="Affordable Pricing" text="Premium-quality work at prices that make sense for startups, freelancers, and growing businesses." />
              <MiniBenefit icon="🔮" title="Innovation First" text="We stay ahead of tech trends so every product is built with modern, scalable thinking." />
            </div>
            <div className="mt-8"><Button asChild variant="hero" size="lg"><Link to="/contact">Work with us</Link></Button></div>
          </motion.div>
        </div>
      </section>

      <section className="section-shell">
        <div className="mx-auto max-w-7xl">
          <SectionIntro eyebrow="Direction" title="Mission, vision, and the values behind every build" text="Our process is lightweight, transparent, and highly collaborative — designed for teams that want momentum without sacrificing craft." />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[{ icon: Target, title: "Mission", text: "Help businesses launch modern digital experiences without unnecessary complexity." }, { icon: Eye, title: "Vision", text: "Become a trusted technology partner for startups, creators, and growing local brands." }, { icon: Lightbulb, title: "Innovation", text: "Use modern tools, AI workflows, and strong UX thinking to keep every build future-ready." }, { icon: HeartHandshake, title: "Affordability", text: "Deliver premium quality with practical scopes, transparent communication, and founder-friendly speed." }].map((item) => {
              const Icon = item.icon;
              return <motion.article whileHover={{ y: -6 }} key={item.title} className="premium-card rounded-lg p-6"><span className="flex h-12 w-12 items-center justify-center rounded-md bg-secondary text-primary"><Icon /></span><h3 className="mt-5 text-xl font-black text-foreground">{item.title}</h3><p className="mt-3 text-sm leading-7 text-muted-foreground">{item.text}</p></motion.article>;
            })}
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
