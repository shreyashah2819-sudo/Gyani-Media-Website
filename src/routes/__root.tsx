import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteNav } from "../components/site-nav";
import { SiteFooter } from "../components/site-footer";
import { WhatsAppFloat } from "../components/whatsapp-float";
import { PrivacyBanner } from "../components/privacy-banner";
import { ScrollReveal } from "../components/scroll-reveal";
import { Toaster } from "@/components/ui/sonner";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Gyani Media — Digital Marketing & Advertising Agency, Ahmedabad" },
      { name: "description", content: "Gyani Media Pvt. Ltd. (Since 2022) is Ahmedabad's full-service digital marketing, social media, reel production, Meta & Google Ads, and outdoor advertising agency. 750K+ community, 500+ campaigns, 200+ brands." },
      {
        name: "keywords",
        content: [
          "Gyani Media",
          "Gyani Media Ahmedabad",
          "Gyani Media Pvt Ltd",
          "Amdavad Media",
          "digital marketing agency Ahmedabad",
          "best digital marketing agency in Ahmedabad",
          "social media marketing agency Ahmedabad",
          "social media management Gujarat",
          "Instagram marketing Ahmedabad",
          "Instagram reels shoot Ahmedabad",
          "reel production house Ahmedabad",
          "professional reel shoot Gujarat",
          "content creation agency Ahmedabad",
          "video production studio Ahmedabad",
          "product shoot Ahmedabad",
          "commercial ad shoot Gujarat",
          "video editing services Ahmedabad",
          "Meta ads agency Ahmedabad",
          "Facebook ads expert Gujarat",
          "Google ads agency Ahmedabad",
          "performance marketing agency India",
          "lead generation agency Ahmedabad",
          "brand awareness campaigns Gujarat",
          "branding agency Ahmedabad",
          "advertising agency Ahmedabad",
          "best ad agency in Ahmedabad",
          "outdoor advertising Ahmedabad",
          "hoardings advertising Ahmedabad",
          "SG Highway hoardings",
          "rickshaw advertising Ahmedabad",
          "auto branding Ahmedabad",
          "local brand promotion Gujarat",
          "print media advertising Ahmedabad",
          "poster design Ahmedabad",
          "script writing services",
          "voice over services India",
          "content strategy agency",
          "influencer marketing Ahmedabad",
          "digital growth agency India",
          "marketing agency Shyamal Cross Road",
          "620 Sun Gravitas Ahmedabad",
          "Ahmedabad social media page",
          "Gujarati brand marketing",
          "startup marketing agency Ahmedabad",
          "real estate marketing Ahmedabad",
          "jewellery brand marketing Gujarat",
          "fashion brand marketing India",
          "restaurant marketing Ahmedabad",
          "viral reels agency India",
          "digital advertising Gujarat",
        ].join(", "),
      },
      { name: "author", content: "Gyani Media Pvt. Ltd." },
      { property: "og:site_name", content: "Gyani Media" },
      { property: "og:title", content: "Gyani Media — Digital Marketing & Advertising Agency, Ahmedabad" },
      { property: "og:description", content: "Gyani Media Pvt. Ltd. is Ahmedabad's full-service digital marketing, content and advertising agency. 357K+ community, 500+ campaigns, 200+ brands." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@amdavad.media" },
      { name: "theme-color", content: "#e9e5dc" },
      { name: "twitter:title", content: "Gyani Media — Digital Marketing & Advertising Agency, Ahmedabad" },
      { name: "twitter:description", content: "Gyani Media Pvt. Ltd. is Ahmedabad's full-service digital marketing, content and advertising agency. 357K+ community, 500+ campaigns, 200+ brands." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/6b5b1edc-43e1-4b9f-a1b8-fd20fcb75dff/id-preview-11621cc5--0868a736-f7ad-4307-aaf4-2c1af74d98d9.lovable.app-1783762835873.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/6b5b1edc-43e1-4b9f-a1b8-fd20fcb75dff/id-preview-11621cc5--0868a736-f7ad-4307-aaf4-2c1af74d98d9.lovable.app-1783762835873.png" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon-32.png" },
      { rel: "icon", type: "image/png", sizes: "16x16", href: "/favicon-32.png" },
      { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png" },
      { rel: "manifest", href: "/site.webmanifest" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&display=swap",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Gyani Media Pvt. Ltd.",
          foundingDate: "2022",
          url: "/",
          sameAs: [
            "https://instagram.com/amdavad.media",
            "https://instagram.com/gyani.media",
            "https://www.instagram.com/wonderful_ahmedabad",
            "https://www.instagram.com/gandhinagar.media.official",
            "https://www.instagram.com/gyani.realty",
            "https://www.instagram.com/gyani.films",
          ],
          address: {
            "@type": "PostalAddress",
            streetAddress: "620, Sun Gravitas, Radio Mirchi Tower Road, Nr Shyamal Cross Road, Shyamal",
            addressLocality: "Ahmedabad",
            addressRegion: "Gujarat",
            postalCode: "380015",
            addressCountry: "IN",
          },
          contactPoint: {
            "@type": "ContactPoint",
            telephone: "+91-9106572458",
            contactType: "customer service",
          },
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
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
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex min-h-screen flex-col">
        <SiteNav />
        <ScrollReveal />
        <main className="flex-1 animate-page-enter">
          <Outlet />
        </main>
        <SiteFooter />
        <WhatsAppFloat />
        <PrivacyBanner />
        <Toaster theme="dark" position="top-right" />
      </div>
    </QueryClientProvider>
  );
}
