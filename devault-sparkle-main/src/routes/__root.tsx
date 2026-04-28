import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";

import { SiteShell } from "@/components/devault/SiteShell";
import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-black text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-bold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "DeVault Solutions | Modern IT Services" },
      { name: "description", content: "DeVault Solutions builds premium websites, web apps, UI/UX, SEO, e-commerce, and AI-powered IT solutions." },
      { name: "author", content: "DeVault Solutions" },
      { property: "og:title", content: "DeVault Solutions | Modern IT Services" },
      { property: "og:description", content: "DeVault Solutions builds premium websites, web apps, UI/UX, SEO, e-commerce, and AI-powered IT solutions." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "DeVault Solutions | Modern IT Services" },
      { name: "twitter:description", content: "DeVault Solutions builds premium websites, web apps, UI/UX, SEO, e-commerce, and AI-powered IT solutions." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/29acd113-83bd-4642-b3a1-372bcd69b0e0/id-preview-926adaee--1fc7da8e-943a-473c-84df-a1d7ba0bcf6e.lovable.app-1777396974700.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/29acd113-83bd-4642-b3a1-372bcd69b0e0/id-preview-926adaee--1fc7da8e-943a-473c-84df-a1d7ba0bcf6e.lovable.app-1777396974700.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "canonical", href: "https://devaultsolutions.com" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          name: "DeVault Solutions",
          email: "devaultsolutions@gmail.com",
          telephone: "+91 95007 17218",
          description: "IT services company offering website development, e-commerce, web applications, UI/UX, SEO, and AI-powered solutions.",
          areaServed: "IN",
          url: "https://devaultsolutions.com",
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return <SiteShell />;
}
