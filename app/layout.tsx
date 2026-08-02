import type { Metadata, Viewport } from "next";
import { Fraunces, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import { dark } from "@clerk/themes";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
});

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-sans",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
});

export const metadata: Metadata = {
  title: "X-Streamify — Your movies, photos & documents. Finally yours, digitally.",
  description:
    "X-Streamify turns your DVDs, photos, and home videos into your own private, permanent digital vault.",
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider
      localization={{
        signIn: {
          start: {
            title: "Sign in to your vault",
            subtitle: "Your movies, photos, and documents are waiting.",
          },
        },
        signUp: {
          start: {
            title: "Create your vault",
            subtitle: "Upload once. Stream from anywhere. Own it.",
          },
        },
      }}
      appearance={{
        baseTheme: dark,
        layout: {
          logoImageUrl: "/logo.png",
          logoPlacement: "inside",
          logoLinkUrl: "/",
          socialButtonsVariant: "blockButton",
        },
        variables: {
          colorPrimary: "#DC2626",
          colorBackground: "#111111",
          colorText: "#FFFFFF",
          colorTextSecondary: "#A3A3A3",
          colorInputBackground: "#000000",
          colorInputText: "#FFFFFF",
          colorNeutral: "#FFFFFF",
          borderRadius: "9999px",
          fontFamily: "var(--font-plex-sans), sans-serif",
        },
        elements: {
          rootBox: "mx-auto",
          cardBox: "shadow-none border border-line-dark",
          card: "bg-ink-soft",
          headerTitle: "font-display font-semibold",
          headerSubtitle: "text-paper/60",
          logoImage: "h-8 w-auto",
          socialButtonsBlockButton: "border-line-dark hover:bg-white/5",
          dividerLine: "bg-line-dark",
          dividerText: "text-paper/40",
          formFieldLabel: "text-paper/80",
          formFieldInput: "border-line-dark focus:border-brand-red",
          formButtonPrimary:
            "bg-brand-red hover:bg-brand-red-light text-white normal-case text-sm shadow-none",
          footer: "bg-ink-soft",
          footerActionText: "text-paper/60",
          footerActionLink: "text-brand-red hover:text-brand-red-light",
          identityPreviewText: "text-paper/80",
          formResendCodeLink: "text-brand-red",
        },
      }}
    >
      <html lang="en">
        <body
          className={`${fraunces.variable} ${plexSans.variable} ${plexMono.variable} font-body`}
        >
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}
