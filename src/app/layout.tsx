import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Zorvyn Finance — Smart Financial Dashboard",
  description: "A production-ready Finance SaaS Dashboard with real-time analytics, transaction tracking, and AI-powered insights.",
  keywords: ["finance", "dashboard", "saas", "analytics", "transactions"],
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      </head>
      <body className="bg-background text-text-primary antialiased">
        {children}
      </body>
    </html>
  );
}
