import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import PublicFooter from "@/app/components/PublicFooter";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "M. López Fresh and Dried",
  description: "Empresa agroexportadora de yaca fresca y deshidratada en México.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-screen flex-col">
        {children}
        <PublicFooter />
      </body>
    </html>
  );
}
