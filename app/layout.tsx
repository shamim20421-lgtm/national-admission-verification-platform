import type { Metadata } from "next";
import { AppShell } from "@/components/app-shell";
import "./globals.css";

export const metadata: Metadata = {
  title: "জাতীয় ভর্তি যাচাই ও ইন্টেলিজেন্স প্ল্যাটফর্ম",
  description: "Bangla-first MVP for foreign admission verification in Bangladesh",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn">
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
