import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cyber First-Aid",
  description:
    "Simple local-demo cyber incident triage and recovery playbooks for Indian consumers."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
