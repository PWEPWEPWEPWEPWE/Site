import type { Metadata } from "next";
import "./globals.css";
import "@/components/ui/steps.css";
import "@/components/security-notice.css";
import { SecurityNotice } from "@/components/security-notice";

export const metadata: Metadata = {
  title: "AuraX Studio",
  description: "AuraX Studio",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr">
      <body className="min-h-screen bg-[#06040a] text-white antialiased overflow-x-hidden selection:bg-[#c084fc]/30 selection:text-[#faf5ff]">
        <SecurityNotice />
        {children}
      </body>
    </html>
  );
}
