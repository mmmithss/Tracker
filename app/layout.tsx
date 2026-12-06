import { ClerkProvider } from "@clerk/nextjs";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "TRACKER // Empty Dashboard",
  description: "Neon brutalism dashboard powered by Next.js and Clerk",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#070709] text-[#f4f4f5] brutal-grid selection:bg-[#ccff00] selection:text-black">
        <ClerkProvider
          appearance={{
            variables: {
              colorPrimary: "#ccff00",
              colorPrimaryForeground: "#000000",
              colorBackground: "#111116",
              colorForeground: "#f4f4f5",
              colorMutedForeground: "#a1a1aa",
              colorInput: "#070709",
              colorInputForeground: "#f4f4f5",
              colorBorder: "#27272f",
              colorNeutral: "#f4f4f5",
              borderRadius: "0px",
            },
          }}
        >
          {children}
        </ClerkProvider>
      </body>
    </html>
  );
}
