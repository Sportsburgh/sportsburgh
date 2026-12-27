import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { Masthead, SiteFooter } from "@/components/desk/chrome";
import { LiveProvider } from "@/components/desk/live";
import { OwnerDeviceProvider } from "@/lib/paywall";
import appCss from "../styles.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Sportsburgh — Pittsburgh sports" },
      {
        name: "description",
        content:
          "Pittsburgh sports stats for the Steelers, Penguins, Pirates, Pitt Panthers, and Riverhounds.",
      },
      { name: "theme-color", content: "#070708" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Outfit:wght@400;500;600&display=swap",
      },
    ],
  }),
  component: () => (
    <html lang="en" className="antialiased" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body className="flex min-h-screen flex-col bg-bg text-fg">
        <PreviewHostBridge />
        <AuthProvider>
          <OwnerDeviceProvider>
            <LiveProvider>
              <Masthead />
              <Outlet />
              <SiteFooter />
            </LiveProvider>
          </OwnerDeviceProvider>
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  ),
});
