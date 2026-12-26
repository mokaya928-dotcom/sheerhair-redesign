import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { assetPath } from "@/lib/asset";
import { SheerStoreProvider } from "@/components/sheerhair/SheerContext";
import { SheerHeader } from "@/components/sheerhair/SheerHeader";
import { SheerFooter } from "@/components/sheerhair/SheerFooter";
import { SheerOverlays } from "@/components/sheerhair/SheerOverlays";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "sheerhair — Raw & Virgin Hair Wigs, Bundles & HD Lace",
  description:
    "SHEERHAIR LTD — Raw Vietnamese & Indonesian hair, Virgin hair wigs, HD frontals & closures, and lace care. Same day dispatch available on orders placed before 3PM BST.",
  icons: {
    icon: assetPath("/images/sheerhair/s.png"),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.className} h-full antialiased`}>
      <body className="min-h-screen flex flex-col bg-white text-[#3C3C3C] selection:bg-[#E1E1D7] selection:text-[#232323]">
        <SheerStoreProvider>
          <SheerHeader />
          <main className="flex-1 bg-white">{children}</main>
          <SheerFooter />
          <SheerOverlays />
        </SheerStoreProvider>
      </body>
    </html>
  );
}
