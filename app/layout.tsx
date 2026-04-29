import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MSK | Madhava Sai Kolluri - Cybersecurity GRC Professional",
  description:
    "Senior Information Security Analyst specializing in Governance, Risk Management, and Compliance (GRC). 9+ years of experience across NIST 800-53, FedRAMP, HIPAA, and cloud security.",
  keywords: [
    "Cybersecurity",
    "GRC",
    "NIST 800-53",
    "Information Security",
    "Risk Management",
    "Compliance",
    "FedRAMP",
    "HIPAA",
    "Cloud Security",
    "Madhava Sai Kolluri",
  ],
  authors: [{ name: "Madhava Sai Kolluri" }],
  openGraph: {
    title: "MSK | Madhava Sai Kolluri - Cybersecurity GRC Professional",
    description:
      "Senior Information Security Analyst specializing in GRC, NIST 800-53, and cloud security.",
    type: "website",
    locale: "en_US",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="antialiased">{children}</body>
    </html>
  );
}
