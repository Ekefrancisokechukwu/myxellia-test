import type { Metadata } from "next";
import "./globals.css";
import localFont from "next/font/local";
import { Layout } from "@/components/layouts";

const euclidCircularB = localFont({
  src: [
    {
      path: "../fonts/euclid-circular-b/Euclid Circular B Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/euclid-circular-b/Euclid Circular B Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../fonts/euclid-circular-b/Euclid Circular B SemiBold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../fonts/euclid-circular-b/Euclid Circular B Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-euclid",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MYXELLIA Dashboard",
  description: "Responsive  Dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${euclidCircularB.variable} font-sans antialiased`}>
        <Layout.Header />
        {/* dashboard desktop nav */}
        <Layout.DashboardNav />
        {/*  modals */}
        <Layout.Calendar />
        <Layout.DashboardSideNav />
        <Layout.BudgetModal />
        {children}
      </body>
    </html>
  );
}
