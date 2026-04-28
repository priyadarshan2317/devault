import { Link, Outlet } from "@tanstack/react-router";
import { Bot, Mail, Menu, Moon, Phone, Sparkles, Sun, X } from "lucide-react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

import logo from "@/assets/devault-logo-cropped.png";
import { Button } from "@/components/ui/button";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteShell() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    setMounted(true);
    const saved = window.localStorage.getItem("devault-theme");
    const shouldDark = saved === "dark";
    setDark(shouldDark);
    document.documentElement.classList.toggle("dark", shouldDark);
  }, []);

  useEffect(() => {
    const onPointerMove = (event: PointerEvent) => {
      document.body.style.setProperty("--pointer-x", `${event.clientX}px`);
      document.body.style.setProperty("--pointer-y", `${event.clientY}px`);
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    window.localStorage.setItem("devault-theme", next ? "dark" : "light");
  };

  return (
    <div className="min-h-screen overflow-hidden">
      <motion.div className="fixed left-0 right-0 top-0 z-50 h-1 origin-left brand-gradient" style={{ scaleX }} />
      <header className="fixed inset-x-0 top-0 z-40 border-b bg-background/90 backdrop-blur-xl">
        <nav className="mx-auto flex h-[84px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
          <Link to="/" className="flex items-center" aria-label="DeVault Solutions home">
            <img src={logo} alt="DeVault Solutions logo" className="h-11 w-auto object-contain sm:h-12" />
          </Link>

          <div className="hidden items-center gap-2 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="nav-link text-sm font-semibold"
                activeProps={{ className: "nav-link-active" }}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <Button variant="outline" size="icon" onClick={toggleTheme} aria-label="Toggle theme">
              {dark ? <Sun /> : <Moon />}
            </Button>
            <Button asChild variant="hero">
              <Link to="/contact">
                <Sparkles /> Get Started
              </Link>
            </Button>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <Button variant="outline" size="icon" onClick={toggleTheme} aria-label="Toggle theme">
              {dark ? <Sun /> : <Moon />}
            </Button>
            <Button variant="ghost" size="icon" onClick={() => setMobileOpen((value) => !value)} aria-label="Open menu">
              {mobileOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </nav>
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="border-t bg-background/95 px-4 py-5 backdrop-blur-xl md:hidden"
            >
              <div className="mx-auto flex max-w-7xl flex-col gap-2">
                {navItems.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-md px-3 py-3 text-sm font-semibold text-foreground hover:bg-secondary"
                    activeProps={{ className: "bg-secondary text-primary" }}
                  >
                    {item.label}
                  </Link>
                ))}
                <Button asChild variant="hero" className="mt-2">
                  <Link to="/contact" onClick={() => setMobileOpen(false)}>Get Started</Link>
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="pt-[84px]">
        <Outlet />
      </main>

      <footer className="border-t bg-card">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
          <div>
            <img src={logo} alt="DeVault Solutions logo" className="h-12 w-auto object-contain" loading="lazy" />
            <p className="mt-4 max-w-md text-sm leading-7 text-muted-foreground">
              Fresh, fast, and future-ready IT services by passionate developers building modern digital products.
            </p>
          </div>
          <div>
            <h2 className="text-sm font-bold text-foreground">Contact</h2>
            <div className="mt-4 space-y-3 text-sm text-muted-foreground">
              <a className="flex items-center gap-2 hover:text-primary" href="tel:+919500717218"><Phone /> 95007 17218</a>
              <a className="flex items-center gap-2 hover:text-primary" href="mailto:devaultsolutions@gmail.com"><Mail /> <span>{mounted ? "devaultsolutions@gmail.com" : "Email us"}</span></a>
            </div>
          </div>
          <div>
            <h2 className="text-sm font-bold text-foreground">Pages</h2>
            <div className="mt-4 flex flex-col gap-2 text-sm text-muted-foreground">
              {navItems.map((item) => <Link key={item.to} to={item.to} className="story-link w-fit hover:text-primary">{item.label}</Link>)}
            </div>
          </div>
        </div>
      </footer>

      <motion.aside
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        className="fixed bottom-5 right-5 z-30"
        aria-label="AI support chatbot placeholder"
      >
        <button className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[0_18px_44px_color-mix(in_oklab,var(--brand-blue)_28%,transparent)] transition-transform hover:-translate-y-1 sm:h-[70px] sm:w-[70px]">
          <Bot />
        </button>
      </motion.aside>
    </div>
  );
}
