import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import ScrollProgressBar from "@/components/layout/ScrollProgressBar";
import FooterAndWidgets from "@/components/layout/FooterAndWidgets";
import "./globals.css";

export const metadata: Metadata = {
  title: "FincountGlobal | White Label Accounting & Back-Office Support from India",
  description:
    "India-based white label accounting, bookkeeping, payroll, tax preparation, and dedicated accountant teams for CPA firms and growing businesses.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full scroll-smooth antialiased">
      <body className="flex min-h-full flex-col bg-[#F8FAFC] text-[#1C1C1C] selection:bg-[#38BDF8] selection:text-[#1C1C1C]">
        <ScrollProgressBar />
        <Navbar />
        <main className="flex-1">{children}</main>
        <FooterAndWidgets />
      </body>
    </html>
  );
}
