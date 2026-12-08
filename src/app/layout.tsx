import type { Metadata, Viewport } from "next";
import { Toaster } from "@/components/ui/sonner";
import { config } from "@/lib/config";
import "./globals.css";

const description = "Practical, carefully selected products with cash on delivery in Pakistan.";

export const metadata: Metadata = {
  metadataBase: new URL(config.siteUrl),
  title: { default: config.brand, template: `%s | ${config.brand}` },
  description,
  openGraph: {
    type: "website",
    siteName: config.brand,
    description,
    images: [{ url: "/images/og-default.png" }],
  },
  twitter: { card: "summary_large_image" },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon-32.png", type: "image/png", sizes: "32x32" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#1f4a31",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Toaster position="top-center" />
      </body>
    </html>
  );
}
