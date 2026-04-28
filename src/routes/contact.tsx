import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { FormEvent, useState } from "react";
import { z } from "zod";

import { Button } from "@/components/ui/button";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().trim().email("Enter a valid email address").max(255),
  subject: z.string().trim().min(3, "Subject must be at least 3 characters").max(120),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(1000),
});

type FormState = { name: string; email: string; subject: string; message: string };

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact DeVault Solutions" },
      { name: "description", content: "Contact DeVault Solutions at devaultsolutions@gmail.com or 95007 17218 for websites, web apps, SEO, UI/UX, and AI services." },
      { property: "og:title", content: "Contact DeVault Solutions" },
      { property: "og:description", content: "Start your next IT project with DeVault Solutions." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [form, setForm] = useState<FormState>({ name: "", email: "", subject: "", message: "" });
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsed = contactSchema.safeParse(form);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check the form details.");
      setSent(false);
      return;
    }
    setError(null);
    setSent(true);
    const subject = encodeURIComponent(parsed.data.subject);
    const body = encodeURIComponent(`Name: ${parsed.data.name}\nEmail: ${parsed.data.email}\n\n${parsed.data.message}`);
    window.location.href = `mailto:devaultsolutions@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section className="relative overflow-hidden section-shell pb-16 pt-20 sm:pt-28">
      <div className="absolute inset-0 mesh-line opacity-70" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.75fr_1fr]">
        <motion.div initial={false} animate={{ opacity: 1, y: 0 }} className="reveal-up">
          <p className="eyebrow-pill">Contact</p>
          <h1 className="mt-6 text-4xl font-black leading-tight text-foreground sm:text-5xl">Let's Build Something Great Together</h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">Have a project in mind? We'd love to hear from you. Drop us a message and we'll get back within 24 hours.</p>

          <div className="mt-12 grid gap-6">
            <a href="tel:+919500717218" className="flex items-center gap-4 text-foreground transition-transform hover:-translate-y-1">
              <span className="flex h-14 w-14 items-center justify-center rounded-md bg-secondary text-primary"><Phone /></span>
              <span><strong className="block text-lg font-black">Phone / WhatsApp</strong><span className="text-muted-foreground">+91 95007 17218</span></span>
            </a>
            <a href="mailto:devaultsolutions@gmail.com" className="flex items-center gap-4 text-foreground transition-transform hover:-translate-y-1">
              <span className="flex h-14 w-14 items-center justify-center rounded-md bg-secondary text-primary"><Mail /></span>
              <span><strong className="block text-lg font-black">Email Us</strong><span className="text-muted-foreground">devaultsolutions@gmail.com</span></span>
            </a>
            <div className="flex items-center gap-4 text-foreground">
              <span className="flex h-14 w-14 items-center justify-center rounded-md bg-secondary text-primary"><MapPin /></span>
              <span><strong className="block text-lg font-black">Based In</strong><span className="text-muted-foreground">India · Remote-Friendly Worldwide</span></span>
            </div>
          </div>

          <Button asChild variant="whatsapp" size="lg" className="mt-10">
            <a href="https://wa.me/919500717218" target="_blank" rel="noreferrer"><MessageCircle /> Chat on WhatsApp</a>
          </Button>
        </motion.div>

        <motion.form initial={false} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} onSubmit={submit} className="premium-card reveal-up rounded-lg p-6 sm:p-10" aria-label="Contact form">
          <div className="grid gap-6 sm:grid-cols-2">
            <label className="grid min-w-0 gap-3 text-xs font-extrabold uppercase tracking-[0.12em] text-muted-foreground">Your Name<input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} className="min-w-0 rounded-md border bg-muted/40 px-5 py-4 text-base font-medium normal-case tracking-normal text-foreground outline-none transition focus:ring-2 focus:ring-ring" placeholder="John Doe" autoComplete="name" /></label>
            <label className="grid min-w-0 gap-3 text-xs font-extrabold uppercase tracking-[0.12em] text-muted-foreground">Email Address<input value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} className="min-w-0 rounded-md border bg-muted/40 px-5 py-4 text-base font-medium normal-case tracking-normal text-foreground outline-none transition focus:ring-2 focus:ring-ring" placeholder="john@example.com" autoComplete="email" /></label>
          </div>
          <label className="mt-6 grid gap-3 text-xs font-extrabold uppercase tracking-[0.12em] text-muted-foreground">Subject<input value={form.subject} onChange={(event) => setForm({ ...form, subject: event.target.value })} className="min-w-0 rounded-md border bg-muted/40 px-5 py-4 text-base font-medium normal-case tracking-normal text-foreground outline-none transition focus:ring-2 focus:ring-ring" placeholder="What's this about?" /></label>
          <label className="mt-6 grid gap-3 text-xs font-extrabold uppercase tracking-[0.12em] text-muted-foreground">Message<textarea value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} className="min-h-36 min-w-0 rounded-md border bg-muted/40 px-5 py-4 text-base font-medium normal-case tracking-normal text-foreground outline-none transition focus:ring-2 focus:ring-ring" placeholder="Tell us about your project..." /></label>
          {error && <p className="mt-5 rounded-md border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm font-semibold text-destructive" role="alert">{error}</p>}
          {sent && <p className="mt-5 rounded-md border border-primary/30 bg-primary/10 px-4 py-3 text-sm font-semibold text-primary" role="status">Opening your email app with the message ready.</p>}
          <Button type="submit" variant="hero" size="lg" className="mt-8 w-full"><Send /> Send Message</Button>
        </motion.form>
      </div>
    </section>
  );
}
