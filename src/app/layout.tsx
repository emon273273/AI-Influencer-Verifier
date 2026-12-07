import type { Metadata } from "next";
import "./globals.css";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: "AI Influencer Vetting & Purchase-Intent Auditor",
  description:
    "Evidence-backed Hire / Caution / Skip influencer vetting reports for Instagram and Facebook creators.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-gray-50 font-sans antialiased">
        <Providers>
          <AppSidebar />
          {children}
        </Providers>
      </body>
    </html>
  );
}
