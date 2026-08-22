import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: "VIS Pharma Compass",
    template: "%s | VIS Pharma Compass",
  },
  description:
    "Decision intelligence for pharmaceutical expenditure governance across the Italian health system.",
  applicationName: "VIS Pharma Compass",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
